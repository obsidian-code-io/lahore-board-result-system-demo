import type { GradeBand } from "./types";

type GradeThreshold = {
  /** Lowest whole percentage that earns this letter. */
  min: number;
  letter: string;
  /** The range exactly as printed in the card's grade ladder. */
  range: string;
};

/**
 * The board's grade ladder. `GRADE_BANDS` is derived from this list so the ladder
 * printed on the card can never disagree with the grade computed for a candidate.
 */
const GRADE_THRESHOLDS: readonly GradeThreshold[] = [
  { min: 90, letter: "A+", range: "90-100" },
  { min: 87, letter: "A", range: "87-89" },
  { min: 82, letter: "B+", range: "82-86" },
  { min: 77, letter: "B", range: "77-81" },
  { min: 70, letter: "C+", range: "70-76" },
  { min: 60, letter: "C", range: "60-69" },
  { min: 50, letter: "D+", range: "50-59" },
  { min: 40, letter: "D", range: "40-49" },
  { min: 33, letter: "E", range: "33-39" },
  { min: 0, letter: "F", range: "32&BELOW" },
];

export const GRADE_BANDS: GradeBand[] = GRADE_THRESHOLDS.map(
  ({ range, letter }) => ({ range, letter }),
);

export const PASS_THRESHOLD_PERCENT = 33;

/**
 * The printed bands are whole numbers and are not contiguous — "33-39" is followed by
 * "32&BELOW", leaving 32.1-32.9 unnamed. Rounding to a whole percentage first (boards
 * round) keeps the computed grade consistent with the printed range strings.
 */
export function gradeForPercentage(percentage: number): string {
  const rounded = Math.round(percentage);
  const band = GRADE_THRESHOLDS.find((t) => rounded >= t.min);
  return band ? band.letter : "F";
}

export function isPass(percentage: number): boolean {
  return Math.round(percentage) >= PASS_THRESHOLD_PERCENT;
}
