export function VerifyBox({ steps }: { steps: string[] }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 31.8,
        top: 972.6,
        width: 172,
        height: 84.5,
        zIndex: 2,
      }}
    >
      <div
        style={{
          width: 172,
          height: 22,
          background: "var(--navy)",
          borderRadius: 3,
          color: "#fff",
          fontSize: 12,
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
          width: 172,
          height: 62.5,
          background: "#fff",
          border: "1.5px solid var(--rule-tile)",
          borderRadius: 3,
          padding: "2px 6px",
          fontSize: 9.5,
          fontWeight: 400,
          color: "var(--ink)",
          lineHeight: 1.22,
        }}
      >
        {steps.map((step, index) => (
          <div key={step}>{`${index + 1}. ${step}`}</div>
        ))}
      </div>
    </div>
  );
}
