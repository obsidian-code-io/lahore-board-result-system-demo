import type { SubjectColumn } from "./source-types";

export type SubjectSpec = {
  column: SubjectColumn;
  label: string;
  theory1: number;
  theory2: number;
  practical: number | null;
};

export function maxTotalFor(spec: SubjectSpec): number {
  return spec.theory1 + spec.theory2 + (spec.practical ?? 0);
}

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
  { column: "Advance Islamic Studies1", label: "Advance Islamic Studies (Elective)", theory1: 50, theory2: 50, practical: null },
  { column: "Home Economics", label: "Home Economics", theory1: 60, theory2: 60, practical: 30 },
  { column: "Percian", label: "Persian", theory1: 50, theory2: 50, practical: null },
  { column: "Punjabi", label: "Punjabi", theory1: 50, theory2: 50, practical: null },
];
