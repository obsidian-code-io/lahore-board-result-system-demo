import { BOARD_DEFAULTS } from "./board-defaults";
import { GRADE_BANDS, gradeForPercentage, isPass } from "./grade";
import type { RawResultRow } from "./source-types";
import {
  SUBJECT_CATALOGUE,
  maxTotalFor,
  type SubjectSpec,
} from "./subject-catalogue";
import type { PassFail, ResultCard, SubjectRow } from "./types";

const CONTACT = {
  website: "www.biselahore.com",
  phone: "042-99200192-97",
  email: "info@biselahore.com",
} as const;

const VERIFY_STEPS = [
  "Visit eportal.biselahore.com",
  "Enter Roll Number and apply for verification.",
  "Download verified Certificate and scan the QR Code.",
];

/**
 * Splits one obtained total across the two theory papers so the printed papers always
 * sum to the printed total. The trick is to round ONE number and derive the other as
 * the remainder — rounding both is where sums drift by a mark.
 *
 * The split is proportional to the paper maxima, so unequal papers divide sensibly. On
 * an exact half (equal maxima, odd total) `Math.round` rounds up, so the odd mark
 * deterministically lands on Theory-I.
 */
export function splitTheory(
  gotTotal: number,
  maxTheory1: number,
  maxTheory2: number,
): { gotTheory1: number; gotTheory2: number } {
  const denominator = maxTheory1 + maxTheory2;
  if (gotTotal > denominator) {
    throw new RangeError(
      `Obtained ${gotTotal} exceeds the combined theory maximum ${denominator}.`,
    );
  }
  const gotTheory1 = Math.min(
    Math.round((gotTotal * maxTheory1) / denominator),
    maxTheory1,
  );
  return { gotTheory1, gotTheory2: gotTotal - gotTheory1 };
}

/** Access exports `yyyy-MM-dd`; the card prints `dd.MM.yyyy`. */
function formatDateOfBirth(iso: string | null): string {
  if (!iso) return "";
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return "";
  // Deliberately string-only: `new Date("1998-08-01")` parses as UTC midnight and
  // shifts to the previous day west of Greenwich.
  return `${day}.${month}.${year}`;
}

function tidy(value: string | null | undefined): string {
  return (value ?? "").trim().replace(/\s+/g, " ");
}

function toSubjectRow(
  spec: SubjectSpec,
  got: number,
  sr: number,
): SubjectRow {
  const maxTotal = maxTotalFor(spec);
  const { gotTheory1, gotTheory2 } = splitTheory(got, spec.theory1, spec.theory2);
  const percentage = (got / maxTotal) * 100;

  return {
    sr,
    subject: spec.label,
    maxTheory1: spec.theory1,
    maxTheory2: spec.theory2,
    maxPractical: spec.practical,
    maxTotal,
    gotTheory1,
    gotTheory2,
    gotTotal: got,
    grade: gradeForPercentage(percentage),
    status: isPass(percentage) ? "PASS" : "FAIL",
  };
}

/** Turns one raw Access row into the card model the components already consume. */
export function mapRecord(raw: RawResultRow): ResultCard {
  const rollNo = String(raw.RollNoReal);

  const subjects: SubjectRow[] = [];
  for (const spec of SUBJECT_CATALOGUE) {
    const got = raw[spec.column];
    if (got === null || got === undefined) continue;
    subjects.push(toSubjectRow(spec, got, subjects.length + 1));
  }

  const totalMarks = subjects.reduce((sum, s) => sum + s.maxTotal, 0);
  const obtainedMarks = subjects.reduce((sum, s) => sum + s.gotTotal, 0);
  const percentage = totalMarks === 0 ? 0 : (obtainedMarks / totalMarks) * 100;

  // A candidate who fails any single subject fails overall — clearing the aggregate is
  // not sufficient under board rules.
  const everySubjectPassed = subjects.every((s) => s.status === "PASS");
  const result: PassFail =
    everySubjectPassed && isPass(percentage) ? "PASS" : "FAIL";

  const registrationNo = tidy(raw.RegNum);
  const regPrefix = registrationNo.split("-")[0] || rollNo;

  return {
    id: rollNo,
    rollNo,
    name: tidy(raw.Name),
    // Access holds no national ID numbers; inventing them onto an official-looking
    // document would be misleading, so these print blank.
    bForm: "",
    fatherName: tidy(raw.FatherName),
    fatherCnic: "",
    dateOfBirth: formatDateOfBirth(raw.DOB),
    registrationNo,
    group: BOARD_DEFAULTS.group,
    district: BOARD_DEFAULTS.district,
    category: BOARD_DEFAULTS.category,
    institute: BOARD_DEFAULTS.institute,
    examTitle: BOARD_DEFAULTS.examTitle,
    sessionYear: BOARD_DEFAULTS.sessionYear,

    barcodeValue: `${regPrefix}-${rollNo}`,
    verifyUrl: `${BOARD_DEFAULTS.verifyUrlBase}/${rollNo}`,
    dateOfIssue: BOARD_DEFAULTS.dateOfIssue,
    showQr: BOARD_DEFAULTS.showQr,

    subjects,
    totalMarks,
    obtainedMarks,
    grade: gradeForPercentage(percentage),
    result,
    // Stored unrounded: SummaryTiles formats with .toFixed(2), and pre-rounding here
    // would round twice.
    percentage,
    passingCriteria: BOARD_DEFAULTS.passingCriteria,

    gradeBands: GRADE_BANDS,
    verifySteps: VERIFY_STEPS,
    contact: CONTACT,
  };
}
