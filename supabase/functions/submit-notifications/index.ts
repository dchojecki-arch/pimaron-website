import "jsr:@supabase/functions-js/edge-runtime.d.ts";

// ---------------------------------------------------------------------------
// CORS
// ---------------------------------------------------------------------------
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, X-Client-Info, Apikey",
};

const jsonHeaders = { ...corsHeaders, "Content-Type": "application/json" };

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------
const MAX_FIELD = 5000;
const MAX_SUBJ = 120;
const RATE_LIMIT_PER_HOUR = 10;

const PIMARON_FORM_RECIPIENTS = [
  "office.s@pimaron.com",
  "d.chojecki@pimaron.com",
  "r.lewens@pimaron.com",
];

type FormType = "contact" | "rfq" | "career";
const ALLOWED_TYPES: readonly FormType[] = ["contact", "rfq", "career"];

// ---------------------------------------------------------------------------
// Text sanitisation
// ---------------------------------------------------------------------------
function stripControl(input: string, keepNewlines: boolean): string {
  let out = "";
  for (const char of input) {
    const code = char.codePointAt(0) ?? 0;
    if (keepNewlines && code === 10) {
      out += "\n";
      continue;
    }
    out += code < 32 || code === 127 ? " " : char;
  }
  return out;
}

function safeText(v: unknown, max = MAX_FIELD): string {
  if (v === null || v === undefined || typeof v === "object") return "";
  const t = stripControl(String(v), false).trim();
  return t.length > max ? `${t.slice(0, max)}…` : t;
}

function safeBlock(v: unknown, max = MAX_FIELD): string {
  if (v === null || v === undefined || typeof v === "object") return "";
  const t = stripControl(String(v), true).trim();
  return t.length > max ? `${t.slice(0, max)}…` : t;
}

function na(v: string): string {
  return v === "" ? "N/A" : v;
}

function escHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function nlToBr(s: string): string {
  return escHtml(s).replace(/\n/g, "<br>");
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function jsonResponse(
  body: Record<string, unknown>,
  status: number,
): Response {
  return new Response(JSON.stringify(body), { status, headers: jsonHeaders });
}

function clientKey(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for") ?? "";
  const first = fwd.split(",")[0]?.trim();
  return first && first.length > 0 ? first.slice(0, 100) : "unknown";
}

// ---------------------------------------------------------------------------
// Rate limiting (uses service role via REST)
// ---------------------------------------------------------------------------
async function withinRateLimit(
  url: string,
  key: string,
  svc: string,
): Promise<boolean> {
  const since = new Date(Date.now() - 3600_000).toISOString();
  const scope = "notification";
  const headers = {
    apikey: svc,
    Authorization: `Bearer ${svc}`,
    "Content-Type": "application/json",
    Prefer: "count=exact",
  };
  const countUrl =
    `${url}/rest/v1/submission_rate_limits?select=id&client_key=eq.${encodeURIComponent(key)}&scope=eq.${scope}&created_at=gt.${encodeURIComponent(since)}`;
  const res = await fetch(countUrl, {
    method: "HEAD",
    headers: { ...headers, Prefer: "count=exact" },
  });
  const range = res.headers.get("content-range") ?? "";
  const total = Number.parseInt(range.split("/")[1] ?? "", 10);
  if (Number.isFinite(total) && total >= RATE_LIMIT_PER_HOUR) return false;
  await fetch(`${url}/rest/v1/submission_rate_limits`, {
    method: "POST",
    headers,
    body: JSON.stringify({ client_key: key, scope }),
  });
  return true;
}

// ---------------------------------------------------------------------------
// Update email_status in DB via service role
// ---------------------------------------------------------------------------
async function updateEmailStatus(
  url: string,
  svc: string,
  submissionId: string,
  status: "sent" | "failed",
): Promise<void> {
  try {
    await fetch(
      `${url}/rest/v1/contact_submissions?id=eq.${encodeURIComponent(submissionId)}`,
      {
        method: "PATCH",
        headers: {
          apikey: svc,
          Authorization: `Bearer ${svc}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ email_status: status }),
      },
    );
  } catch {
    // non-critical — the row is already persisted
  }
}

// ---------------------------------------------------------------------------
// Email subjects
// ---------------------------------------------------------------------------
function contactSubject(d: Record<string, unknown>): string {
  const name = `${safeText(d.first_name, 60)} ${safeText(d.last_name, 60)}`.trim() || "Unknown";
  const company = safeText(d.company, MAX_SUBJ) || "Unknown";
  return `[PIMARON – KONTAKT] ${name} – ${company}`;
}

function rfqSubject(d: Record<string, unknown>): string {
  const company = safeText(d.company, MAX_SUBJ) || "Unknown";
  const service = safeText(d.service, MAX_SUBJ) || "General";
  return `[PIMARON – NOWE RFQ] ${company} – ${service}`;
}

function careerSubject(d: Record<string, unknown>): string {
  const name = `${safeText(d.first_name, 60)} ${safeText(d.last_name, 60)}`.trim() || "Unknown";
  return `New career application — ${name}`;
}

// ---------------------------------------------------------------------------
// Notification email bodies (HTML + plain text) — sent to PIMARON team
// ---------------------------------------------------------------------------
function timestamp(): string {
  return new Date().toLocaleString("pl-PL", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function row(label: string, value: string): string {
  return `<tr><td style="padding:6px 12px 6px 0;color:#666;white-space:nowrap;vertical-align:top">${escHtml(label)}</td><td style="padding:6px 0;color:#1a1a1a">${escHtml(value)}</td></tr>`;
}

function contactHtml(d: Record<string, unknown>): string {
  const ts = timestamp();
  return `
<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#333;background:#f5f5f5">
<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden">
<div style="background:#1a1a1a;padding:20px 24px">
<h1 style="margin:0;font-size:18px;color:#fff">Nowe zapytanie kontaktowe</h1>
</div>
<div style="padding:24px">
<table style="width:100%;border-collapse:collapse;font-size:14px">
${row("Data i godzina", ts)}
${row("Język strony", na(safeText(d.language, 10)).toUpperCase())}
${row("Imię i nazwisko", na(`${safeText(d.first_name, 60)} ${safeText(d.last_name, 60)}`.trim()))}
${row("Firma", na(safeText(d.company)))}
${row("E-mail", na(safeText(d.email, 254)))}
${row("Telefon", na(safeText(d.phone, 50)))}
${row("Kraj", na(safeText(d.country, 100)))}
${row("Usługa", na(safeText(d.service, 120)))}
${row("Lokalizacja projektu", na(safeText(d.project_location, 200)))}
${row("Termin rozpoczęcia", na(safeText(d.estimated_start_date, 50)))}
${row("Zgoda na prywatność", d.privacy_consent ? "Tak" : "Nie")}
${row("Strona źródłowa", na(safeText(d.source_page, 300)))}
</table>
<div style="margin-top:16px;padding:16px;background:#f9f9f9;border-radius:4px">
<strong>Wiadomość:</strong><br><br>${nlToBr(na(safeBlock(d.message)))}
</div>
</div>
</div>
</body></html>`;
}

function contactText(d: Record<string, unknown>): string {
  const ts = timestamp();
  return [
    "Nowe zapytanie kontaktowe",
    "",
    `Data: ${ts}`,
    `Język: ${na(safeText(d.language, 10)).toUpperCase()}`,
    `Imię i nazwisko: ${na(`${safeText(d.first_name, 60)} ${safeText(d.last_name, 60)}`.trim())}`,
    `Firma: ${na(safeText(d.company))}`,
    `E-mail: ${na(safeText(d.email, 254))}`,
    `Telefon: ${na(safeText(d.phone, 50))}`,
    `Kraj: ${na(safeText(d.country, 100))}`,
    `Usługa: ${na(safeText(d.service, 120))}`,
    `Lokalizacja projektu: ${na(safeText(d.project_location, 200))}`,
    `Termin rozpoczęcia: ${na(safeText(d.estimated_start_date, 50))}`,
    `Zgoda na prywatność: ${d.privacy_consent ? "Tak" : "Nie"}`,
    `Strona źródłowa: ${na(safeText(d.source_page, 300))}`,
    "",
    "Wiadomość:",
    na(safeBlock(d.message)),
  ].join("\n");
}

function rfqHtml(d: Record<string, unknown>): string {
  const ts = timestamp();
  return `
<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#333;background:#f5f5f5">
<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden">
<div style="background:#0a3d62;padding:20px 24px">
<h1 style="margin:0;font-size:18px;color:#fff">Nowe zapytanie ofertowe (RFQ)</h1>
</div>
<div style="padding:24px">
<table style="width:100%;border-collapse:collapse;font-size:14px">
${row("Data i godzina", ts)}
${row("Język strony", na(safeText(d.language, 10)).toUpperCase())}
${row("Imię i nazwisko", na(`${safeText(d.first_name, 60)} ${safeText(d.last_name, 60)}`.trim()))}
${row("Firma", na(safeText(d.company)))}
${row("E-mail", na(safeText(d.email, 254)))}
${row("Telefon", na(safeText(d.phone, 50)))}
${row("Kraj", na(safeText(d.country, 100)))}
${row("Usługa", na(safeText(d.service, 120)))}
${row("Lokalizacja projektu", na(safeText(d.project_location, 200)))}
${row("Termin rozpoczęcia", na(safeText(d.estimated_start_date, 50)))}
${row("Wielkość zespołu", na(safeText(d.team_size, 50)))}
${row("Zgoda na prywatność", d.privacy_consent ? "Tak" : "Nie")}
${row("Strona źródłowa", na(safeText(d.source_page, 300)))}
</table>
<div style="margin-top:16px;padding:16px;background:#f9f9f9;border-radius:4px">
<strong>Dodatkowe informacje:</strong><br><br>${nlToBr(na(safeBlock(d.message)))}
</div>
</div>
</div>
</body></html>`;
}

function rfqText(d: Record<string, unknown>): string {
  const ts = timestamp();
  return [
    "Nowe zapytanie ofertowe (RFQ)",
    "",
    `Data: ${ts}`,
    `Język: ${na(safeText(d.language, 10)).toUpperCase()}`,
    `Imię i nazwisko: ${na(`${safeText(d.first_name, 60)} ${safeText(d.last_name, 60)}`.trim())}`,
    `Firma: ${na(safeText(d.company))}`,
    `E-mail: ${na(safeText(d.email, 254))}`,
    `Telefon: ${na(safeText(d.phone, 50))}`,
    `Kraj: ${na(safeText(d.country, 100))}`,
    `Usługa: ${na(safeText(d.service, 120))}`,
    `Lokalizacja projektu: ${na(safeText(d.project_location, 200))}`,
    `Termin rozpoczęcia: ${na(safeText(d.estimated_start_date, 50))}`,
    `Wielkość zespołu: ${na(safeText(d.team_size, 50))}`,
    `Zgoda na prywatność: ${d.privacy_consent ? "Tak" : "Nie"}`,
    `Strona źródłowa: ${na(safeText(d.source_page, 300))}`,
    "",
    "Dodatkowe informacje:",
    na(safeBlock(d.message)),
  ].join("\n");
}

function careerHtml(d: Record<string, unknown>): string {
  const ts = timestamp();
  return `
<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#333;background:#f5f5f5">
<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden">
<div style="background:#1a1a1a;padding:20px 24px">
<h1 style="margin:0;font-size:18px;color:#fff">New career application</h1>
</div>
<div style="padding:24px">
<table style="width:100%;border-collapse:collapse;font-size:14px">
${row("Date", ts)}
${row("Name", na(`${safeText(d.first_name, 60)} ${safeText(d.last_name, 60)}`.trim()))}
${row("Email", na(safeText(d.email, 254)))}
${row("Phone", na(safeText(d.phone, 50)))}
${row("Country", na(safeText(d.country, 100)))}
${row("Position", na(safeText(d.position, 200)))}
${row("Experience", na(safeText(d.experience, 200)))}
${row("CV", safeText(d.cv_path, 300) ? "Uploaded (private storage)" : "Not provided")}
</table>
<div style="margin-top:16px;padding:16px;background:#f9f9f9;border-radius:4px">
<strong>Message:</strong><br><br>${nlToBr(na(safeBlock(d.message)))}
</div>
</div>
</div>
</body></html>`;
}

function careerText(d: Record<string, unknown>): string {
  return [
    "New career application received:",
    "",
    `Name: ${safeText(d.first_name, 60)} ${safeText(d.last_name, 60)}`.trimEnd(),
    `Email: ${na(safeText(d.email, 254))}`,
    `Phone: ${na(safeText(d.phone, 50))}`,
    `Country: ${na(safeText(d.country, 100))}`,
    `Position: ${na(safeText(d.position, 200))}`,
    `Experience: ${na(safeText(d.experience, 200))}`,
    `CV: ${safeText(d.cv_path, 300) ? "Uploaded (private storage)" : "Not provided"}`,
    "",
    "Message:",
    na(safeBlock(d.message)),
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Confirmation emails — sent to the user who submitted the form
// ---------------------------------------------------------------------------
interface ConfirmationContent {
  subject: string;
  html: string;
  text: string;
}

const confirmations: Record<string, Record<"contact" | "rfq", ConfirmationContent>> = {
  pl: {
    contact: {
      subject: "Potwierdzenie otrzymania wiadomości | PIMARON",
      text: "Dziękujemy za kontakt z PIMARON.\n\nOtrzymaliśmy Twoją wiadomość i przekazaliśmy ją do odpowiedniego zespołu. Skontaktujemy się z Tobą możliwie szybko.\n\nProsimy nie odpowiadać na tę automatyczną wiadomość.",
      html: `<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#333;background:#f5f5f5">
<div style="max-width:520px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden">
<div style="background:#1a1a1a;padding:20px 24px;text-align:center">
<h1 style="margin:0;font-size:20px;color:#fff;letter-spacing:0.05em">PIMARON</h1>
</div>
<div style="padding:32px 24px">
<h2 style="margin:0 0 16px;font-size:16px;color:#1a1a1a">Dziękujemy za kontakt</h2>
<p style="margin:0 0 12px">Otrzymaliśmy Twoją wiadomość i przekazaliśmy ją do odpowiedniego zespołu.</p>
<p style="margin:0 0 12px">Skontaktujemy się z Tobą możliwie szybko.</p>
<hr style="border:none;border-top:1px solid #eee;margin:24px 0">
<p style="margin:0;font-size:12px;color:#999">Prosimy nie odpowiadać na tę automatyczną wiadomość.</p>
</div>
</div>
</body></html>`,
    },
    rfq: {
      subject: "Potwierdzenie otrzymania zapytania ofertowego | PIMARON",
      text: "Dziękujemy za przesłanie zapytania ofertowego do PIMARON.\n\nZapytanie zostało zarejestrowane i przekazane do analizy. Nasz zespół skontaktuje się z Tobą po zapoznaniu się z zakresem projektu.\n\nProsimy nie odpowiadać na tę automatyczną wiadomość.",
      html: `<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#333;background:#f5f5f5">
<div style="max-width:520px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden">
<div style="background:#0a3d62;padding:20px 24px;text-align:center">
<h1 style="margin:0;font-size:20px;color:#fff;letter-spacing:0.05em">PIMARON</h1>
</div>
<div style="padding:32px 24px">
<h2 style="margin:0 0 16px;font-size:16px;color:#1a1a1a">Dziękujemy za zapytanie ofertowe</h2>
<p style="margin:0 0 12px">Zapytanie zostało zarejestrowane i przekazane do analizy.</p>
<p style="margin:0 0 12px">Nasz zespół skontaktuje się z Tobą po zapoznaniu się z zakresem projektu.</p>
<hr style="border:none;border-top:1px solid #eee;margin:24px 0">
<p style="margin:0;font-size:12px;color:#999">Prosimy nie odpowiadać na tę automatyczną wiadomość.</p>
</div>
</div>
</body></html>`,
    },
  },
  en: {
    contact: {
      subject: "Message received | PIMARON",
      text: "Thank you for contacting PIMARON.\n\nWe have received your message and forwarded it to the appropriate team. We will get back to you as soon as possible.\n\nPlease do not reply to this automated message.",
      html: `<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#333;background:#f5f5f5">
<div style="max-width:520px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden">
<div style="background:#1a1a1a;padding:20px 24px;text-align:center">
<h1 style="margin:0;font-size:20px;color:#fff;letter-spacing:0.05em">PIMARON</h1>
</div>
<div style="padding:32px 24px">
<h2 style="margin:0 0 16px;font-size:16px;color:#1a1a1a">Thank you for your message</h2>
<p style="margin:0 0 12px">We have received your message and forwarded it to the appropriate team.</p>
<p style="margin:0 0 12px">We will get back to you as soon as possible.</p>
<hr style="border:none;border-top:1px solid #eee;margin:24px 0">
<p style="margin:0;font-size:12px;color:#999">Please do not reply to this automated message.</p>
</div>
</div>
</body></html>`,
    },
    rfq: {
      subject: "RFQ received | PIMARON",
      text: "Thank you for submitting a request for quotation to PIMARON.\n\nYour request has been registered and forwarded for review. Our team will contact you after reviewing the project scope.\n\nPlease do not reply to this automated message.",
      html: `<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#333;background:#f5f5f5">
<div style="max-width:520px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden">
<div style="background:#0a3d62;padding:20px 24px;text-align:center">
<h1 style="margin:0;font-size:20px;color:#fff;letter-spacing:0.05em">PIMARON</h1>
</div>
<div style="padding:32px 24px">
<h2 style="margin:0 0 16px;font-size:16px;color:#1a1a1a">Thank you for your RFQ</h2>
<p style="margin:0 0 12px">Your request has been registered and forwarded for review.</p>
<p style="margin:0 0 12px">Our team will contact you after reviewing the project scope.</p>
<hr style="border:none;border-top:1px solid #eee;margin:24px 0">
<p style="margin:0;font-size:12px;color:#999">Please do not reply to this automated message.</p>
</div>
</div>
</body></html>`,
    },
  },
  de: {
    contact: {
      subject: "Nachricht erhalten | PIMARON",
      text: "Vielen Dank für Ihre Kontaktaufnahme mit PIMARON.\n\nWir haben Ihre Nachricht erhalten und an das zuständige Team weitergeleitet. Wir werden uns so schnell wie möglich bei Ihnen melden.\n\nBitte antworten Sie nicht auf diese automatische Nachricht.",
      html: `<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#333;background:#f5f5f5">
<div style="max-width:520px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden">
<div style="background:#1a1a1a;padding:20px 24px;text-align:center">
<h1 style="margin:0;font-size:20px;color:#fff;letter-spacing:0.05em">PIMARON</h1>
</div>
<div style="padding:32px 24px">
<h2 style="margin:0 0 16px;font-size:16px;color:#1a1a1a">Vielen Dank für Ihre Nachricht</h2>
<p style="margin:0 0 12px">Wir haben Ihre Nachricht erhalten und an das zuständige Team weitergeleitet.</p>
<p style="margin:0 0 12px">Wir werden uns so schnell wie möglich bei Ihnen melden.</p>
<hr style="border:none;border-top:1px solid #eee;margin:24px 0">
<p style="margin:0;font-size:12px;color:#999">Bitte antworten Sie nicht auf diese automatische Nachricht.</p>
</div>
</div>
</body></html>`,
    },
    rfq: {
      subject: "Angebotsanfrage erhalten | PIMARON",
      text: "Vielen Dank für Ihre Angebotsanfrage an PIMARON.\n\nIhre Anfrage wurde registriert und zur Prüfung weitergeleitet. Unser Team wird sich nach Prüfung des Projektumfangs bei Ihnen melden.\n\nBitte antworten Sie nicht auf diese automatische Nachricht.",
      html: `<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#333;background:#f5f5f5">
<div style="max-width:520px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden">
<div style="background:#0a3d62;padding:20px 24px;text-align:center">
<h1 style="margin:0;font-size:20px;color:#fff;letter-spacing:0.05em">PIMARON</h1>
</div>
<div style="padding:32px 24px">
<h2 style="margin:0 0 16px;font-size:16px;color:#1a1a1a">Vielen Dank für Ihre Angebotsanfrage</h2>
<p style="margin:0 0 12px">Ihre Anfrage wurde registriert und zur Prüfung weitergeleitet.</p>
<p style="margin:0 0 12px">Unser Team wird sich nach Prüfung des Projektumfangs bei Ihnen melden.</p>
<hr style="border:none;border-top:1px solid #eee;margin:24px 0">
<p style="margin:0;font-size:12px;color:#999">Bitte antworten Sie nicht auf diese automatische Nachricht.</p>
</div>
</div>
</body></html>`,
    },
  },
};

// ---------------------------------------------------------------------------
// Send email via Resend API
// ---------------------------------------------------------------------------
interface EmailPayload {
  from: string;
  to: string[];
  subject: string;
  html: string;
  text: string;
  reply_to?: string;
}

async function sendEmail(
  apiKey: string,
  payload: EmailPayload,
): Promise<{ ok: boolean; id?: string }> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return { ok: false };
    const body = await res.json();
    return { ok: true, id: body?.id };
  } catch {
    return { ok: false };
  }
}

// ---------------------------------------------------------------------------
// Main handler
// ---------------------------------------------------------------------------
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return jsonResponse({ success: false, error: "Method not allowed" }, 405);
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    // Rate limit
    if (supabaseUrl && serviceKey) {
      const allowed = await withinRateLimit(
        supabaseUrl,
        clientKey(req),
        serviceKey,
      );
      if (!allowed) {
        return jsonResponse({ success: false, error: "Too many requests" }, 429);
      }
    }

    // Parse body
    let parsed: unknown;
    try {
      parsed = await req.json();
    } catch {
      return jsonResponse({ success: false, error: "Invalid request" }, 400);
    }
    if (typeof parsed !== "object" || parsed === null) {
      return jsonResponse({ success: false, error: "Invalid request" }, 400);
    }

    const payload = parsed as Record<string, unknown>;
    const type = payload.type as string;
    if (!ALLOWED_TYPES.includes(type as FormType)) {
      return jsonResponse({ success: false, error: "Invalid request" }, 400);
    }

    const rawData = payload.data;
    const data: Record<string, unknown> =
      typeof rawData === "object" && rawData !== null && !Array.isArray(rawData)
        ? (rawData as Record<string, unknown>)
        : {};

    const submissionId = typeof payload.submission_id === "string"
      ? payload.submission_id
      : "";

    // Email config
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const fromEmail =
      Deno.env.get("FROM_EMAIL") || "PIMARON Website <formularz@pimaron.com>";

    if (!resendApiKey) {
      return jsonResponse(
        { success: true, notification: "skipped", reason: "email_not_configured" },
        200,
      );
    }

    // Build notification email
    let subject: string;
    let html: string;
    let text: string;
    const userEmail = safeText(data.email, 254);

    if (type === "contact") {
      subject = contactSubject(data);
      html = contactHtml(data);
      text = contactText(data);
    } else if (type === "rfq") {
      subject = rfqSubject(data);
      html = rfqHtml(data);
      text = rfqText(data);
    } else {
      subject = careerSubject(data);
      html = careerHtml(data);
      text = careerText(data);
    }

    // Send notification to all recipients
    const notifResult = await sendEmail(resendApiKey, {
      from: fromEmail,
      to: PIMARON_FORM_RECIPIENTS,
      subject,
      html,
      text,
      ...(userEmail ? { reply_to: userEmail } : {}),
    });

    // Update DB status
    if (supabaseUrl && serviceKey && submissionId) {
      await updateEmailStatus(
        supabaseUrl,
        serviceKey,
        submissionId,
        notifResult.ok ? "sent" : "failed",
      );
    }

    // Send confirmation to user (only for contact/rfq, not career)
    if (notifResult.ok && userEmail && (type === "contact" || type === "rfq")) {
      const lang = safeText(data.language, 5).toLowerCase();
      const langKey = lang === "de" ? "de" : lang === "en" ? "en" : "pl";
      const confirm = confirmations[langKey][type];
      // Fire and forget — confirmation failure shouldn't affect the response
      sendEmail(resendApiKey, {
        from: fromEmail,
        to: [userEmail],
        subject: confirm.subject,
        html: confirm.html,
        text: confirm.text,
      }).catch(() => {});
    }

    if (!notifResult.ok) {
      return jsonResponse(
        { success: false, error: "email_delivery_failed" },
        500,
      );
    }

    return jsonResponse(
      { success: true, notification: "sent", messageId: notifResult.id },
      200,
    );
  } catch {
    return jsonResponse(
      { success: false, error: "Notification processing failed" },
      500,
    );
  }
});
