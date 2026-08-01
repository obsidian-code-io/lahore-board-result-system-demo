import Link from "next/link";
import { ArrowUpRight, QrCode, ScrollText, ShieldCheck } from "lucide-react";

import { SiteFooter } from "@/components/chrome/site-footer";
import { headerLinkClass, SiteHeader } from "@/components/chrome/site-header";
import { ResultSearchForm } from "@/components/search/result-search-form";
import { BOARD_DEFAULTS } from "@/lib/result/board-defaults";
import { DECLARED_SESSION } from "@/lib/result/data";
import { examYears, levelSpec } from "@/lib/result/exam-session";

import "./search.css";

const EYEBROW = "text-[0.625rem] font-semibold tracking-[0.16em] uppercase";

export default async function ResultSearchPage() {
  const years = examYears(DECLARED_SESSION.year);
  const declaredLevel = levelSpec(DECLARED_SESSION.level);

  return (
    <div className="search-shell bg-bise-paper flex flex-1 flex-col">
      <SiteHeader
        action={
          <Link href="/result" className={`hidden sm:inline-flex ${headerLinkClass}`}>
            All declared results
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        }
      />

      <main className="relative mx-auto -mt-10 w-full max-w-6xl px-5 pb-8 sm:px-8">
        <div className="grid items-start gap-4 lg:grid-cols-12">
          <section
            aria-labelledby="enquiry-heading"
            className="search-rise search-rise-2 ring-bise-rule/40 flex overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-28px_rgb(10_33_86/0.5)] ring-1 lg:col-span-7"
          >
            <div className="search-rail relative hidden w-9 shrink-0 sm:block">
              <span className="absolute inset-0 grid place-items-center">
                <span className="rotate-180 text-[0.625rem] font-semibold tracking-[0.32em] text-white/85 uppercase [writing-mode:vertical-rl]">
                  Session {DECLARED_SESSION.year}
                </span>
              </span>
            </div>

            <div className="min-w-0 flex-1 p-5 sm:p-6">
              <h2
                id="enquiry-heading"
                className={`text-bise-ink/60 ${EYEBROW} mb-4`}
              >
                Candidate details
              </h2>
              <ResultSearchForm
                years={years}
                defaults={{
                  level: DECLARED_SESSION.level,
                  examType: DECLARED_SESSION.examType,
                  year: DECLARED_SESSION.year,
                }}
              />
            </div>
          </section>

          <aside className="search-rise search-rise-3 flex flex-col gap-4 lg:col-span-5">
            <section className="ring-bise-rule/40 rounded-2xl bg-white p-5 ring-1">
              <h2 className={`text-bise-ink/60 ${EYEBROW}`}>
                Currently declared
              </h2>
              <p className="text-bise-abyss mt-2.5 font-mono text-[0.8125rem] leading-relaxed font-medium">
                {DECLARED_SESSION.examTitle}
              </p>
              <dl className="border-bise-rule/30 mt-3 grid grid-cols-2 gap-y-2 border-t pt-3 text-sm">
                <dt className="text-bise-ink/60">Certificate</dt>
                <dd className="text-bise-abyss text-right font-medium">
                  {declaredLevel.certificate}
                </dd>
                <dt className="text-bise-ink/60">Declared</dt>
                <dd className="text-bise-abyss text-right font-medium">
                  {BOARD_DEFAULTS.dateOfIssue}
                </dd>
                <dt className="text-bise-ink/60">Pass mark</dt>
                <dd className="text-bise-abyss text-right font-medium">
                  {BOARD_DEFAULTS.passingCriteria} per subject
                </dd>
              </dl>
              <Link
                href="/result"
                className="text-bise-royal hover:text-bise-abyss focus-visible:ring-bise-royal/30 mt-4 inline-flex items-center gap-1.5 rounded text-sm font-medium underline underline-offset-4 focus-visible:ring-3 focus-visible:outline-none"
              >
                Browse every declared result
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </section>

            <section className="ring-bise-rule/40 rounded-2xl bg-white p-5 ring-1">
              <h2 className={`text-bise-ink/60 ${EYEBROW}`}>What you get</h2>
              <ul className="mt-3 flex flex-col gap-3">
                <li className="flex gap-3">
                  <ScrollText
                    className="text-bise-royal mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-bise-abyss/85 text-sm leading-relaxed">
                    The full marks sheet — every paper, theory and practical,
                    with the subject grade beside it.
                  </p>
                </li>
                <li className="flex gap-3">
                  <QrCode
                    className="text-bise-royal mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-bise-abyss/85 text-sm leading-relaxed">
                    A QR code that resolves to the board&rsquo;s e-portal, so a
                    printed copy can be checked against the register.
                  </p>
                </li>
                <li className="flex gap-3">
                  <ShieldCheck
                    className="text-bise-royal mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-bise-abyss/85 text-sm leading-relaxed">
                    An A4 sheet that prints 1:1. Use your browser&rsquo;s print
                    dialog — no separate download.
                  </p>
                </li>
              </ul>
            </section>
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
