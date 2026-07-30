import type { CSSProperties } from "react";

import type { ResultCard } from "@/lib/result/types";

/**
 * The 11-row candidate particulars table (x 172.9 -> 593.9, y 181.7 -> 496.1).
 *
 * Uniform 28.58px rows on a fixed layout, so the grid stays on the same rhythm whatever
 * the record contains. Labels and values are both regular weight, as printed.
 */

/** Every cell shares one treatment; only the column width differs. */
const CELL: CSSProperties = {
  border: "1.5px solid var(--rule)",
  padding: "0 8px",
  fontSize: 13.5,
  fontWeight: 400,
  color: "var(--ink)",
  verticalAlign: "middle",
  backgroundColor: "#ffffff",
  textAlign: "left",
  whiteSpace: "nowrap",
  overflow: "hidden",
};

const ROW_HEIGHT = 28.58;

export function CandidateTable({ result }: { result: ResultCard }) {
  const rows: { label: string; value: string }[] = [
    { label: "Roll No.", value: result.rollNo },
    { label: "Name", value: result.name },
    { label: "B-Form", value: result.bForm },
    { label: "Father Name", value: result.fatherName },
    { label: "Father CNIC", value: result.fatherCnic },
    { label: "Date of Birth", value: result.dateOfBirth },
    { label: "Registration No", value: result.registrationNo },
    { label: "Group", value: result.group },
    { label: "District", value: result.district },
    { label: "Category", value: result.category },
    { label: "Institute", value: result.institute },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 172.9,
        top: 181.7,
        width: 421,
        height: 314.4,
        zIndex: 2,
      }}
    >
      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
          height: "100%",
          tableLayout: "fixed",
        }}
      >
        <colgroup>
          <col style={{ width: 145.4 }} />
          <col style={{ width: 275.6 }} />
        </colgroup>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} style={{ height: ROW_HEIGHT }}>
              <td style={CELL}>{row.label}</td>
              <td style={CELL}>{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
