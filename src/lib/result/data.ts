import "server-only";

import { BOARD_DEFAULTS } from "./board-defaults";
import {
  composeExamTitle,
  type ExamType,
  type Level,
} from "./exam-session";
import { mapRecord } from "./map-record";
import rawRecords from "./results.json";
import type { RawResultRow } from "./source-types";
import type { PassFail, ResultCard } from "./types";

export { GRADE_BANDS } from "./grade";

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
  page: number;
  perPage: number;
  totalRows: number;
  totalPages: number;
  clamped: boolean;
};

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

function previewRecord(id: string): ResultCard {
  const sample = ORDERED[0];
  return {
    ...sample,
    id,
    rollNo: id,
    verifyUrl: `${sample.verifyUrl.replace(/\/[^/]*$/, "")}/${id}`,
  };
}

export async function getResultById(id: string): Promise<ResultCard | null> {
  const match = BY_ROLL_NO.get(id);
  if (match) return match;

  return process.env.NODE_ENV === "production" ? null : previewRecord(id);
}

export async function getResultCount(): Promise<number> {
  return ORDERED.length;
}

export type DeclaredSession = {
  level: Level;
  examType: ExamType;
  year: string;
  examTitle: string;
};

export const DECLARED_SESSION: DeclaredSession = {
  level: BOARD_DEFAULTS.level as Level,
  examType: BOARD_DEFAULTS.examType as ExamType,
  year: BOARD_DEFAULTS.sessionYear,
  examTitle: composeExamTitle({
    level: BOARD_DEFAULTS.level as Level,
    examType: BOARD_DEFAULTS.examType as ExamType,
    year: BOARD_DEFAULTS.sessionYear,
  }),
};

export type SearchQuery = {
  rollNo: string;
  level: Level;
  examType: ExamType;
  year: string;
};

export type SearchOutcome =
  | { status: "found"; rollNo: string }
  | { status: "unknown-roll-no" }
  | { status: "undeclared-session"; declared: DeclaredSession };

export async function findResult(query: SearchQuery): Promise<SearchOutcome> {
  const sessionMatches =
    query.level === DECLARED_SESSION.level &&
    query.examType === DECLARED_SESSION.examType &&
    query.year === DECLARED_SESSION.year;

  if (!sessionMatches) {
    return { status: "undeclared-session", declared: DECLARED_SESSION };
  }

  return BY_ROLL_NO.has(query.rollNo)
    ? { status: "found", rollNo: query.rollNo }
    : { status: "unknown-roll-no" };
}

export async function sampleRollNumbers(limit: number): Promise<string[]> {
  return ORDERED.slice(0, limit).map((record) => record.rollNo);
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
