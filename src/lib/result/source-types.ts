export type RawResultRow = {
  ID: number;
  RollNoReal: number;
  FormNo: number;
  Name: string;
  FatherName: string;
  DOB: string | null;
  TabName: string | null;
  RefNo: number | null;
  Bundle: number | null;
  PrevRollNo: number | null;
  PrevSessYear: number | null;
  Session: number | null;
  RegNum: string | null;

  English: number | null;
  Urdu: number | null;
  Islamiyat: number | null;
  "Pakistan Studies": number | null;
  "Advance Islamic Studies": number | null;
  Physics: number | null;
  Chemistry: number | null;
  Math: number | null;
  Biology: number | null;
  "Advance Islamic Studies1": number | null;
  "Home Economics": number | null;
  Percian: number | null;
  Punjabi: number | null;
};

export type SubjectColumn =
  | "English"
  | "Urdu"
  | "Islamiyat"
  | "Pakistan Studies"
  | "Advance Islamic Studies"
  | "Physics"
  | "Chemistry"
  | "Math"
  | "Biology"
  | "Advance Islamic Studies1"
  | "Home Economics"
  | "Percian"
  | "Punjabi";
