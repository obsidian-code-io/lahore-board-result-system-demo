import { NextResponse } from "next/server";

import {
  CAPTCHA_COOKIE,
  CAPTCHA_TTL_SECONDS,
  issueCaptcha,
  renderCaptchaSvg,
} from "@/lib/result/captcha";

export const dynamic = "force-dynamic";

export async function GET() {
  const { code, token } = issueCaptcha();

  const response = new NextResponse(renderCaptchaSvg(code), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      "Content-Security-Policy":
        "default-src 'none'; style-src 'unsafe-inline'",
    },
  });

  response.cookies.set(CAPTCHA_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: CAPTCHA_TTL_SECONDS,
  });

  return response;
}
