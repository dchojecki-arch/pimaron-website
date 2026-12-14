import type { LanguageCode, PageId } from '@/types/routes';

type Localized = Record<LanguageCode, string>;

/**
 * Date of the last real content change, used as <lastmod> in sitemap.xml.
 * Update it when page texts change; Google trusts lastmod only when it is accurate.
 */
export const contentLastUpdated = '2026-12-14';

export interface SeoPageMeta {
  name: Localized;
  title: Localized;
  description: Localized;
  type?: 'website' | 'article';
  noindex?: boolean;
  parent?: PageId;
}

const seoPages: Record<string, SeoPageMeta> = {
  home: {
    type: 'website',
    name: { pl: 'Strona główna', de: 'Startseite', en: 'Home' },
    title: {
      pl: 'Kontrola jakości i outsourcing produkcji | PIMARON',
      de: 'Qualitätskontrolle & Produktionsoutsourcing | PIMARON',
      en: 'Quality Control & Production Outsourcing | PIMARON',
    },
    description: {
      pl: 'Kontrola jakości, sortowanie, rework i outsourcing produkcji dla OEM, Tier 1 oraz przemysłu. PIMARON — doświadczenie i wsparcie operacyjne.',
      de: 'Qualitätskontrolle, Sortierung, Nacharbeit und Produktionsoutsourcing für OEM, Tier 1 und Industrie. PIMARON – Erfahrung und operative Unterstützung.',
      en: 'Quality control, sorting, rework and production outsourcing for OEMs, Tier 1 suppliers and industry. PIMARON — experience and operational support.',
    },
  },
  services: {
    type: 'website',
    name: { pl: 'Usługi', de: 'Dienstleistungen', en: 'Services' },
    title: {
      pl: 'Usługi jakościowe dla przemysłu i automotive | PIMARON',
      de: 'Qualitätsdienstleistungen für Automotive & Industrie | PIMARON',
      en: 'Quality Services for Automotive & Industry | PIMARON',
    },
    description: {
      pl: 'Przegląd usług PIMARON: rezydent jakościowy, kontrola jakości, sortowanie, rework, outsourcing i wsparcie produkcji — w jednym modelu współpracy.',
      de: 'Alle PIMARON Leistungen im Überblick: Resident Engineering, Qualitätskontrolle, Sortierung, Nacharbeit, Outsourcing und Produktionsunterstützung.',
      en: 'All PIMARON services at a glance: resident engineering, quality control, sorting, rework, outsourcing and production support in one operating model.',
    },
  },
  residentEngineering: {
    type: 'article',
    parent: 'services',
    name: { pl: 'Rezydent jakościowy', de: 'Resident Engineering', en: 'Resident Engineering' },
    title: {
      pl: 'Rezydent jakościowy u klienta (Resident Engineering) | PIMARON',
      de: 'Resident Engineering – Qualitätsvertretung vor Ort | PIMARON',
      en: 'Resident Engineering & Supplier Quality Support | PIMARON',
    },
    description: {
      pl: 'Rezydent jakościowy PIMARON reprezentuje dostawcę w zakładzie klienta: szybka komunikacja, bezpośrednia koordynacja i uporządkowane raportowanie.',
      de: 'Qualitätsvertretung vor Ort beim Kunden: schnelle Kommunikation, direkte Abstimmung und strukturiertes Reporting durch PIMARON Resident Engineers.',
      en: 'On-site quality representation at your customer’s plant: faster communication, direct coordination and structured reporting by PIMARON resident engineers.',
    },
  },
  qualityControl: {
    type: 'article',
    parent: 'services',
    name: { pl: 'Kontrola jakości', de: 'Qualitätskontrolle', en: 'Quality control' },
    title: {
      pl: 'Kontrola jakości i kontrola powierzchni części | PIMARON',
      de: 'Qualitätsprüfung vor Ort & Sichtprüfung von Bauteilen | PIMARON',
      en: 'Quality Control & Visual Inspection of Parts | PIMARON',
    },
    description: {
      pl: 'Kontrola wizualna, powierzchniowa, pomiarowa, przy przyjęciu i końcowa. Systematyczna kontrola jakości produkcji z raportem OK/NOK.',
      de: 'Sichtprüfung, Oberflächenprüfung, Messprüfung, Wareneingangs- und Endkontrolle – systematische Qualitätsprüfung Ihrer Produktion mit OK/NOK-Reporting.',
      en: 'Visual, surface, dimensional, incoming and final inspection — systematic quality control of your production output with OK/NOK reporting.',
    },
  },
  productionOutsourcing: {
    type: 'article',
    parent: 'services',
    name: { pl: 'Outsourcing produkcji', de: 'Produktionsoutsourcing', en: 'Production outsourcing' },
    title: {
      pl: 'Outsourcing produkcji i procesów | PIMARON',
      de: 'Produktionsoutsourcing für Industrie & Automotive | PIMARON',
      en: 'Production Outsourcing for Manufacturers | PIMARON',
    },
    description: {
      pl: 'Elastyczny outsourcing zadań produkcyjnych i kontrolnych — PIMARON przejmuje odpowiedzialność operacyjną za zdefiniowany segment procesu.',
      de: 'Flexibles Outsourcing von Produktions- und Prüfaufgaben – PIMARON übernimmt die operative Verantwortung für einen definierten Prozessabschnitt.',
      en: 'Flexible outsourcing of production and inspection tasks — PIMARON takes operational responsibility for a defined process segment.',
    },
  },
  sortingInspection: {
    type: 'article',
    parent: 'services',
    name: { pl: 'Sortowanie i kontrola', de: 'Sortierung & Prüfung', en: 'Sorting & inspection' },
    title: {
      pl: 'Sortowanie części i Quality Wall | PIMARON',
      de: 'Sortierarbeiten Automotive & Quality Wall | PIMARON',
      en: 'Sorting Services & Quality Wall | PIMARON',
    },
    description: {
      pl: 'Szybkie sortowanie, zabezpieczanie i kontrola wątpliwych partii — każdy element sprawdzony, części OK oddzielone od NOK.',
      de: 'Schnelle Sortierung, Containment und Prüfung verdächtiger Chargen – jedes Teil geprüft, OK- und NOK-Teile sauber getrennt.',
      en: 'Rapid sorting, containment and inspection of suspect lots — every part checked, OK separated from NOK.',
    },
  },
  rework: {
    type: 'article',
    parent: 'services',
    name: { pl: 'Rework', de: 'Nacharbeit', en: 'Rework' },
    title: {
      pl: 'Rework komponentów i naprawa części niezgodnych | PIMARON',
      de: 'Nacharbeit von Bauteilen & fehlerhaften Teilen | PIMARON',
      en: 'Rework Services for Nonconforming Components | PIMARON',
    },
    description: {
      pl: 'Profesjonalny rework niezgodnych części: korekta, weryfikacja i zwolnienie. Mniej odpadów i zabezpieczone dostawy.',
      de: 'Professionelle Nacharbeit fehlerhafter Teile: korrigieren, prüfen, freigeben – Ausschuss vermeiden und Lieferungen sichern.',
      en: 'Professional rework of nonconforming parts: correct, verify, release — reducing scrap and protecting deliveries.',
    },
  },
  productionSupport: {
    type: 'article',
    parent: 'services',
    name: { pl: 'Wsparcie produkcji', de: 'Produktionsunterstützung', en: 'Production support' },
    title: {
      pl: 'Wsparcie produkcji na linii | PIMARON',
      de: 'Produktionsunterstützung an der Linie | PIMARON',
      en: 'Production Line Support | PIMARON',
    },
    description: {
      pl: 'Wsparcie operacyjne na linii produkcyjnej — zdefiniowane czynności ze zintegrowaną kontrolą jakości i elastyczną obsadą.',
      de: 'Operative Unterstützung an Ihrer Produktionslinie – definierte Tätigkeiten mit integrierten Qualitätsprüfungen und flexibler Kapazität.',
      en: 'Operational support on your production line — defined activities with integrated quality checks and flexible capacity.',
    },
  },
  industries: {
    type: 'website',
    name: { pl: 'Branże', de: 'Branchen', en: 'Industries' },
    title: {
      pl: 'Branże przemysłowe – kontrola jakości dla producentów | PIMARON',
      de: 'Branchen – Qualitätssicherung für Hersteller | PIMARON',
      en: 'Industries – Quality Support for Manufacturers | PIMARON',
    },
    description: {
      pl: 'PIMARON wspiera producentów z branży motoryzacyjnej, maszynowej, elektrotechnicznej i dóbr konsumpcyjnych w kontroli jakości i stabilizacji produkcji.',
      de: 'PIMARON unterstützt Hersteller aus Automobil-, Maschinenbau-, Elektro- und Konsumgüterindustrie bei Qualitätskontrolle und Produktionsstabilisierung.',
      en: 'PIMARON supports manufacturers in automotive, machinery, electrical and consumer goods with quality control and production stabilisation.',
    },
  },
  automotive: {
    type: 'article',
    parent: 'industries',
    name: { pl: 'Motoryzacja', de: 'Automobilindustrie', en: 'Automotive' },
    title: {
      pl: 'Kontrola jakości automotive dla OEM i Tier 1 | PIMARON',
      de: 'Qualitätsdienstleister Automotive für OEM & Tier 1 | PIMARON',
      en: 'Automotive Quality Inspection for OEM & Tier 1 | PIMARON',
    },
    description: {
      pl: 'Wsparcie jakościowe produkcji motoryzacyjnej: jakość dostawców, kontrola komponentów, sortowanie, rework i rezydent jakościowy.',
      de: 'Qualitätsunterstützung für die Automobilproduktion: Lieferantenqualität, Bauteilprüfung, Sortierung, Nacharbeit und Resident Engineering.',
      en: 'Quality support for automotive production: supplier quality, component inspection, sorting, rework and resident engineering.',
    },
  },
  about: {
    type: 'website',
    name: { pl: 'O nas', de: 'Über uns', en: 'About us' },
    title: {
      pl: 'O nas – ponad 20 lat w projektach przemysłowych | PIMARON',
      de: 'Über uns – über 20 Jahre Erfahrung in Industrieprojekten | PIMARON',
      en: 'About Us – 20+ Years of Industrial Project Experience | PIMARON',
    },
    description: {
      pl: 'Poznaj PIMARON: ponad 20 lat pracy dla Tier 1 i OEM, projekty w Niemczech, Austrii i Belgii oraz system zarządzania jakością ISO 9001.',
      de: 'Lernen Sie PIMARON kennen: über 20 Jahre Projekte für Tier 1 und OEM in Deutschland, Österreich und Belgien sowie ein ISO 9001 Qualitätsmanagementsystem.',
      en: 'Meet PIMARON: 20+ years of projects for Tier 1 and OEM in Germany, Austria and Belgium, backed by an ISO 9001 quality management system.',
    },
  },
  quality: {
    type: 'website',
    name: { pl: 'Jakość', de: 'Qualität', en: 'Quality' },
    title: {
      pl: 'System jakości ISO 9001 i podejście do jakości | PIMARON',
      de: 'Qualitätsmanagement nach ISO 9001 | PIMARON',
      en: 'Quality Management & ISO 9001 | PIMARON',
    },
    description: {
      pl: 'Jak PIMARON zapewnia jakość: wykwalifikowany personel, nowoczesne narzędzia, przejrzysty proces kontroli i certyfikowany system ISO 9001.',
      de: 'So sichert PIMARON Qualität: qualifiziertes Personal, moderne Prüfmittel, ein transparenter Prüfprozess und ein zertifiziertes ISO 9001 System.',
      en: 'How PIMARON assures quality: qualified personnel, modern tools, a transparent inspection process and a certified ISO 9001 system.',
    },
  },
  careers: {
    type: 'website',
    name: { pl: 'Kariera', de: 'Karriere', en: 'Careers' },
    title: {
      pl: 'Praca w kontroli jakości i produkcji | PIMARON',
      de: 'Karriere in Qualitätssicherung & Produktion | PIMARON',
      en: 'Careers in Quality & Production | PIMARON',
    },
    description: {
      pl: 'Dołącz do PIMARON — przyjmujemy zgłoszenia od inżynierów jakości, kontrolerów i specjalistów wsparcia produkcji.',
      de: 'Werden Sie Teil von PIMARON – Initiativbewerbungen von Qualitätsingenieuren, Prüfern und Fachkräften der Produktion sind willkommen.',
      en: 'Join PIMARON — we welcome applications from quality engineers, inspectors and production support professionals.',
    },
  },
  contact: {
    type: 'website',
    name: { pl: 'Kontakt', de: 'Kontakt', en: 'Contact' },
    title: {
      pl: 'Kontakt – zapytanie o projekt | PIMARON',
      de: 'Kontakt – Projektanfrage | PIMARON',
      en: 'Contact – Project Inquiry | PIMARON',
    },
    description: {
      pl: 'Skontaktuj się z PIMARON w sprawie kontroli jakości, sortowania, reworku, rezydenta jakościowego lub outsourcingu produkcji.',
      de: 'Kontaktieren Sie PIMARON zu Qualitätskontrolle, Sortierung, Nacharbeit, Resident Engineering oder Produktionsoutsourcing.',
      en: 'Contact PIMARON about quality control, sorting, rework, resident engineering or production outsourcing.',
    },
  },
  privacy: {
    noindex: true,
    name: { pl: 'Polityka prywatności', de: 'Datenschutz', en: 'Privacy policy' },
    title: { pl: 'Polityka prywatności | PIMARON', de: 'Datenschutzerklärung | PIMARON', en: 'Privacy Policy | PIMARON' },
    description: {
      pl: 'Informacje o tym, jak PIMARON przetwarza Twoje dane osobowe.',
      de: 'Informationen zum Umgang mit Ihren personenbezogenen Daten bei PIMARON.',
      en: 'Information about how PIMARON handles your personal data.',
    },
  },
  cookies: {
    noindex: true,
    name: { pl: 'Polityka cookies', de: 'Cookie-Richtlinie', en: 'Cookie policy' },
    title: { pl: 'Polityka cookies | PIMARON', de: 'Cookie-Richtlinie | PIMARON', en: 'Cookie Policy | PIMARON' },
    description: {
      pl: 'Jak PIMARON używa plików cookies i jak zarządzać swoimi preferencjami.',
      de: 'Wie PIMARON Cookies verwendet und wie Sie Ihre Einstellungen verwalten.',
      en: 'How PIMARON uses cookies and how to manage your preferences.',
    },
  },
  imprint: {
    noindex: true,
    name: { pl: 'Nota prawna', de: 'Impressum', en: 'Imprint' },
    title: { pl: 'Nota prawna | PIMARON', de: 'Impressum | PIMARON', en: 'Imprint | PIMARON' },
    description: {
      pl: 'Informacje prawne o PIMARON sp. z o.o. sp.k.',
      de: 'Impressum und rechtliche Angaben zur PIMARON sp. z o.o. sp.k.',
      en: 'Legal information about PIMARON sp. z o.o. sp.k.',
    },
  },
  thankYou: {
    noindex: true,
    name: { pl: 'Dziękujemy', de: 'Danke', en: 'Thank you' },
    title: { pl: 'Dziękujemy | PIMARON', de: 'Danke | PIMARON', en: 'Thank You | PIMARON' },
    description: { pl: 'Dziękujemy za zapytanie.', de: 'Vielen Dank für Ihre Anfrage.', en: 'Thank you for your inquiry.' },
  },
  notFound: {
    noindex: true,
    name: { pl: 'Nie znaleziono', de: 'Nicht gefunden', en: 'Not found' },
    title: { pl: 'Strona nie znaleziona | PIMARON', de: 'Seite nicht gefunden | PIMARON', en: 'Page Not Found | PIMARON' },
    description: { pl: 'Szukana strona nie istnieje.', de: 'Die gesuchte Seite existiert nicht.', en: 'The page you are looking for does not exist.' },
  },
  portalLogin: {
    noindex: true,
    name: { pl: 'Portal Klienta', de: 'Kundenportal', en: 'Client portal' },
    title: { pl: 'Portal Klienta | PIMARON', de: 'Kundenportal | PIMARON', en: 'Client Portal | PIMARON' },
    description: {
      pl: 'Bezpieczny dostęp do informacji projektowych, raportów jakościowych i dokumentacji współpracy.',
      de: 'Sicherer Zugang zu Projektinformationen, Qualitätsberichten und Dokumenten der Zusammenarbeit.',
      en: 'Secure access to project information, quality reports and collaboration documents.',
    },
  },
  portalRequestAccess: {
    noindex: true,
    name: { pl: 'Poproś o dostęp', de: 'Zugang anfordern', en: 'Request access' },
    title: { pl: 'Poproś o dostęp | PIMARON', de: 'Zugang anfordern | PIMARON', en: 'Request Access | PIMARON' },
    description: {
      pl: 'Poproś o dostęp do Portalu Klienta PIMARON.',
      de: 'Zugang zum PIMARON Kundenportal anfordern.',
      en: 'Request access to the PIMARON client portal.',
    },
  },
  portalForgotPassword: {
    noindex: true,
    name: { pl: 'Resetowanie hasła', de: 'Passwort zurücksetzen', en: 'Reset password' },
    title: { pl: 'Resetowanie hasła | PIMARON', de: 'Passwort zurücksetzen | PIMARON', en: 'Reset Password | PIMARON' },
    description: {
      pl: 'Zresetuj hasło do Portalu PIMARON.',
      de: 'Setzen Sie Ihr PIMARON-Portalpasswort zurück.',
      en: 'Reset your PIMARON portal password.',
    },
  },
  portalDashboard: {
    noindex: true,
    name: { pl: 'Pulpit', de: 'Dashboard', en: 'Dashboard' },
    title: { pl: 'Pulpit | PIMARON', de: 'Dashboard | PIMARON', en: 'Dashboard | PIMARON' },
    description: {
      pl: 'Pulpit Portalu Klienta PIMARON.',
      de: 'PIMARON Kundenportal Dashboard.',
      en: 'PIMARON client portal dashboard.',
    },
  },
};

export function getSeoMeta(pageId: PageId | string): SeoPageMeta {
  return seoPages[pageId] || seoPages.notFound;
}

export const indexablePages: PageId[] = [
  'home',
  'services',
  'residentEngineering',
  'qualityControl',
  'productionOutsourcing',
  'sortingInspection',
  'rework',
  'productionSupport',
  'industries',
  'automotive',
  'about',
  'quality',
  'careers',
  'contact',
];
