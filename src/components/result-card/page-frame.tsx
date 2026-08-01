const BAND_TEXT = "BOARD OF INTERMEDIATE & SECONDARY EDUCATION LAHORE";

const BAND_GAP = "\u00a0".repeat(4);

const BAND_RUN = Array.from({ length: 4 }, () => BAND_TEXT).join(BAND_GAP);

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
