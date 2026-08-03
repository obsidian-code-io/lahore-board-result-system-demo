import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import QRCode from "qrcode";

import { PrintToolbar } from "@/components/result-card/print-toolbar";
import { ResultCardSheet } from "@/components/result-card/result-card";
import { getResultById } from "@/lib/result/data";

import "./result-card.css";

type ResultPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function resolveShowQr(
  raw: string | string[] | undefined,
  fallback: boolean,
): boolean {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (value === undefined) return fallback;
  return value !== "0" && value !== "false";
}

/**
 * The QR points at this result page on whatever host is serving the app,
 * so a scan opens the card itself rather than a fixed external portal.
 */
async function resultPageUrl(id: string, fallback: string): Promise<string> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  if (!host) return fallback;

  const proto =
    requestHeaders.get("x-forwarded-proto") ??
    (/^(localhost|127\.)/.test(host) ? "http" : "https");

  return `${proto}://${host}/result/${encodeURIComponent(id)}`;
}

export default async function ResultPage({
  params,
  searchParams,
}: ResultPageProps) {
  const [{ id }, query] = await Promise.all([params, searchParams]);

  const result = await getResultById(id);
  if (!result) notFound();

  const showQr = resolveShowQr(query.qr, result.showQr);

  const qrSvg = showQr
    ? await QRCode.toString(await resultPageUrl(id, result.verifyUrl), {
        type: "svg",
        margin: 0,
        errorCorrectionLevel: "H",
        color: { dark: "#000000", light: "#ffffff" },
      })
    : null;

  return (
    <main className="result-stage">
      <div className="result-stage-inner">
        <PrintToolbar rollNo={result.rollNo} name={result.name} />
        <ResultCardSheet result={result} showQr={showQr} qrSvg={qrSvg} />
      </div>
    </main>
  );
}

export async function generateMetadata({
  params,
}: ResultPageProps): Promise<Metadata> {
  const { id } = await params;
  const result = await getResultById(id);

  return {
    title: result
      ? `Result Card ${result.rollNo} — BISE Lahore`
      : "Result Card — BISE Lahore",
  };
}
