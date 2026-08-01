export const LEVELS = [
  {
    value: "matric",
    label: "Matric",
    certificate: "SSC",
    full: "Secondary School Certificate",
    grades: "Classes 9–10",
  },
  {
    value: "intermediate",
    label: "Intermediate",
    certificate: "HSSC",
    full: "Higher Secondary School Certificate",
    grades: "Classes 11–12",
  },
] as const;

export type Level = (typeof LEVELS)[number]["value"];

export const EXAM_TYPES = [
  { value: "part-1-annual", label: "Part-I (Annual)", title: "PART-I ANNUAL" },
  { value: "part-2-annual", label: "Part-II (Annual)", title: "PART-II ANNUAL" },
  { value: "supplementary", label: "Supplementary", title: "SUPPLEMENTARY" },
] as const;

export type ExamType = (typeof EXAM_TYPES)[number]["value"];

const YEAR_SPAN = 10;

export function examYears(latest: string, span: number = YEAR_SPAN): string[] {
  const newest = Number(latest);
  if (!Number.isSafeInteger(newest)) return [latest];
  return Array.from({ length: span }, (_, i) => String(newest - i));
}

export function levelSpec(level: Level) {
  return LEVELS.find((entry) => entry.value === level) ?? LEVELS[0];
}

export function examTypeSpec(examType: ExamType) {
  return EXAM_TYPES.find((entry) => entry.value === examType) ?? EXAM_TYPES[0];
}

export function composeExamTitle({
  level,
  examType,
  year,
}: {
  level: Level;
  examType: ExamType;
  year: string;
}): string {
  return `${levelSpec(level).certificate} ${examTypeSpec(examType).title} EXAMINATION, ${year}`;
}

export function toLevel(raw: unknown): Level | null {
  return LEVELS.some((entry) => entry.value === raw) ? (raw as Level) : null;
}

export function toExamType(raw: unknown): ExamType | null {
  return EXAM_TYPES.some((entry) => entry.value === raw) ? (raw as ExamType) : null;
}

export function toYear(raw: unknown, allowed: string[]): string | null {
  return typeof raw === "string" && allowed.includes(raw) ? raw : null;
}

export const ROLL_NO_PATTERN = /^\d{4,8}$/;

export function toRollNo(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  return ROLL_NO_PATTERN.test(trimmed) ? trimmed : null;
}
