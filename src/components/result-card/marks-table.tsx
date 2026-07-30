import type { CSSProperties } from "react";

import type { SubjectRow } from "@/lib/result/types";

/**
 * Left-to-right column widths in card px, measured from the reference. Sums to the
 * table's 735.1px width, so `table-layout: fixed` places every rule exactly where the
 * scan has one — the two "Theory-II" columns are visibly wider than their "Theory-I"
 * neighbours, and "Total" under the maximums is the narrowest column on the sheet.
 */
const COLUMN_WIDTHS = [
  44.6, 175.6, 58.2, 61.6, 58.5, 43.4, 58.2, 61.6, 57.8, 57.8, 57.8,
];

const HEADER_ROW_1_HEIGHT = 16.8;
const HEADER_ROW_2_HEIGHT = 12.8;

/**
 * The block is a fixed 182.1px so the sheet stays exact A4; the header eats 29.6 of it,
 * leaving 152.5 for the body whatever the subject count. Nine subjects reproduce the
 * reference exactly (152.5 / 9 = 16.94 at 12px type); thirteen compress to 11.7px rows.
 * Without this the table would run straight through the summary tiles at y=699.6.
 */
const BODY_AREA_HEIGHT = 152.5;
const REFERENCE_ROW_HEIGHT = 16.94;
const REFERENCE_FONT_SIZE = 12;
/** Below this, digits stop being legible in print. */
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

const HEAD_CELL: CSSProperties = {
  border: CELL_BORDER,
  background: "var(--navy)",
  color: "#fff",
  padding: 0,
  fontSize: 10,
  fontWeight: 700,
  lineHeight: 1.05,
  textAlign: "center",
  verticalAlign: "middle",
  whiteSpace: "nowrap",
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

/** Only the subject name is set flush left; every other value is centred in its cell. */
const SUBJECT_CELL: CSSProperties = {
  ...BODY_CELL,
  textAlign: "left",
  padding: "0 5px",
  overflow: "hidden",
  textOverflow: "clip",
};

export function MarksTable({ subjects }: { subjects: SubjectRow[] }) {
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
        height: 182.1,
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
            <th rowSpan={2} style={HEAD_CELL}>
              SR.
              <br />
              NO.
            </th>
            <th rowSpan={2} style={HEAD_CELL}>
              Subject
            </th>
            <th colSpan={4} style={HEAD_CELL}>
              Subject
            </th>
            <th colSpan={3} style={HEAD_CELL}>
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
            <th style={HEAD_CELL}>Theory-I</th>
            <th style={HEAD_CELL}>Theory-II</th>
            <th style={HEAD_CELL}>Practical</th>
            <th style={HEAD_CELL}>Total</th>
            <th style={HEAD_CELL}>Theory-I</th>
            <th style={HEAD_CELL}>Theory-II</th>
            <th style={HEAD_CELL}>Total</th>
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
              <td style={bodyCell}>{row.gotTotal}</td>
              <td style={bodyCell}>{row.grade}</td>
              <td style={bodyCell}>{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
