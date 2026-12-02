export const DEFAULT_REDIRECT = "/dashboard";

const PARSE_BASE = "http://agendaeasy.local";

export function getSafeRedirect(
  value: string | string[] | null | undefined,
  fallback: string = DEFAULT_REDIRECT,
): string {
  const candidate = Array.isArray(value) ? value[0] : value;

  if (typeof candidate !== "string" || candidate.length === 0) {
    return fallback;
  }

  if (!candidate.startsWith("/")) return fallback;
  if (candidate.startsWith("//") || candidate.includes("\\")) return fallback;

  try {
    const parsed = new URL(candidate, PARSE_BASE);
    if (parsed.origin !== PARSE_BASE) return fallback;
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return fallback;
  }
}
