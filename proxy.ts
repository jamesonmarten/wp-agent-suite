import { NextRequest, NextResponse } from "next/server";

// Best-effort abuse guard for the AI agent endpoints. Every call spends the
// server's OpenAI key, so anonymous callers get a small per-IP allowance.
// Counts live in memory per edge instance, so this slows scripted abuse
// rather than enforcing an exact quota.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 8;
const hits = new Map<string, { count: number; reset: number }>();

export function proxy(req: NextRequest) {
  const ip =
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
  } else {
    entry.count += 1;
    if (entry.count > MAX_REQUESTS) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a few minutes." },
        { status: 429, headers: { "Retry-After": String(Math.ceil((entry.reset - now) / 1000)) } }
      );
    }
  }
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  }
  return NextResponse.next();
}

export const config = { matcher: "/api/:path*" };
