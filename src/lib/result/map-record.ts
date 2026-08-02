import { BOARD_DEFAULTS } from "./board-defaults";
import { GRADE_BANDS, gradeForPercentage, isPass } from "./grade";
import type { RawResultRow } from "./source-types";
import {
  SUBJECT_CATALOGUE,
  maxTotalFor,
  type SubjectSpec,
} from "./subject-catalogue";
import type { PassFail, ResultCard, SubjectRow } from "./types";

export const CONTACT = {
  website: "www.biselahore.com",
  phone: "042-99200192-97",
  email: "info@biselahore.com",
} as const;

const VERIFY_STEPS = [
  "Visit eportal.biselahore.com",
  "Enter Roll Number and apply for verification.",
  "Download verified Certificate and scan the QR Code.",
];

function splitTheory(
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

function formatDateOfBirth(iso: string | null): string {
  if (!iso) return "";
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return "";
  return `${day}.${month}.${year}`;
}

function tidy(value: string | null | undefined): string {
  return (value ?? "").trim().replace(/\s+/g, " ");
}

function toSubjectRow(
  spec: SubjectSpec,
  scoredPercent: number,
  sr: number,
): SubjectRow {
  const maxTotal = maxTotalFor(spec);
  const percentage = Math.min(Math.max(scoredPercent, 0), 100);

  const gotTotal = Math.round((percentage * maxTotal) / 100);
  const gotPractical = spec.practical
    ? Math.round((percentage * spec.practical) / 100)
    : 0;
  const { gotTheory1, gotTheory2 } = splitTheory(
    gotTotal - gotPractical,
    spec.theory1,
    spec.theory2,
  );

  return {
    sr,
    subject: spec.label,
    maxTheory1: spec.theory1,
    maxTheory2: spec.theory2,
    maxPractical: spec.practical,
    maxTotal,
    gotTheory1,
    gotTheory2,
    gotPractical: spec.practical === null ? null : gotPractical,
    gotTotal,
    grade: gradeForPercentage(percentage),
    status: isPass(percentage) ? "PASS" : "FAIL",
  };
}

export function mapRecord(raw: RawResultRow): ResultCard {
  const rollNo = String(raw.RollNoReal);

  const subjects: SubjectRow[] = [];
  for (const spec of SUBJECT_CATALOGUE) {
    const scoredPercent = raw[spec.column];
    if (scoredPercent === null || scoredPercent === undefined) continue;
    subjects.push(toSubjectRow(spec, scoredPercent, subjects.length + 1));
  }

  const totalMarks = subjects.reduce((sum, s) => sum + s.maxTotal, 0);
  const obtainedMarks = subjects.reduce((sum, s) => sum + s.gotTotal, 0);
  const percentage = totalMarks === 0 ? 0 : (obtainedMarks / totalMarks) * 100;

  const everySubjectPassed = subjects.every((s) => s.status === "PASS");
  const result: PassFail =
    everySubjectPassed && isPass(percentage) ? "PASS" : "FAIL";

  const registrationNo = tidy(raw.RegNum);
  const regPrefix = registrationNo.split("-")[0] || rollNo;

  return {
    rollNo,
    name: tidy(raw.Name),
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
    logoUrl: BOARD_DEFAULTS.logoUrl,
    photoUrl: BOARD_DEFAULTS.photoUrl,

    barcodeValue: `${regPrefix}-${rollNo}`,
    verifyUrl: `${BOARD_DEFAULTS.verifyUrlBase}/${rollNo}`,
    dateOfIssue: BOARD_DEFAULTS.dateOfIssue,
    showQr: BOARD_DEFAULTS.showQr,

    subjects,
    totalMarks,
    obtainedMarks,
    grade: gradeForPercentage(percentage),
    result,
    percentage,
    passingCriteria: BOARD_DEFAULTS.passingCriteria,

    gradeBands: GRADE_BANDS,
    verifySteps: VERIFY_STEPS,
    contact: CONTACT,
  };
}
