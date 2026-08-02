import type { CSSProperties } from "react";

import { SignatureMark } from "./graphics/signature-mark";

const ATTESTATION: CSSProperties = {
  fontSize: 12,
  fontWeight: 400,
  color: "var(--ink)",
  lineHeight: 1.35,
  whiteSpace: "nowrap",
};

export function SignatureBox() {
  return (
    <div
      style={{
        position: "absolute",
        left: 208,
        top: 927,
        width: 227,
        height: 130,
        zIndex: 2,
        background: "#fff",
        border: "1.5px solid var(--rule-tile)",
        borderRadius: 6,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "4px 6px",
      }}
    >
      <SignatureMark width={140} height={52} />

      <div
        style={{
          fontSize: 10.5,
          fontWeight: 400,
          color: "var(--sign-green)",
          lineHeight: 1.35,
          whiteSpace: "nowrap",
        }}
      >
        Digitally Signed
      </div>
      <div style={ATTESTATION}>CONTROLLER OF EXAMINATIONS</div>
      <div style={ATTESTATION}>BISE LAHORE</div>
    </div>
  );
}
