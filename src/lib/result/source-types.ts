/**
 * The raw shape of one `Table1` row as exported by `scripts/export-accdb.mjs`.
 * Column names are copied verbatim from Access, including the misspelled `Percian`
 * and the trailing `1` on the duplicated Islamic Studies column.
 */
export type RawResultRow = {
  ID: number;
  RollNoReal: number;
  FormNo: number;
  Name: string;
  FatherName: string;
  /** Normalised to `YYYY-MM-DD` by the export script. */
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

/** Every subject column in Table1, in the order they should print on the card. */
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
