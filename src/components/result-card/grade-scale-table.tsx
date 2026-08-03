import type { CSSProperties } from "react";

import type { GradeBand } from "@/lib/result/types";

const CELL_BORDER = "1.5px solid var(--rule)";
/** --rule on --navy is nearly the same colour, so header rules must be light to read. */
const HEAD_BORDER = "1.5px solid #fff";

const HEAD_CELL: CSSProperties = {
  background: "var(--navy)",
  color: "#fff",
  // 11px/800 renders "BOUNDRIES OF" at ~88px inside a 90px cell, leaving no visible gap
  // either side of the divider; 9.5 restores the reference's breathing room.
  fontSize: 9.5,
  fontWeight: 800,
  textAlign: "center",
  verticalAlign: "middle",
  border: HEAD_BORDER,
  lineHeight: 1.35,
  padding: 0,
  whiteSpace: "nowrap",
};

const BODY_CELL: CSSProperties = {
  background: "#fff",
  color: "var(--ink-deep)",
  fontSize: 10.5,
  fontWeight: 800,
  textAlign: "center",
  verticalAlign: "middle",
  border: CELL_BORDER,
  lineHeight: 1,
  padding: 0,
  whiteSpace: "nowrap",
};

export function GradeScaleTable({ bands }: { bands: GradeBand[] }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 611,
        top: 866,
        width: 152.7,
        height: 222.6,
        zIndex: 2,
      }}
    >
      <table
        style={{
          borderCollapse: "collapse",
          tableLayout: "fixed",
          width: "100%",
          height: "100%",
        }}
      >
        <colgroup>
          <col style={{ width: 90 }} />
          <col style={{ width: 62.7 }} />
        </colgroup>
        <thead>
          <tr style={{ height: 44 }}>
            <th style={HEAD_CELL}>
              BOUNDRIES OF
              <br />
              SCORES
            </th>
            <th style={HEAD_CELL}>
              LETTERS
              <br />
              GRADE
            </th>
          </tr>
        </thead>
        <tbody>
          {bands.map((band) => (
            <tr key={band.range} style={{ height: 17.86 }}>
              <td style={BODY_CELL}>{band.range}</td>
              <td style={BODY_CELL}>{band.letter}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
