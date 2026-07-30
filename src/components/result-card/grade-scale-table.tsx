import type { CSSProperties } from "react";

import type { GradeBand } from "@/lib/result/types";

const CELL_BORDER = "1.5px solid var(--rule)";

const HEAD_CELL: CSSProperties = {
  background: "var(--navy)",
  color: "#fff",
  fontSize: 10,
  fontWeight: 800,
  textAlign: "center",
  verticalAlign: "middle",
  border: CELL_BORDER,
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

/** Score boundaries to letter grades. "BOUNDRIES" is the board's own spelling. */
export function GradeScaleTable({ bands }: { bands: GradeBand[] }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 602.9,
        top: 825.1,
        width: 155.8,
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
          <col style={{ width: 92.6 }} />
          <col style={{ width: 63.2 }} />
        </colgroup>
        <thead>
          <tr style={{ height: 31.8 }}>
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
            <tr key={band.range} style={{ height: 19.08 }}>
              <td style={BODY_CELL}>{band.range}</td>
              <td style={BODY_CELL}>{band.letter}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
