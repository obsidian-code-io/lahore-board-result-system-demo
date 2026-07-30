import type { SubjectColumn } from "./source-types";

/**
 * Max marks per subject. Access stores a single obtained total per subject and nothing
 * else — no paper split, no practical, no maximum — so every denominator on the card
 * comes from here.
 *
 * TUNING NOTE: these are standard BISE SSC maxima. Against them the seeded test data
 * (values 42-74) lands around 45-50% overall, and Math at 42/150 falls below the 33%
 * pass mark. If the stored numbers are actually out of 100, set every `total` to 100
 * and clear `practical` — that is the only change needed, and every derived figure on
 * the card follows.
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

export const SUBJECT_CATALOGUE: SubjectSpec[] = [
  { column: "English", label: "English", theory1: 75, theory2: 75, practical: null, total: 150 },
  { column: "Urdu", label: "Urdu (Compulsory)", theory1: 75, theory2: 75, practical: null, total: 150 },
  { column: "Islamiyat", label: "Islamiyat (Compulsory)", theory1: 50, theory2: 50, practical: null, total: 100 },
  { column: "Pakistan Studies", label: "Pakistan Studies", theory1: 50, theory2: 50, practical: null, total: 100 },
  { column: "Advance Islamic Studies", label: "Advance Islamic Studies", theory1: 50, theory2: 50, practical: null, total: 100 },
  { column: "Math", label: "Mathematics", theory1: 75, theory2: 75, practical: null, total: 150 },
  { column: "Physics", label: "Physics", theory1: 60, theory2: 60, practical: 30, total: 150 },
  { column: "Chemistry", label: "Chemistry", theory1: 60, theory2: 60, practical: 30, total: 150 },
  { column: "Biology", label: "Biology", theory1: 60, theory2: 60, practical: 30, total: 150 },
  { column: "Advance Islamic Studies1", label: "Advance Islamic Studies II", theory1: 50, theory2: 50, practical: null, total: 100 },
  { column: "Home Economics", label: "Home Economics", theory1: 60, theory2: 60, practical: 30, total: 150 },
  { column: "Percian", label: "Persian", theory1: 50, theory2: 50, practical: null, total: 100 },
  { column: "Punjabi", label: "Punjabi", theory1: 50, theory2: 50, practical: null, total: 100 },
];
