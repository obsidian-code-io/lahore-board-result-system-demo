import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

import { SiteFooter } from "@/components/chrome/site-footer";
import { headerLinkClass, SiteHeader } from "@/components/chrome/site-header";
import { DECLARED_SESSION, listResults } from "@/lib/result/data";

import "../search.css";

export const metadata: Metadata = {
  title: "Declared Results — BISE Lahore",
};

const DEFAULT_PER_PAGE = 10;
const MAX_PER_PAGE = 100;

function parsePositiveInt(
  raw: string | string[] | undefined,
  fallback: number,
): number {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (value === undefined || !/^\d+$/.test(value)) return fallback;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : fallback;
}

type ResultsIndexProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const TH =
  "px-3 py-2.5 text-[0.625rem] font-semibold tracking-[0.12em] uppercase text-white/70 whitespace-nowrap";
const TD = "px-3 py-3 text-sm text-bise-abyss";

export default async function ResultsIndexPage({
  searchParams,
}: ResultsIndexProps) {
  const query = await searchParams;

  const perPage = Math.min(
    parsePositiveInt(query.perPage, DEFAULT_PER_PAGE),
    MAX_PER_PAGE,
  );
  const requestedPage = parsePositiveInt(query.page, 1);
  const { rows, page, totalRows, totalPages, clamped } = await listResults({
    page: requestedPage,
    perPage,
  });

  const pageHref = (target: number) => {
    const params = new URLSearchParams();
    if (target > 1) params.set("page", String(target));
    if (perPage !== DEFAULT_PER_PAGE) params.set("perPage", String(perPage));
    const qs = params.toString();
    return qs ? `/result?${qs}` : "/result";
  };

  const firstRow = totalRows === 0 ? 0 : (page - 1) * perPage + 1;
  const lastRow = Math.min(page * perPage, totalRows);

  return (
    <div className="bg-bise-paper flex flex-1 flex-col">
      <SiteHeader
        action={
          <Link href="/" className={headerLinkClass}>
            Search a roll number
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        }
      />

      <main className="relative mx-auto -mt-10 w-full max-w-6xl px-5 pb-10 sm:px-8">
        <section className="search-rise search-rise-2 ring-bise-rule/40 overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-28px_rgb(10_33_86/0.5)] ring-1">
          <div className="border-bise-rule/30 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b p-5 sm:p-6">
            <div className="min-w-0">
              <h1 className="text-bise-abyss font-display text-xl font-bold sm:text-2xl">
                Declared results
              </h1>
              <p className="text-bise-ink/70 mt-1.5 font-mono text-xs sm:text-[0.8125rem]">
                {DECLARED_SESSION.examTitle}
              </p>
            </div>
            <p className="text-bise-ink/60 text-xs tabular-nums">
              {totalRows === 0
                ? "No candidates"
                : `${totalRows} candidate${totalRows === 1 ? "" : "s"}`}
            </p>
          </div>

          {clamped ? (
            <p
              role="status"
              className="border-bise-rule/30 bg-bise-paper text-bise-ink/80 border-b px-5 py-2.5 text-xs sm:px-6"
            >
              Page {requestedPage} does not exist — showing page {page} of{" "}
              {totalPages}.
            </p>
          ) : null}

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Declared results, showing {firstRow}–{lastRow} of {totalRows}.
              </caption>
              <thead className="bg-bise-navy">
                <tr>
                  <th scope="col" className={TH}>
                    Roll no.
                  </th>
                  <th scope="col" className={TH}>
                    Name
                  </th>
                  <th scope="col" className={`${TH} hidden sm:table-cell`}>
                    Father name
                  </th>
                  <th scope="col" className={`${TH} hidden lg:table-cell`}>
                    Registration no.
                  </th>
                  <th
                    scope="col"
                    className={`${TH} hidden text-right md:table-cell`}
                  >
                    Marks
                  </th>
                  <th scope="col" className={`${TH} text-right`}>
                    %
                  </th>
                  <th
                    scope="col"
                    className={`${TH} hidden text-center sm:table-cell`}
                  >
                    Grade
                  </th>
                  <th scope="col" className={`${TH} text-center`}>
                    Result
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="text-bise-ink/60 px-5 py-14 text-center text-sm"
                    >
                      No results have been published yet.
                    </td>
                  </tr>
                ) : (
                  rows.map((row) => (
                    <tr
                      key={row.rollNo}
                      className="border-bise-rule/25 focus-within:bg-bise-paper hover:bg-bise-paper relative isolate border-b transition-colors last:border-b-0"
                    >
                      <td className={`${TD} font-mono font-medium`}>
                        <Link
                          href={`/result/${row.rollNo}`}
                          aria-label={`Open result card for ${row.name}, roll number ${row.rollNo}`}
                          className="text-bise-royal focus-visible:ring-bise-royal rounded underline-offset-4 after:absolute after:inset-0 after:content-[''] hover:underline focus-visible:ring-2 focus-visible:outline-none"
                        >
                          {row.rollNo}
                        </Link>
                      </td>
                      <td className={`${TD} font-medium`}>{row.name}</td>
                      <td
                        className={`${TD} text-bise-ink/80 hidden sm:table-cell`}
                      >
                        {row.fatherName}
                      </td>
                      <td
                        className={`${TD} text-bise-ink/70 hidden font-mono text-xs lg:table-cell`}
                      >
                        {row.registrationNo}
                      </td>
                      <td
                        className={`${TD} hidden text-right font-mono tabular-nums md:table-cell`}
                      >
                        {row.obtainedMarks}
                        <span className="text-bise-ink/45">
                          /{row.totalMarks}
                        </span>
                      </td>
                      <td
                        className={`${TD} text-right font-mono font-medium tabular-nums`}
                      >
                        {row.percentage.toFixed(2)}
                      </td>
                      <td
                        className={`${TD} hidden text-center font-semibold sm:table-cell`}
                      >
                        {row.grade}
                      </td>
                      <td className={`${TD} text-center`}>
                        <span
                          className={
                            row.result === "PASS"
                              ? "inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wide text-emerald-800 ring-1 ring-emerald-600/25"
                              : "inline-flex rounded-full bg-red-50 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wide text-red-800 ring-1 ring-red-600/25"
                          }
                        >
                          {row.result}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <nav
            aria-label="Result pages"
            className="border-bise-rule/30 flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3.5 sm:px-6"
          >
            <p className="text-bise-ink/60 text-xs tabular-nums">
              {totalRows === 0
                ? "No results"
                : `${firstRow}–${lastRow} of ${totalRows} · Page ${page} of ${totalPages}`}
            </p>
            <div className="flex items-center gap-2">
              <PageLink href={pageHref(page - 1)} disabled={page <= 1} rel="prev">
                <ChevronLeft className="size-3.5" aria-hidden="true" />
                Previous
              </PageLink>
              <PageLink
                href={pageHref(page + 1)}
                disabled={page >= totalPages}
                rel="next"
              >
                Next
                <ChevronRight className="size-3.5" aria-hidden="true" />
              </PageLink>
            </div>
          </nav>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function PageLink({
  href,
  disabled,
  rel,
  children,
}: {
  href: string;
  disabled: boolean;
  rel?: string;
  children: ReactNode;
}) {
  const shape =
    "inline-flex h-8 items-center gap-1 rounded-lg border px-3 text-xs font-medium transition-colors";

  if (disabled) {
    return (
      <span
        aria-disabled="true"
        className={`${shape} border-bise-rule/40 text-bise-ink/35`}
      >
        {children}
      </span>
    );
  }

  return (
    <Link
      href={href}
      rel={rel}
      className={`${shape} border-bise-rule/60 text-bise-ink hover:border-bise-royal hover:text-bise-royal focus-visible:ring-bise-royal/30 focus-visible:ring-3 focus-visible:outline-none`}
    >
      {children}
    </Link>
  );
}
