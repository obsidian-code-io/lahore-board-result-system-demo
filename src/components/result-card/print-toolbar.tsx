"use client";

import { ArrowLeft, Download, Loader2, Printer, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const BUTTON =
  "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-3 text-[0.8125rem] font-medium transition-colors focus-visible:ring-3 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-60";
const GHOST = `${BUTTON} border border-white/20 text-white/85 hover:border-white/40 hover:text-white focus-visible:ring-white/30`;
const SOLID = `${BUTTON} bg-white text-bise-abyss hover:bg-white/90 focus-visible:ring-white/40`;

// The sheet is a fixed 794x1123 canvas — exactly A4 at 96dpi — so the rasterised
// capture maps onto a 210x297mm page with no letterboxing or distortion.
const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const CAPTURE_SCALE = 3;

function pdfFileName(rollNo: string, name: string): string {
  const slug = name
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `BISE-Lahore-Result-${rollNo}${slug ? `-${slug}` : ""}.pdf`;
}

export function PrintToolbar({
  rollNo,
  name,
}: {
  rollNo: string;
  name: string;
}) {
  const [downloading, setDownloading] = useState(false);

  const print = () => window.print();

  const downloadPdf = async () => {
    if (downloading) return;
    const sheet = document.querySelector<HTMLElement>(".result-sheet");
    if (!sheet) return;

    setDownloading(true);
    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas-pro"),
        import("jspdf"),
      ]);

      const canvas = await html2canvas(sheet, {
        scale: CAPTURE_SCALE,
        backgroundColor: "#ffffff",
      });

      const pdf = new jsPDF({ unit: "mm", format: "a4" });
      pdf.addImage(
        canvas.toDataURL("image/png"),
        "PNG",
        0,
        0,
        A4_WIDTH_MM,
        A4_HEIGHT_MM,
        undefined,
        "FAST",
      );
      pdf.save(pdfFileName(rollNo, name));
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="result-toolbar print:hidden">
      <Link href="/result" className={GHOST}>
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        All results
      </Link>
      <Link href="/" className={`${GHOST} hidden sm:inline-flex`}>
        <Search className="size-3.5" aria-hidden="true" />
        New search
      </Link>

      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          onClick={downloadPdf}
          disabled={downloading}
          className={GHOST}
        >
          {downloading ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Download className="size-3.5" aria-hidden="true" />
          )}
          {downloading ? "Generating…" : "Download PDF"}
        </button>
        <button type="button" onClick={print} className={SOLID}>
          <Printer className="size-3.5" aria-hidden="true" />
          Print
        </button>
      </div>
    </div>
  );
}
