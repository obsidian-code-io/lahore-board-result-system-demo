import type { CSSProperties } from "react";

/**
 * Masthead: board name, LAHORE, the RESULT CARD pill and the exam title.
 *
 * The masthead is centred on the PAGE (x ~400), not on the column to the right of the
 * left rail — measured from the reference, LAHORE spans x 276.5..522.1 and the pill spans
 * x 221..581.5. So the block sits at x 150 w 500, giving a 400px centre, and every run
 * inside it is centred on that axis.
 */

/** Shared treatment for the two board-name lines. */
const BOARD_LINE: CSSProperties = {
  position: "absolute",
  left: 0,
  width: "100%",
  textAlign: "center",
  fontSize: 22,
  fontWeight: 900,
  color: "var(--ink-deep)",
  letterSpacing: "0.01em",
  lineHeight: 1.08,
  whiteSpace: "nowrap",
};

/**
 * Solid five-point star, as printed either side of RESULT CARD.
 * Outer radius 50, inner radius 19.1 (the 0.382 ratio) about a 100x100 box.
 */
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
        left: 150,
        top: 0,
        width: 500,
        height: 182,
        zIndex: 2,
      }}
    >
      <div style={{ ...BOARD_LINE, top: 21.9 }}>BOARD OF INTERMEDIATE &amp;</div>
      <div style={{ ...BOARD_LINE, top: 48.8 }}>SECONDARY EDUCATION</div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 70.7,
          width: "100%",
          textAlign: "center",
          fontSize: 42,
          fontWeight: 900,
          color: "var(--ink-deep)",
          lineHeight: 1.02,
          whiteSpace: "nowrap",
        }}
      >
        {/* The negative margin swallows the trailing letter-space so the word centres optically. */}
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

      {/* Rounded rectangle, radius 16 — not a full pill. 500 - 360.5 = 139.5, so left 69.75. */}
      <div
        style={{
          position: "absolute",
          left: 69.75,
          top: 120,
          width: 360.5,
          height: 36,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          backgroundColor: "var(--pill)",
          borderRadius: 16,
          border: "2px solid #ffffff",
        }}
      >
        <PillStar />
        <span
          style={{
            fontSize: 21,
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
          top: 159.9,
          width: "100%",
          textAlign: "center",
          fontSize: 16,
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
