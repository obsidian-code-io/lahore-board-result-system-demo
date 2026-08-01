export type PassFail = "PASS" | "FAIL";

export type SubjectRow = {
  sr: number;
  subject: string;
  maxTheory1: number;
  maxTheory2: number;
  maxPractical: number | null;
  maxTotal: number;
  gotTheory1: number;
  gotTheory2: number;
  gotTotal: number;
  grade: string;
  status: PassFail;
};

export type GradeBand = {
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
  sessionYear: string;

  photoUrl?: string;
  logoUrl?: string;
  signatureUrl?: string;

  barcodeValue: string;
  verifyUrl: string;
  dateOfIssue: string;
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
