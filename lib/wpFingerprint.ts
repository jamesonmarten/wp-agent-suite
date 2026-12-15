export type Detected = {
  isWordPress: boolean;
  wpVersion: string | null;
  theme: string | null;
  plugins: { slug: string; version: string | null }[];
  missingHeaders: string[];
  exposedHeaders: string[];
};

const SECURITY_HEADERS = [
  "strict-transport-security",
  "x-content-type-options",
  "x-frame-options",
  "content-security-policy",
  "referrer-policy",
];

// Reads only what the page itself shows: asset paths, ?ver= query strings,
// the generator tag and response headers. Nothing here is guessed.
export function fingerprint(html: string, headers: Record<string, string>): Detected {
  const lower = html.toLowerCase();
  const isWordPress = lower.includes("/wp-content/") || lower.includes("/wp-includes/");

  const gen = html.match(/<meta[^>]+name=["']generator["'][^>]+content=["']WordPress\s+([\d.]+)["']/i);
  const wpVersion = gen ? gen[1] : null;

  const themeMatch = html.match(/\/wp-content\/themes\/([a-z0-9._-]+)\//i);
  const theme = themeMatch ? themeMatch[1] : null;

  const plugins = new Map<string, string | null>();
  const re = /\/wp-content\/plugins\/([a-z0-9._-]+)\/[^"'\s)]*?(?:\?[^"'\s)]*?ver=([\w.-]+))?["'\s)]/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    const slug = m[1].toLowerCase();
    const ver = m[2] || null;
    if (!plugins.has(slug) || (!plugins.get(slug) && ver)) plugins.set(slug, ver);
  }

  const h = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v]));
  const missingHeaders = SECURITY_HEADERS.filter((k) => !h[k]);
  const exposedHeaders: string[] = [];
  if (h["x-powered-by"]) exposedHeaders.push(`x-powered-by: ${h["x-powered-by"]}`);
  if (h["server"] && /\d/.test(h["server"])) exposedHeaders.push(`server: ${h["server"]}`);

  return {
    isWordPress,
    wpVersion,
    theme,
    plugins: [...plugins.entries()].map(([slug, version]) => ({ slug, version })).slice(0, 40),
    missingHeaders,
    exposedHeaders,
  };
}
