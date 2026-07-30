/** Navy "HOW TO VERIFY" cap stacked directly on the white box of numbered steps. */
export function VerifyBox({ steps }: { steps: string[] }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 36.2,
        top: 944.7,
        width: 169.5,
        height: 108.2,
        zIndex: 2,
      }}
    >
      <div
        style={{
          width: 169.5,
          height: 19.5,
          background: "var(--navy)",
          borderRadius: 3,
          color: "#fff",
          fontSize: 11.5,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          letterSpacing: "0.02em",
          whiteSpace: "nowrap",
        }}
      >
        HOW TO VERIFY
      </div>

      <div
        style={{
          width: 169.5,
          height: 88.7,
          background: "#fff",
          border: "1.5px solid var(--rule-tile)",
          borderRadius: 3,
          padding: "4px 6px",
          fontSize: 10,
          fontWeight: 400,
          color: "var(--ink)",
          lineHeight: 1.5,
        }}
      >
        {steps.map((step, index) => (
          <div key={step}>{`${index + 1}. ${step}`}</div>
        ))}
      </div>
    </div>
  );
}
