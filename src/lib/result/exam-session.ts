export const LEVELS = [
  {
    value: "matric",
    label: "Matric",
    certificate: "SSC",
    full: "Secondary School Certificate",
    grades: "Classes 9–10",
  },
] as const;

export type Level = (typeof LEVELS)[number]["value"];

export function levelSpec(level: Level) {
  return LEVELS.find((entry) => entry.value === level) ?? LEVELS[0];
}

export function toLevel(raw: unknown): Level | null {
  return LEVELS.some((entry) => entry.value === raw) ? (raw as Level) : null;
}

const ROLL_NO_PATTERN = /^\d{4,8}$/;

export function toRollNo(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  return ROLL_NO_PATTERN.test(trimmed) ? trimmed : null;
}
