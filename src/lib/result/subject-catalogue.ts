import type { SubjectColumn } from "./source-types";

/**
 * Max marks per subject. Access stores a single obtained total per subject and nothing
 * else — no paper split, no practical, no maximum — so every denominator on the card
 * comes from here.
 *
 * TUNING NOTE: these are standard BISE SSC maxima. Against them the seeded test data
 * (values 42-74) lands around 45-50% overall, and Math at 42/150 falls below the 33%
 * pass mark. If the stored numbers are actually out of 100, set every subject to
 * theory1 50 / theory2 50 / practical null — that is the only change needed, and every
 * derived figure on the card follows.
 */
export type SubjectSpec = {
  /** Column name in Table1 — the odd spellings live here and nowhere else. */
  column: SubjectColumn;
  /** Name as printed in the marks table. */
  label: string;
  theory1: number;
  theory2: number;
  /** null for subjects with no practical component. */
  practical: number | null;
};

/** Derived, never stored, so the total cannot drift from its parts. */
export function maxTotalFor(spec: SubjectSpec): number {
  return spec.theory1 + spec.theory2 + (spec.practical ?? 0);
}

/** Print order on the card. */
export const SUBJECT_CATALOGUE: readonly SubjectSpec[] = [
  { column: "English", label: "English", theory1: 75, theory2: 75, practical: null },
  { column: "Urdu", label: "Urdu (Compulsory)", theory1: 75, theory2: 75, practical: null },
  { column: "Islamiyat", label: "Islamiyat (Compulsory)", theory1: 50, theory2: 50, practical: null },
  { column: "Pakistan Studies", label: "Pakistan Studies", theory1: 50, theory2: 50, practical: null },
  { column: "Advance Islamic Studies", label: "Advance Islamic Studies", theory1: 50, theory2: 50, practical: null },
  { column: "Math", label: "Mathematics", theory1: 75, theory2: 75, practical: null },
  { column: "Physics", label: "Physics", theory1: 60, theory2: 60, practical: 30 },
  { column: "Chemistry", label: "Chemistry", theory1: 60, theory2: 60, practical: 30 },
  { column: "Biology", label: "Biology", theory1: 60, theory2: 60, practical: 30 },
  // The DB duplicates this column with a trailing "1"; it prints as the elective paper.
  { column: "Advance Islamic Studies1", label: "Advance Islamic Studies (Elective)", theory1: 50, theory2: 50, practical: null },
  { column: "Home Economics", label: "Home Economics", theory1: 60, theory2: 60, practical: 30 },
  // "Percian" is a misspelling in Access; it must not print on a board document.
  { column: "Percian", label: "Persian", theory1: 50, theory2: 50, practical: null },
  { column: "Punjabi", label: "Punjabi", theory1: 50, theory2: 50, practical: null },
];
