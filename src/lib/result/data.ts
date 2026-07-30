import "server-only";

import { mapRecord } from "./map-record";
import rawRecords from "./results.json";
import type { RawResultRow } from "./source-types";
import type { PassFail, ResultCard } from "./types";

export { GRADE_BANDS } from "./grade";

/** One row of the listing table — deliberately narrower than a full ResultCard. */
export type ResultSummary = {
  rollNo: string;
  name: string;
  fatherName: string;
  registrationNo: string;
  obtainedMarks: number;
  totalMarks: number;
  percentage: number;
  grade: string;
  result: PassFail;
};

export type ResultPage = {
  rows: ResultSummary[];
  /** 1-based and already clamped into range. */
  page: number;
  perPage: number;
  totalRows: number;
  /** Always at least 1, so an empty set never reads "Page 1 of 0". */
  totalPages: number;
  /** True when the requested page was out of range and got clamped. */
  clamped: boolean;
};

// Mapped once per server process. Module init is the natural memo here.
const ORDERED: ResultCard[] = (rawRecords as RawResultRow[]).map(mapRecord);
const BY_ROLL_NO = new Map(ORDERED.map((record) => [record.rollNo, record]));

function toSummary(record: ResultCard): ResultSummary {
  return {
    rollNo: record.rollNo,
    name: record.name,
    fatherName: record.fatherName,
    registrationNo: record.registrationNo,
    obtainedMarks: record.obtainedMarks,
    totalMarks: record.totalMarks,
    percentage: record.percentage,
    grade: record.grade,
    result: record.result,
  };
}

/**
 * Stands in for a real lookup so any roll number renders a card during development.
 * The roll number and the codes derived from it track whatever was requested;
 * everything else mirrors the first real record.
 */
function previewRecord(id: string): ResultCard {
  const sample = ORDERED[0];
  return {
    ...sample,
    id,
    rollNo: id,
    verifyUrl: `${sample.verifyUrl.replace(/\/[^/]*$/, "")}/${id}`,
  };
}

/**
 * The single data seam for the result card. Swap these bodies for a database or API
 * call without touching any component — that is why they stay async despite the
 * synchronous bodies.
 *
 * An unknown roll number must never resolve in production: a card that renders for an
 * ID the board does not hold is a forgery vector. The preview fallback is dev-only.
 */
export async function getResultById(id: string): Promise<ResultCard | null> {
  const match = BY_ROLL_NO.get(id);
  if (match) return match;

  return process.env.NODE_ENV === "production" ? null : previewRecord(id);
}

export async function getResultCount(): Promise<number> {
  return ORDERED.length;
}

export async function listResults({
  page,
  perPage,
}: {
  page: number;
  perPage: number;
}): Promise<ResultPage> {
  const totalRows = ORDERED.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / perPage));
  const clampedPage = Math.min(Math.max(1, page), totalPages);
  const start = (clampedPage - 1) * perPage;

  return {
    rows: ORDERED.slice(start, start + perPage).map(toSummary),
    page: clampedPage,
    perPage,
    totalRows,
    totalPages,
    clamped: clampedPage !== page,
  };
}
