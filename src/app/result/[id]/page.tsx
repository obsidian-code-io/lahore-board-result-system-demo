import type { Metadata } from "next";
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

/** `?qr=0` hides the block, `?qr=1` forces it; anything else defers to the record. */
function resolveShowQr(
  raw: string | string[] | undefined,
  fallback: boolean,
): boolean {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (value === undefined) return fallback;
  return value !== "0" && value !== "false";
}

export default async function ResultPage({
  params,
  searchParams,
}: ResultPageProps) {
  const [{ id }, query] = await Promise.all([params, searchParams]);

  const result = await getResultById(id);
  if (!result) notFound();

  const showQr = resolveShowQr(query.qr, result.showQr);

  // Rendered here so the encoder never reaches the client bundle.
  const qrSvg = showQr
    ? await QRCode.toString(result.verifyUrl, {
        type: "svg",
        margin: 0,
        errorCorrectionLevel: "M",
        color: { dark: "#000000", light: "#ffffff" },
      })
    : null;

  return (
    <main className="result-stage">
      <div className="result-stage-inner">
        <PrintToolbar />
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
