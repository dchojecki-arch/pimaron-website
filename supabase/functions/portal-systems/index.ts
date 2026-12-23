import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createRemoteJWKSet, type JWTVerifyGetKey } from "npm:jose@5";

import { readSystemConfig, resolveSystems } from "./systems.ts";
import { TokenError, verifyIdToken } from "./verifyToken.ts";

// ---------------------------------------------------------------------------
// Employee portal: which systems may this signed-in employee open?
//
// The browser sends the Microsoft ID token it received at sign-in. This
// function verifies it and maps the employee's security groups to systems.
// The mapping and the system addresses live only in this function's secrets.
// ---------------------------------------------------------------------------

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, X-Client-Info, Apikey, X-Portal-Token",
};

const jsonHeaders = {
  ...corsHeaders,
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
};

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), { status, headers: jsonHeaders });
}

let cachedKeys: { tenantId: string; getKey: JWTVerifyGetKey } | null = null;

function keysFor(tenantId: string): JWTVerifyGetKey {
  if (cachedKeys === null || cachedKeys.tenantId !== tenantId) {
    cachedKeys = {
      tenantId,
      getKey: createRemoteJWKSet(
        new URL(`https://login.microsoftonline.com/${tenantId}/discovery/v2.0/keys`),
      ),
    };
  }
  return cachedKeys.getKey;
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return json({ error: "method_not_allowed" }, 405);
  }

  const tenantId = (Deno.env.get("ENTRA_TENANT_ID") ?? "").trim();
  const clientId = (Deno.env.get("ENTRA_CLIENT_ID") ?? "").trim();
  const { config, missing } = readSystemConfig((name) => Deno.env.get(name));

  if (missing.length > 0) {
    console.warn(`portal-systems: missing or invalid secrets: ${missing.join(", ")}`);
  }
  if (tenantId === "" || clientId === "" || config.length === 0) {
    console.warn("portal-systems: not configured");
    return json({ error: "not_configured" }, 500);
  }

  const token = (req.headers.get("X-Portal-Token") ?? "").trim();

  try {
    const user = await verifyIdToken(token, { tenantId, clientId, getKey: keysFor(tenantId) });
    return json(
      {
        name: user.name,
        systems: user.overage ? [] : resolveSystems(user.groups, config),
        overage: user.overage,
      },
      200,
    );
  } catch (error) {
    if (error instanceof TokenError) {
      return json({ error: "unauthorized" }, 401);
    }
    console.error("portal-systems: unexpected failure");
    return json({ error: "server_error" }, 500);
  }
});
