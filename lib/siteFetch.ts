import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

// Only public http(s) sites may be fetched, so the scanner can't be pointed at
// localhost, private networks or cloud metadata addresses.
function isPrivateAddress(ip: string): boolean {
  if (isIP(ip) === 6) {
    const v = ip.toLowerCase();
    if (v === "::1" || v === "::") return true;
    if (v.startsWith("fc") || v.startsWith("fd") || v.startsWith("fe80")) return true;
    if (v.startsWith("::ffff:")) return isPrivateAddress(v.slice(7));
    return false;
  }
  const [a, b] = ip.split(".").map(Number);
  return (
    a === 0 || a === 10 || a === 127 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    a >= 224
  );
}

export async function assertPublicUrl(raw: string): Promise<URL> {
  const url = new URL(raw);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Only http and https URLs can be scanned.");
  }
  const host = url.hostname.replace(/^\[|\]$/g, "");
  const addresses = isIP(host) ? [host] : (await lookup(host, { all: true })).map((r) => r.address);
  if (!addresses.length || addresses.some(isPrivateAddress)) {
    throw new Error("That address isn't a public website.");
  }
  return url;
}

export type FetchedPage = {
  status: number;
  finalUrl: string;
  html: string;
  headers: Record<string, string>;
};

// Fetches a page, following up to 3 redirects and checking each hop is public.
export async function fetchPublicPage(raw: string, maxBytes = 1_000_000): Promise<FetchedPage> {
  let current = raw;
  for (let hop = 0; hop < 4; hop++) {
    const url = await assertPublicUrl(current);
    const res = await fetch(url, {
      redirect: "manual",
      signal: AbortSignal.timeout(12000),
      headers: { "User-Agent": "Mozilla/5.0 (compatible; DC-PluginScanner/1.0; +https://wp.devcabin.tech)" },
    });
    const location = res.headers.get("location");
    if (res.status >= 300 && res.status < 400 && location) {
      current = new URL(location, url).toString();
      continue;
    }
    const html = (await res.text()).slice(0, maxBytes);
    return { status: res.status, finalUrl: url.toString(), html, headers: Object.fromEntries(res.headers.entries()) };
  }
  throw new Error("Too many redirects.");
}
