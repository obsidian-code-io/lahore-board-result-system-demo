/**
 * Values the card prints that Access does not store. Kept in one place so they can be
 * corrected without touching the mapping logic or any component.
 *
 * `bForm` and `fatherCnic` are deliberately absent: the database holds no national ID
 * numbers, and fabricating them onto an official-looking document would be misleading.
 * Those two rows render blank.
 */
export const BOARD_DEFAULTS = {
  examTitle: "SSC FIRST ANNUAL EXAMINATION, 2016",
  /** Printed on the left rail; keep in step with the year in `examTitle`. */
  sessionYear: "2016",
  group: "Science",
  district: "Lahore",
  category: "Regular",
  institute: "Govt. High School, Lahore",
  dateOfIssue: "06 Aug 2016",
  passingCriteria: "33%",
  /** Percentage at or above which a subject counts as passed. */
  passMarkPercent: 33,
  /** Base for the QR payload; the roll number is appended. */
  verifyUrlBase: "https://eportal.biselahore.com/verify",
  showQr: true,
} as const;
