/**
 * The percentage callout that replaced the summary tiles. Right-aligned above the grade
 * scale table, whose left edge (611) it shares so the two read as one column.
 */
export function PercentageNote({ percentage }: { percentage: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 611,
        top: 812,
        width: 152.7,
        zIndex: 2,
        textAlign: "right",
        color: "var(--ink)",
      }}
    >
      <div style={{ fontSize: 15, fontWeight: 400, lineHeight: 1.2 }}>
        Percentage
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.15 }}>
        {percentage.toFixed(2)}%
      </div>
    </div>
  );
}
