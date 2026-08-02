import type { CSSProperties } from "react";

const BOARD_LINE: CSSProperties = {
  position: "absolute",
  left: 0,
  width: "100%",
  textAlign: "center",
  fontSize: 24,
  fontWeight: 900,
  color: "var(--ink-deep)",
  letterSpacing: "0.01em",
  lineHeight: 1.08,
  whiteSpace: "nowrap",
};

function PillStar() {
  return (
    <svg
      viewBox="0 0 100 100"
      width={16}
      height={16}
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0 }}
    >
      <path
        d="M50 0 L61.23 34.55 L97.55 34.55 L68.17 55.9 L79.39 90.45 L50 69.1 L20.61 90.45 L31.83 55.9 L2.45 34.55 L38.77 34.55 Z"
        fill="#ffffff"
      />
    </svg>
  );
}

export function CardHeader({ examTitle }: { examTitle: string }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 23.3,
        top: 0,
        width: 753.6,
        height: 182,
        zIndex: 2,
      }}
    >
      <div style={{ ...BOARD_LINE, top: 20.5 }}>BOARD OF INTERMEDIATE &amp;</div>
      <div style={{ ...BOARD_LINE, top: 46.9 }}>SECONDARY EDUCATION</div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 70.7,
          width: "100%",
          textAlign: "center",
          fontSize: 46,
          fontWeight: 900,
          color: "var(--ink-deep)",
          lineHeight: 1.02,
          whiteSpace: "nowrap",
        }}
      >
        <span
          style={{
            display: "inline-block",
            letterSpacing: "0.14em",
            marginRight: "-0.14em",
          }}
        >
          LAHORE
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 206.8,
          top: 121.5,
          width: 340,
          height: 33.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          backgroundColor: "var(--pill)",
          borderRadius: 17,
          border: "2px solid #ffffff",
        }}
      >
        <PillStar />
        <span
          style={{
            fontSize: 20,
            fontWeight: 900,
            color: "#ffffff",
            letterSpacing: "0.22em",
            marginRight: "-0.22em",
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          RESULT CARD
        </span>
        <PillStar />
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 162.5,
          width: "100%",
          textAlign: "center",
          fontSize: 17,
          fontWeight: 900,
          color: "var(--ink-deep)",
          letterSpacing: "0.01em",
          lineHeight: 1.1,
          whiteSpace: "nowrap",
        }}
      >
        {examTitle}
      </div>
    </div>
  );
}
