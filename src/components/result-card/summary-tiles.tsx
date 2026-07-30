import type { CSSProperties } from "react";

import type { ResultCard } from "@/lib/result/types";

import {
  GradeIcon,
  ObtainedMarksIcon,
  PassingCriteriaIcon,
  PercentageIcon,
  ResultIcon,
  TotalMarksIcon,
} from "./graphics/tile-icons";

/**
 * The reference tiles are NOT equal width — they were laid out around their content,
 * so "Grade" and "Result" are visibly narrower than "Percentage". These widths and the
 * gaps between them are measured from the scan's tile borders; distributing evenly
 * instead makes the row drift ~19px right by the sixth tile.
 */
const TILE_WIDTHS = [115.5, 115.5, 92.3, 92.3, 130.2, 120.9];
const TILE_GAPS = [3.9, 5.4, 5.4, 4.7, 5.4];

const TILE: CSSProperties = {
  flexGrow: 0,
  flexShrink: 0,
  height: 100.9,
  background: "#fff",
  border: "2px solid var(--rule-tile)",
  borderRadius: 6,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "7px 4px 6px",
};

const LABEL: CSSProperties = {
  fontSize: 12.5,
  fontWeight: 400,
  color: "var(--ink)",
  lineHeight: 1,
  whiteSpace: "nowrap",
};

const GLYPH: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "var(--ink)",
};

const VALUE: CSSProperties = {
  fontSize: 25,
  fontWeight: 900,
  color: "var(--ink-deep)",
  lineHeight: 1,
  whiteSpace: "nowrap",
};

/** The six stat tiles under the marks table: label, glyph, value. */
export function SummaryTiles({ result }: { result: ResultCard }) {
  const tiles = [
    { label: "Total Marks", Icon: TotalMarksIcon, value: String(result.totalMarks) },
    { label: "Obtained Marks", Icon: ObtainedMarksIcon, value: String(result.obtainedMarks) },
    { label: "Grade", Icon: GradeIcon, value: result.grade },
    { label: "Result", Icon: ResultIcon, value: result.result },
    { label: "Percentage", Icon: PercentageIcon, value: result.percentage.toFixed(2) },
    { label: "Passing Criteria", Icon: PassingCriteriaIcon, value: result.passingCriteria },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 32.6,
        top: 699.6,
        width: 691.6,
        height: 100.9,
        zIndex: 2,
        display: "flex",
      }}
    >
      {tiles.map(({ label, Icon, value }, i) => (
        <div
          key={label}
          style={{
            ...TILE,
            width: TILE_WIDTHS[i],
            marginRight: TILE_GAPS[i] ?? 0,
          }}
        >
          <span style={LABEL}>{label}</span>
          <span style={GLYPH}>
            <Icon size={27} />
          </span>
          <span style={VALUE}>{value}</span>
        </div>
      ))}
    </div>
  );
}
