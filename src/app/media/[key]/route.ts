import type { NextRequest } from "next/server";

import { findProtectedAsset } from "@/lib/media/protected-assets";

/**
 * Serves the card's security artwork (crest, signature, guilloche) to the page that
 * renders it — and to nothing else.
 *
 * Every rejection is a 404 rather than a 403, so probing this route tells an attacker
 * nothing about which keys exist.
 */

/**
 * Deliberately *not* `immutable`. A long-lived cache entry can be replayed by the
 * browser to a request the guard would have refused — load the card, then paste the URL
 * into the address bar, and Chrome serves the PNG from cache without ever asking us.
 *
 * `no-cache` keeps the bytes in the cache but forces revalidation before every use, so
 * the guard runs against the *current* request. Normal page loads still cost nothing
 * but a 304; a direct navigation revalidates and gets a 404.
 *
 * (`Vary` cannot do this job here: Next.js overwrites the header with its own router
 * values, so a `Vary: Sec-Fetch-Dest` never reaches the browser.)
 */
const CACHE_CONTROL = "private, no-cache, must-revalidate";

function notFound(): Response {
  return new Response("Not found", {
    status: 404,
    headers: { "Cache-Control": "no-store" },
  });
}

/**
 * Fetch Metadata tells us *why* the browser is asking. A legitimate request is the page
 * painting an image on its own origin; a typed-in URL is a `document` navigation, a
 * hotlink is `cross-site`, and curl or a scraper sends no Sec-Fetch headers at all.
 */
function isSameOriginImageRequest(request: NextRequest): boolean {
  const destination = request.headers.get("sec-fetch-dest");
  const site = request.headers.get("sec-fetch-site");

  if (destination !== null || site !== null) {
    return destination === "image" && site === "same-origin";
  }

  // Browsers predating Fetch Metadata (Safari < 16.4) still send a same-origin Referer,
  // which a hotlink fails and a bare command-line fetch omits entirely.
  const referer = request.headers.get("referer");
  if (!referer) return false;

  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return false;

  try {
    return new URL(referer).host === host;
  } catch {
    return false;
  }
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ key: string }> },
): Promise<Response> {
  if (!isSameOriginImageRequest(request)) return notFound();

  const { key } = await context.params;
  const asset = findProtectedAsset(key);
  if (!asset) return notFound();

  // The key already is the content hash, so it doubles as a strong validator.
  const etag = `"${asset.key}"`;
  const headers: HeadersInit = {
    "Cache-Control": CACHE_CONTROL,
    ETag: etag,
    "Content-Disposition": "inline",
    "X-Content-Type-Options": "nosniff",
    // Browser-enforced: another site cannot embed these even with the URL.
    "Cross-Origin-Resource-Policy": "same-origin",
    "X-Robots-Tag": "noindex, noimageindex, noarchive",
  };

  if (request.headers.get("if-none-match") === etag) {
    return new Response(null, { status: 304, headers });
  }

  return new Response(new Uint8Array(asset.bytes), {
    status: 200,
    headers: {
      ...headers,
      "Content-Type": asset.contentType,
      "Content-Length": String(asset.bytes.byteLength),
    },
  });
}
