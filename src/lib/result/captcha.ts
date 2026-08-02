import "server-only";

import {
  createHmac,
  randomBytes,
  randomInt,
  timingSafeEqual,
} from "node:crypto";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const LENGTH = 5;

export const CAPTCHA_COOKIE = "bise_captcha";
export const CAPTCHA_TTL_SECONDS = 10 * 60;

let generatedSecret: string | null = null;

function secret(): string {
  const configured = '399e6bc2249fb29f8069546eea4b8c8a9e17552dda630cbcc73b36d50dfb6baa';
  console.log("configured", configured);
  if (configured) return configured;

  if (!generatedSecret) {
    generatedSecret = randomBytes(32).toString("hex");
    console.warn(
      "CAPTCHA_SECRET is not set — generated a random key for this process. " +
        "Codes stay unforgeable, but a restart or a second instance invalidates " +
        "any code already issued. Set CAPTCHA_SECRET to keep them valid.",
    );
  }
  return generatedSecret;
}

function sign(code: string, expiresAt: number): string {
  return createHmac("sha256", secret())
    .update(`${code}.${expiresAt}`)
    .digest("hex");
}

export type IssuedCaptcha = {
  code: string;
  token: string;
};

export function issueCaptcha(): IssuedCaptcha {
  let code = "";
  for (let i = 0; i < LENGTH; i++) {
    code += ALPHABET[randomInt(ALPHABET.length)];
  }

  const expiresAt = Date.now() + CAPTCHA_TTL_SECONDS * 1000;
  return { code, token: `${expiresAt}.${sign(code, expiresAt)}` };
}

function normalise(input: string): string {
  return input.replace(/\s+/g, "").toUpperCase();
}

function isCorrect(input: string, token: string): boolean {
  const separator = token.indexOf(".");
  if (separator < 0) return false;

  const expiresAt = Number(token.slice(0, separator));
  if (!Number.isSafeInteger(expiresAt) || Date.now() > expiresAt) return false;

  const expected = Buffer.from(token.slice(separator + 1), "hex");
  const actual = Buffer.from(sign(normalise(input), expiresAt), "hex");

  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

const spent = new Map<string, number>();

function evictExpired(now: number): void {
  for (const [signature, expiresAt] of spent) {
    if (expiresAt <= now) spent.delete(signature);
  }
}

export function consumeCaptcha(
  input: string | null | undefined,
  token: string | null | undefined,
): boolean {
  if (!input || !token) return false;
  if (!isCorrect(input, token)) return false;

  const now = Date.now();
  evictExpired(now);

  const signature = token.slice(token.indexOf(".") + 1);
  if (spent.has(signature)) return false;

  spent.set(signature, Number(token.slice(0, token.indexOf("."))));
  return true;
}

const WIDTH = 168;
const HEIGHT = 56;

function glyph(char: string, index: number): string {
  const x = 20 + index * 30 + randomInt(-3, 4);
  const y = 38 + randomInt(-4, 5);
  const rotation = randomInt(-16, 17);
  const size = randomInt(25, 31);
  const fill = ["#0a2156", "#123c8f", "#0d2c65"][randomInt(3)];

  return (
    `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="700" ` +
    `font-family="Verdana,DejaVu Sans,Arial,sans-serif" letter-spacing="1" ` +
    `transform="rotate(${rotation} ${x} ${y})">${char}</text>`
  );
}

function noise(): string {
  let out = "";

  for (let i = 0; i < 2; i++) {
    const y = randomInt(12, HEIGHT - 12);
    out +=
      `<path d="M0 ${y} Q${WIDTH / 4} ${randomInt(4, HEIGHT - 4)} ${WIDTH / 2} ${y} ` +
      `T${WIDTH} ${randomInt(8, HEIGHT - 8)}" fill="none" stroke="#7fa6d8" stroke-width="1.4"/>`;
  }

  for (let i = 0; i < 44; i++) {
    out +=
      `<circle cx="${randomInt(WIDTH)}" cy="${randomInt(HEIGHT)}" r="1" ` +
      `fill="#94abce" opacity="0.7"/>`;
  }

  return out;
}

export function renderCaptchaSvg(code: string): string {
  const glyphs = code
    .split("")
    .map((char, index) => glyph(char, index))
    .join("");

  // Assembled via join() instead of `template` + `template`: the production
  // minifier constant-folds adjacent template literals whose interpolations
  // are all compile-time constants and drops the static text after the last
  // interpolation, emitting unparseable SVG (broken security image).
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="Security code">`,
    `<rect width="${WIDTH}" height="${HEIGHT}" fill="#eef3fa"/>`,
    noise(),
    glyphs,
    "</svg>",
  ].join("");
}
