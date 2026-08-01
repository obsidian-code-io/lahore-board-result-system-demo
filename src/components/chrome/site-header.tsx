import type { ReactNode } from "react";
import Link from "next/link";

import { BiseLogo } from "@/components/result-card/graphics/bise-logo";
import { Guilloche } from "@/components/result-card/graphics/guilloche";
import { BOARD_DEFAULTS } from "@/lib/result/board-defaults";

export function SiteHeader({ action }: { action?: ReactNode }) {
  return (
    <header className="search-masthead bg-bise-abyss relative isolate overflow-hidden">
      <div
        className="pointer-events-none absolute -top-32 -right-24 hidden opacity-45 sm:block"
        aria-hidden="true"
      >
        <Guilloche size={460} />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-5 pb-14 sm:px-8 sm:pt-6">
        <div className="search-rise search-rise-1 flex items-center gap-4 sm:gap-5">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-4 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-bise-gold/50 sm:gap-5"
          >
            <span className="grid shrink-0 place-items-center rounded-xl bg-white px-2 py-1.5 shadow-[0_2px_10px_rgb(2_23_66/0.45)]">
              <BiseLogo src={BOARD_DEFAULTS.logoUrl} width={64} height={46} />
            </span>
            <div className="min-w-0">
              <p className="font-display text-lg leading-none font-bold tracking-[0.14em] text-white sm:text-xl">
                BISE LAHORE
              </p>
              <p className="mt-1 text-xs leading-snug text-white/65 sm:text-[0.8125rem]">
                Board of Intermediate and Secondary Education, Lahore
              </p>
            </div>
          </Link>

          {action ? <div className="ml-auto shrink-0">{action}</div> : null}
        </div>
      </div>
    </header>
  );
}

export const headerLinkClass =
  "focus-visible:ring-bise-gold/50 inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3.5 py-2 text-[0.8125rem] font-medium text-white/85 transition-colors hover:border-white/40 hover:text-white focus-visible:ring-3 focus-visible:outline-none";
