export type PassFail = "PASS" | "FAIL";

export type SubjectRow = {
  /** Serial number as printed in the SR. NO. column. */
  sr: number;
  subject: string;
  /** Paper maximums. `maxPractical` is null for subjects without a practical. */
  maxTheory1: number;
  maxTheory2: number;
  maxPractical: number | null;
  maxTotal: number;
  /** Marks obtained. Practical obtained marks are folded into `gotTotal`. */
  gotTheory1: number;
  gotTheory2: number;
  gotTotal: number;
  grade: string;
  status: PassFail;
};

export type GradeBand = {
  /** Printed score range, e.g. "90-100" or "32&BELOW". */
  range: string;
  letter: string;
};

export type ResultCard = {
  id: string;
  rollNo: string;
  name: string;
  bForm: string;
  fatherName: string;
  fatherCnic: string;
  dateOfBirth: string;
  registrationNo: string;
  group: string;
  district: string;
  category: string;
  institute: string;

  examTitle: string;
  /** Year shown on the left rail; kept in step with `examTitle`. */
  sessionYear: string;

  /** Optional swap points for the real board assets. SVG placeholders render when absent. */
  photoUrl?: string;
  logoUrl?: string;
  signatureUrl?: string;

  /** Long-form registration number printed above the barcode and encoded into it. */
  barcodeValue: string;
  /** Encoded into the QR code. */
  verifyUrl: string;
  dateOfIssue: string;
  /** Default QR visibility for this record; a ?qr= search param overrides it. */
  showQr: boolean;

  subjects: SubjectRow[];

  totalMarks: number;
  obtainedMarks: number;
  grade: string;
  result: PassFail;
  percentage: number;
  passingCriteria: string;

  gradeBands: GradeBand[];
  verifySteps: string[];
  contact: {
    website: string;
    phone: string;
    email: string;
  };
};
