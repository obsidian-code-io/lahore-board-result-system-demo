import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listResults } from "@/lib/result/data";

export const metadata: Metadata = {
  title: "Results — BISE Lahore",
};

/** Small enough that the pager is exercised by the four seeded records. */
const DEFAULT_PER_PAGE = 3;
const MAX_PER_PAGE = 100;

/**
 * `?page=1&page=2` arrives as an array, and `Number("")` is 0 while
 * `parseInt("3abc")` is 3 — so only a strict digit test rejects every bad shape.
 */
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

  /** Omitting defaults keeps one canonical URL per view. */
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
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">
          Declared Results
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Select a candidate to open the official result card.
        </p>
      </header>

      {clamped ? (
        <p className="border-border bg-muted text-muted-foreground mb-4 rounded-md border px-3 py-2 text-sm">
          Page {requestedPage} does not exist — showing page {page} of{" "}
          {totalPages}.
        </p>
      ) : null}

      <div className="border-border overflow-hidden rounded-lg border">
        <Table>
          <TableCaption className="sr-only">
            Declared results, showing {firstRow}–{lastRow} of {totalRows}.
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Roll No.</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Father Name</TableHead>
              <TableHead className="hidden md:table-cell">
                Registration No.
              </TableHead>
              <TableHead className="text-right">Obtained</TableHead>
              <TableHead className="text-right">%</TableHead>
              <TableHead className="text-center">Grade</TableHead>
              <TableHead className="text-center">Result</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="text-muted-foreground py-10 text-center"
                >
                  No results have been published yet.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) => (
                <TableRow
                  key={row.rollNo}
                  className="focus-within:bg-muted hover:bg-muted relative isolate"
                >
                  {/*
                    Stretched link: one real <a> per row. Wrapping a <tr> in a <Link>
                    is invalid HTML (a <tbody> may not contain an <a>) and an onClick
                    row would need a client component and lose keyboard access.
                  */}
                  <TableCell className="font-medium">
                    <Link
                      href={`/result/${row.rollNo}`}
                      aria-label={`Open result card for ${row.name}, roll number ${row.rollNo}`}
                      className="underline-offset-4 after:absolute after:inset-0 after:content-[''] hover:underline"
                    >
                      {row.rollNo}
                    </Link>
                  </TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.fatherName}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    {row.registrationNo}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {row.obtainedMarks} / {row.totalMarks}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {row.percentage.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-center">{row.grade}</TableCell>
                  <TableCell className="text-center">
                    {/* Text, not colour alone, carries the meaning. */}
                    <Badge
                      variant={row.result === "PASS" ? "secondary" : "destructive"}
                    >
                      {row.result}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <nav
        aria-label="Result pages"
        className="mt-4 flex items-center justify-between gap-4"
      >
        <p className="text-muted-foreground text-sm">
          {totalRows === 0
            ? "No results"
            : `Showing ${firstRow}–${lastRow} of ${totalRows} · Page ${page} of ${totalPages}`}
        </p>
        <div className="flex gap-2">
          {/* A disabled <a> is not a thing in HTML — render a real disabled button. */}
          {page > 1 ? (
            <Button asChild variant="outline" size="sm">
              <Link href={pageHref(page - 1)}>Previous</Link>
            </Button>
          ) : (
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
          )}
          {page < totalPages ? (
            <Button asChild variant="outline" size="sm">
              <Link href={pageHref(page + 1)}>Next</Link>
            </Button>
          ) : (
            <Button variant="outline" size="sm" disabled>
              Next
            </Button>
          )}
        </div>
      </nav>
    </main>
  );
}
