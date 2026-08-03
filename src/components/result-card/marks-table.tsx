import type { CSSProperties } from "react";

import type { PassFail, SubjectRow } from "@/lib/result/types";

const COLUMN_WIDTHS = [
  42.6, 159, 54.2, 58.1, 48.9, 44.2, 58.1, 54.3, 50.4, 43, 62, 60.3,
];

const HEADER_ROW_1_HEIGHT = 19.5;
const HEADER_ROW_2_HEIGHT = 15;

const BODY_AREA_HEIGHT = 129;
const REFERENCE_ROW_HEIGHT = 16.94;
const REFERENCE_FONT_SIZE = 12;
const MIN_FONT_SIZE = 7.5;

function bodyMetrics(rowCount: number) {
  if (rowCount === 0) {
    return { rowHeight: REFERENCE_ROW_HEIGHT, fontSize: REFERENCE_FONT_SIZE };
  }
  const rowHeight = BODY_AREA_HEIGHT / rowCount;
  const fontSize = Math.max(
    MIN_FONT_SIZE,
    Math.min(
      REFERENCE_FONT_SIZE,
      (rowHeight / REFERENCE_ROW_HEIGHT) * REFERENCE_FONT_SIZE,
    ),
  );
  return { rowHeight, fontSize };
}

const CELL_BORDER = "1.5px solid var(--rule)";
/** --rule on --navy is nearly the same colour, so header rules must be light to read. */
const HEAD_BORDER = "1.5px solid #fff";

const HEAD_CELL: CSSProperties = {
  border: HEAD_BORDER,
  background: "var(--navy)",
  color: "#fff",
  padding: 0,
  fontSize: 11,
  fontWeight: 700,
  lineHeight: 1.05,
  textAlign: "center",
  verticalAlign: "middle",
  whiteSpace: "nowrap",
};

const SUB_HEAD_CELL: CSSProperties = {
  ...HEAD_CELL,
  fontSize: 9,
};

const BODY_CELL: CSSProperties = {
  border: CELL_BORDER,
  color: "var(--ink-deep)",
  padding: 0,
  fontSize: 12,
  fontWeight: 400,
  lineHeight: 1,
  textAlign: "center",
  verticalAlign: "middle",
  whiteSpace: "nowrap",
};

const SUBJECT_CELL: CSSProperties = {
  ...BODY_CELL,
  textAlign: "left",
  padding: "0 5px",
  overflow: "hidden",
  textOverflow: "clip",
};

/** The summary row closing the table: bold navy on white, same rules as the body. */
const GRAND_TOTAL_ROW_HEIGHT = 17;

const TOTAL_CELL: CSSProperties = {
  border: CELL_BORDER,
  color: "var(--ink)",
  padding: 0,
  fontSize: 12,
  fontWeight: 700,
  lineHeight: 1,
  textAlign: "center",
  verticalAlign: "middle",
  whiteSpace: "nowrap",
};

export type MarksTotals = {
  totalMarks: number;
  obtainedMarks: number;
  grade: string;
  result: PassFail;
};

/** The grand-total row prints "Pass"/"Fail", not the SHOUTED per-subject status. */
function titleCase(value: PassFail): string {
  return value.charAt(0) + value.slice(1).toLowerCase();
}

export function MarksTable({
  subjects,
  totals,
}: {
  subjects: SubjectRow[];
  totals: MarksTotals;
}) {
  const { rowHeight, fontSize } = bodyMetrics(subjects.length);
  const bodyCell: CSSProperties = { ...BODY_CELL, fontSize };
  const subjectCell: CSSProperties = { ...SUBJECT_CELL, fontSize };

  return (
    <div
      style={{
        position: "absolute",
        left: 31.8,
        top: 512.1,
        width: 735.1,
        height: 163.5 + GRAND_TOTAL_ROW_HEIGHT,
        zIndex: 2,
      }}
    >
      <table
        style={{
          borderCollapse: "collapse",
          tableLayout: "fixed",
          width: "100%",
        }}
      >
        <colgroup>
          {COLUMN_WIDTHS.map((width, index) => (
            <col key={index} style={{ width }} />
          ))}
        </colgroup>
        <thead>
          <tr style={{ height: HEADER_ROW_1_HEIGHT }}>
            <th rowSpan={2} style={SUB_HEAD_CELL}>
              SR.
              <br />
              NO.
            </th>
            <th rowSpan={2} style={HEAD_CELL}>
              Subject
            </th>
            <th colSpan={4} style={HEAD_CELL}>
              Total Marks
            </th>
            <th colSpan={4} style={HEAD_CELL}>
              Obtained Marks
            </th>
            <th rowSpan={2} style={HEAD_CELL}>
              Grade
            </th>
            <th rowSpan={2} style={HEAD_CELL}>
              Status
            </th>
          </tr>
          <tr style={{ height: HEADER_ROW_2_HEIGHT }}>
            <th style={SUB_HEAD_CELL}>Theory-I</th>
            <th style={SUB_HEAD_CELL}>Theory-II</th>
            <th style={SUB_HEAD_CELL}>Practical</th>
            <th style={SUB_HEAD_CELL}>Total</th>
            <th style={SUB_HEAD_CELL}>Theory-I</th>
            <th style={SUB_HEAD_CELL}>Theory-II</th>
            <th style={SUB_HEAD_CELL}>Practical</th>
            <th style={SUB_HEAD_CELL}>Total</th>
          </tr>
        </thead>
        <tbody style={{ background: "#fff" }}>
          {subjects.map((row) => (
            <tr key={row.sr} style={{ height: rowHeight }}>
              <td style={bodyCell}>{row.sr}</td>
              <td style={subjectCell}>{row.subject}</td>
              <td style={bodyCell}>{row.maxTheory1}</td>
              <td style={bodyCell}>{row.maxTheory2}</td>
              <td style={bodyCell}>{row.maxPractical ?? "-"}</td>
              <td style={bodyCell}>{row.maxTotal}</td>
              <td style={bodyCell}>{row.gotTheory1}</td>
              <td style={bodyCell}>{row.gotTheory2}</td>
              <td style={bodyCell}>{row.gotPractical ?? "-"}</td>
              <td style={bodyCell}>{row.gotTotal}</td>
              <td style={bodyCell}>{row.grade}</td>
              <td style={bodyCell}>{row.status}</td>
            </tr>
          ))}

          {/* Column spans mirror the header groups: 2 label + 4 max + 4 obtained + 2. */}
          <tr style={{ height: GRAND_TOTAL_ROW_HEIGHT }}>
            <td colSpan={2} style={TOTAL_CELL}>
              Grand Total
            </td>
            <td colSpan={4} style={TOTAL_CELL}>
              {totals.totalMarks}
            </td>
            <td colSpan={4} style={TOTAL_CELL}>
              {totals.obtainedMarks}
            </td>
            <td style={TOTAL_CELL}>{totals.grade}</td>
            <td style={TOTAL_CELL}>{titleCase(totals.result)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
