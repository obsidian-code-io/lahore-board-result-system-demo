import type { CSSProperties } from "react";

import { SignatureMark } from "./graphics/signature-mark";

const ATTESTATION: CSSProperties = {
  fontSize: 12,
  fontWeight: 400,
  color: "var(--ink)",
  lineHeight: 1.35,
  whiteSpace: "nowrap",
};

/** Signature mark over the controller's attestation lines. */
export function SignatureBox({ signatureUrl }: { signatureUrl?: string }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 211.9,
        top: 944.7,
        width: 224.8,
        height: 108.2,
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
      <SignatureMark src={signatureUrl} width={120} height={40} />

      {/* The attestation stamp is green in the reference, not the document blue. */}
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
