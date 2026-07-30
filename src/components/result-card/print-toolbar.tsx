"use client";

import { ArrowLeft, Download, Printer } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

/**
 * The only client component in the card tree. Marking this leaf keeps all fourteen
 * sheet components server-only — a "use client" higher up would pull the whole card,
 * and the candidate data it renders, into the browser bundle.
 *
 * Both actions open the browser print dialog; "Save as PDF" is a destination there.
 * The hint text is load-bearing: a Download button that opens a print dialog with no
 * explanation reads as broken.
 */
export function PrintToolbar() {
  // Arrow form, not `onClick={window.print}` — the bare reference loses its `this`
  // binding and throws "Illegal invocation".
  const print = () => window.print();

  return (
    <div className="result-toolbar print:hidden">
      <Button asChild variant="outline" size="sm">
        <Link href="/result">
          <ArrowLeft />
          All results
        </Link>
      </Button>

      <div className="ml-auto flex items-center gap-2">
        <span className="hidden text-xs text-white/80 sm:inline">
          Choose “Save as PDF” as the destination.
        </span>
        <Button variant="secondary" size="sm" onClick={print}>
          <Download />
          Download PDF
        </Button>
        <Button size="sm" onClick={print}>
          <Printer />
          Print
        </Button>
      </div>
    </div>
  );
}
