import type { GradeBand, ResultCard } from "./types";

export const GRADE_BANDS: GradeBand[] = [
  { range: "90-100", letter: "A+" },
  { range: "87-89", letter: "A" },
  { range: "82-86", letter: "B+" },
  { range: "77-81", letter: "B" },
  { range: "70-76", letter: "C+" },
  { range: "60-69", letter: "C" },
  { range: "50-59", letter: "D+" },
  { range: "40-49", letter: "D" },
  { range: "33-39", letter: "E" },
  { range: "32&BELOW", letter: "F" },
];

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

const RECORDS: ResultCard[] = [
  {
    id: "103789",
    rollNo: "103789",
    name: "Atta Ur Rehman Virk",
    bForm: "35404-2145070-7",
    fatherName: "Zulfiqar Ali",
    fatherCnic: "35404-8312515-8",
    dateOfBirth: "01.12.1993",
    registrationNo: "69838-SP.04-2020",
    group: "Science",
    district: "Sheikhupura",
    category: "Regular",
    institute: "Govt. Boys High School, Sheikhupura",

    examTitle: "SSC FIRST ANNUAL EXAMINATION, 2026",

    barcodeValue: "69838-42061-2026",
    verifyUrl: "https://eportal.biselahore.com/verify/103789",
    dateOfIssue: "06 Aug 2026",
    showQr: true,

    subjects: [
      {
        sr: 1,
        subject: "Translation of Holy Quran",
        maxTheory1: 50,
        maxTheory2: 50,
        maxPractical: null,
        maxTotal: 100,
        gotTheory1: 49,
        gotTheory2: 49,
        gotTotal: 98,
        grade: "A+",
        status: "PASS",
      },
      {
        sr: 2,
        subject: "Urdu (Compulsory)",
        maxTheory1: 75,
        maxTheory2: 75,
        maxPractical: null,
        maxTotal: 150,
        gotTheory1: 73,
        gotTheory2: 71,
        gotTotal: 144,
        grade: "A+",
        status: "PASS",
      },
      {
        sr: 3,
        subject: "English",
        maxTheory1: 75,
        maxTheory2: 75,
        maxPractical: null,
        maxTotal: 150,
        gotTheory1: 71,
        gotTheory2: 74,
        gotTotal: 145,
        grade: "A+",
        status: "PASS",
      },
      {
        sr: 4,
        subject: "Islamiyat (Compulsory)",
        maxTheory1: 50,
        maxTheory2: 50,
        maxPractical: null,
        maxTotal: 100,
        gotTheory1: 42,
        gotTheory2: 41,
        gotTotal: 83,
        grade: "B+",
        status: "PASS",
      },
      {
        sr: 5,
        subject: "Pakistan Studies",
        maxTheory1: 50,
        maxTheory2: 50,
        maxPractical: null,
        maxTotal: 100,
        gotTheory1: 43,
        gotTheory2: 45,
        gotTotal: 88,
        grade: "B+",
        status: "PASS",
      },
      {
        sr: 6,
        subject: "Mathematics",
        maxTheory1: 75,
        maxTheory2: 75,
        maxPractical: null,
        maxTotal: 150,
        gotTheory1: 69,
        gotTheory2: 69,
        gotTotal: 134,
        grade: "B+",
        status: "PASS",
      },
      {
        sr: 7,
        subject: "Physics",
        maxTheory1: 60,
        maxTheory2: 60,
        maxPractical: 30,
        maxTotal: 150,
        gotTheory1: 58,
        gotTheory2: 59,
        gotTotal: 117,
        grade: "B",
        status: "PASS",
      },
      {
        sr: 8,
        subject: "Chemistry",
        maxTheory1: 60,
        maxTheory2: 60,
        maxPractical: 30,
        maxTotal: 150,
        gotTheory1: 53,
        gotTheory2: 55,
        gotTotal: 108,
        grade: "C+",
        status: "PASS",
      },
      {
        sr: 9,
        subject: "Computer Science",
        maxTheory1: 60,
        maxTheory2: 60,
        maxPractical: 30,
        maxTotal: 150,
        gotTheory1: 51,
        gotTheory2: 53,
        gotTotal: 104,
        grade: "C",
        status: "PASS",
      },
    ],

    totalMarks: 1200,
    obtainedMarks: 1021,
    grade: "A",
    result: "PASS",
    percentage: 85.08,
    passingCriteria: "33%",

    gradeBands: GRADE_BANDS,
    verifySteps: VERIFY_STEPS,
    contact: CONTACT,
  },
];

/**
 * Stands in for a real lookup while there is only one seeded record, so any roll number
 * renders a card during development. The roll number and the codes derived from it track
 * whatever was requested; everything else mirrors the sample.
 */
function previewRecord(id: string): ResultCard {
  const sample = RECORDS[0];
  return {
    ...sample,
    id,
    rollNo: id,
    verifyUrl: `https://eportal.biselahore.com/verify/${id}`,
  };
}

/**
 * The single data seam for the result card. Swap the body for a database or API call
 * without touching any component.
 *
 * An unknown roll number must never resolve in production — a result card that renders
 * for an ID the board does not hold is a forgery vector. The preview fallback is
 * therefore development-only.
 */
export async function getResultById(id: string): Promise<ResultCard | null> {
  const match = RECORDS.find((record) => record.id === id);
  if (match) return match;

  return process.env.NODE_ENV === "production" ? null : previewRecord(id);
}
