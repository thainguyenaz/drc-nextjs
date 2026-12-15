// Promptwatch (AI referral analytics) scope rules.
//
// History: counsel (Justin) conditionally approved Promptwatch on 2026-12-08
// for public educational and blog pages only (allowlist). On 2026-12-15 the
// owner expanded it to sitewide, keeping the exclusions in
// PROMPTWATCH_EXCLUDED_PATHS below. Removing an exclusion needs counsel
// sign-off.
//
// What the vendor client sends (read from ingest.promptwatch.com/js/
// client.min.js v0.1.0 on 2026-12-08): project_id, action, version, and a
// payload of { href (full URL incl. query string and hash), referrer,
// locale, timezone }, via fetch POST with credentials:"omit". It sets no
// cookies or storage. With auto pageview ON it monkeypatches
// history.pushState and listens to popstate/hashchange, which would report
// EVERY client-side navigation for the rest of the session, including onto
// excluded pages. So PromptwatchScript loads it with auto pageview OFF and
// fires each hit manually, only after shouldReportPromptwatchHit() passes.

export const PROMPTWATCH_PROJECT_ID = "e555f7ac-3de2-4bc5-9250-f85010745e94";
// Self-hosted, pinned copy of the vendor client (vendor confirmed
// self-hosting is supported, 2026-12-14). Byte-identical to
// ingest.promptwatch.com/js/client.min.js v0.1.0 as fetched 2026-12-14;
// promptwatchScope.test.ts fails if the file changes. Updating it means a
// new reviewed file name and a new hash, never an in-place edit. Events
// still POST to ingest.promptwatch.com (CSP connect-src only).
export const PROMPTWATCH_SCRIPT_SRC = "/vendor/promptwatch/client-0.1.0.min.js";
export const PROMPTWATCH_SCRIPT_SHA256 =
  "2caf814d9fb7eab31007cb31312b2df96dc0b4792fdb963531e89488c7510633";

// SCOPE CHANGE 2026-12-15 (owner decision, Thai; BAA reviewed by counsel):
// expanded from educational/blog pages to SITEWIDE, including admissions and
// insurance pages, at the vendor's request. Previous scope was an allowlist
// of /blog/*, /resources/blog/* and three guides.
//
// Still excluded, PERMANENTLY unless counsel says otherwise:
// - Assessment pages: a pageview alone reveals health-condition intent
//   (counsel directive 2026-08-26 for /assessment-unavailable; same logic
//   for the on-site assessment).
// - Internal preview routes and API routes.
// Each entry is an exact path, or a prefix ending in "/*" for a section and
// everything under it.
export const PROMPTWATCH_EXCLUDED_PATHS = [
  "/assessment-unavailable/*",
  "/resources/mental-health-assessment/*",
  "/template-preview/*",
  "/api/*",
];

// Query parameters allowed to leave in the href. AI apps tag outbound links
// with utm_source (e.g. utm_source=chatgpt.com), which is the signal we want.
// Anything else (gclid, form prefill, search terms) means we skip the hit
// entirely, because the vendor client always sends the full href.
export const PROMPTWATCH_ALLOWED_QUERY_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
];

function normalizePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function matchesEntry(path: string, entry: string): boolean {
  if (entry.endsWith("/*")) {
    const base = entry.slice(0, -2);
    return path === base || path.startsWith(`${base}/`);
  }
  return path === entry;
}

export function isPromptwatchAllowedPath(
  pathname: string | null | undefined,
): boolean {
  if (!pathname || !pathname.startsWith("/")) return false;
  const path = normalizePath(pathname);
  return !PROMPTWATCH_EXCLUDED_PATHS.some((entry) => matchesEntry(path, entry));
}

export function hasOnlyAllowedQuery(search: string, hash: string): boolean {
  if (hash && hash !== "#") return false;
  const params = new URLSearchParams(search);
  return Array.from(params.keys()).every((key) =>
    PROMPTWATCH_ALLOWED_QUERY_KEYS.includes(key),
  );
}

export function shouldReportPromptwatchHit(loc: {
  pathname: string;
  search: string;
  hash: string;
}): boolean {
  return (
    isPromptwatchAllowedPath(loc.pathname) &&
    hasOnlyAllowedQuery(loc.search, loc.hash)
  );
}

// The vendor client sends document.referrer as `referrer` on the FIRST hit
// of a page load (later hits use the previously reported href, which has
// already passed these rules). Same-origin referrers carry the full DRC URL
// (Referrer-Policy strict-origin-when-cross-origin), so a hard navigation
// from /insurance to a blog post would leak "/insurance". Rule: an empty or
// cross-origin referrer is fine (that is the AI-referral signal: cross-origin
// referrers arrive as bare origins); a same-origin referrer must itself pass
// shouldReportPromptwatchHit, otherwise no hit is sent for that page load.
export function isSafePromptwatchReferrer(
  referrer: string,
  siteOrigin: string,
): boolean {
  if (!referrer) return true;
  let ref: URL;
  try {
    ref = new URL(referrer);
  } catch {
    return false;
  }
  if (ref.origin !== siteOrigin) return true;
  return shouldReportPromptwatchHit({
    pathname: ref.pathname,
    search: ref.search,
    hash: ref.hash,
  });
}

// Go-live switch. Preview deploys always load it (for the network test).
// Production loads it only when PROMPTWATCH_ENABLED=true is set in Vercel,
// which should happen only after counsel's final approval.
export function isPromptwatchEnabled(
  vercelEnv: string | undefined,
  flag: string | undefined,
): boolean {
  if (vercelEnv === "preview") return true;
  if (vercelEnv === "production") return flag === "true";
  return false;
}
