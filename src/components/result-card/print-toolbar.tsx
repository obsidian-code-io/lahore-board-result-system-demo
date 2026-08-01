"use client";

import { ArrowLeft, Download, Printer, Search } from "lucide-react";
import Link from "next/link";

const BUTTON =
  "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-3 text-[0.8125rem] font-medium transition-colors focus-visible:ring-3 focus-visible:outline-none";
const GHOST = `${BUTTON} border border-white/20 text-white/85 hover:border-white/40 hover:text-white focus-visible:ring-white/30`;
const SOLID = `${BUTTON} bg-white text-bise-abyss hover:bg-white/90 focus-visible:ring-white/40`;

export function PrintToolbar() {
  const print = () => window.print();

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
        <span className="hidden text-xs text-white/60 lg:inline">
          Choose “Save as PDF” as the destination.
        </span>
        <button type="button" onClick={print} className={GHOST}>
          <Download className="size-3.5" aria-hidden="true" />
          Save PDF
        </button>
        <button type="button" onClick={print} className={SOLID}>
          <Printer className="size-3.5" aria-hidden="true" />
          Print
        </button>
      </div>
    </div>
  );
}
