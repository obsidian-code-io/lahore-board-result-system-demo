/*
 * The printed border of the sheet: two vertical bands carrying the repeated board name,
 * plus the security bar across the bottom edge. Everything here sits at zIndex 4, above
 * the polygon backdrop, the body content and the contact band.
 *
 * Paint order inside that layer matters. The bands run the full 1123px height and in the
 * reference they overprint *both* footer bands - the band text is legible across the
 * security bar's rows - so the bar is emitted first and the two edge bands after it.
 *
 * Band text is dark navy on the blue, not white: sampling the reference through the band
 * never yields a pixel brighter than the band itself, and the darkest core reads (0,16,41).
 * The glyphs very nearly fill the band - cap height measures ~16px across a ~21px band -
 * which puts the type at ~21px, not the 8.5px the original spec assumed.
 *
 * The two bands are not mirror images. Measured, the left is 23.3px of deeper royal blue
 * and the right only 17.1px of lighter periwinkle, starting at 776.9.
 */

const BAND_TEXT = "BOARD OF INTERMEDIATE & SECONDARY EDUCATION LAHORE";

/* Non-breaking: a run of ordinary spaces still collapses to one under `white-space: nowrap`. */
const BAND_GAP = "\u00a0".repeat(4);

/*
 * One run sets ~467px at 13.5px/0.06em, so four runs overflow 1123px at both ends once the
 * span is centred on the band. The clipped strip reads as continuous with no visible seam,
 * and the 180deg flip on the left band can never expose the end of the run.
 */
const BAND_RUN = Array.from({ length: 4 }, () => BAND_TEXT).join(BAND_GAP);

/**
 * One edge band. `flip` turns the run bottom-to-top for the left-hand side; the span is a
 * block so the transform applies at all (transforms are ignored on non-replaced inlines).
 */
function EdgeBand({
  left,
  width,
  background,
  flip,
}: {
  left: number;
  width: number;
  background: string;
  flip: boolean;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: 0,
        width,
        height: 1123,
        background,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 4,
      }}
    >
      <span
        style={{
          display: "block",
          writingMode: "vertical-rl",
          whiteSpace: "nowrap",
          color: "var(--frame-text)",
          fontSize: 21,
          fontWeight: 700,
          letterSpacing: "0.01em",
          lineHeight: 1,
          transform: flip ? "rotate(180deg)" : undefined,
        }}
      >
        {BAND_RUN}
      </span>
    </div>
  );
}

/*
 * A five-point star, drawn rather than typed: U+2605 is absent from Arial and falls back to
 * whatever symbol face the host happens to ship, which would move the labels. Outer radius
 * 11.5 / inner 4.394 in a 24 box gives ink of 21.87 x 20.80 units - 11.8 x 11.3px at the
 * 13px used here, matching the 11.6 x 11.0px measured off the reference.
 */
function StarGlyph() {
  return (
    <svg
      width={13}
      height={13}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0 }}
    >
      <path d="M12 0.5 L14.583 8.446 L22.937 8.446 L16.179 13.358 L18.76 21.304 L12 16.394 L5.24 21.304 L7.821 13.358 L1.063 8.446 L9.417 8.446 Z" />
    </svg>
  );
}

/**
 * A starred note in the bottom security bar. `left` is the note's own left edge; the 21px
 * box with centred items lands the cap height 10.5px below the bar's top, which is where
 * the reference sets it - the bar carries visibly more air below the type than above.
 */
function SecurityNote({ left, label }: { left: number; label: string }) {
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: 0,
        height: 21,
        display: "flex",
        alignItems: "center",
        gap: 5.5,
        whiteSpace: "nowrap",
      }}
    >
      <StarGlyph />
      <span style={{ fontSize: 15, fontWeight: 400, lineHeight: 1 }}>
        {label}
      </span>
    </div>
  );
}

export function PageFrame() {
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 1092.3,
          width: 794,
          height: 30.7,
          background: "var(--security-bg)",
          color: "#ffffff",
          zIndex: 4,
        }}
      >
        <SecurityNote left={23} label="This Document is digitally secured" />
        <SecurityNote left={513.4} label="Tamper Proof" />
        <SecurityNote left={632.8} label="Non Transferable" />
      </div>

      <EdgeBand left={0} width={23.3} background="var(--frame-left)" flip />
      <EdgeBand
        left={776.9}
        width={17.1}
        background="var(--frame-right)"
        flip={false}
      />
    </>
  );
}
