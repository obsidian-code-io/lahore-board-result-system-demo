import type { CSSProperties } from "react";

import { protectedAssetUrl } from "@/lib/media/protected-assets";
import type { ResultCard } from "@/lib/result/types";

import { Barcode } from "./graphics/barcode";
import { BiseLogo } from "./graphics/bise-logo";
import { PhotoFrame } from "./graphics/photo-frame";
import { QrCode } from "./graphics/qr-code";

const GAP_AFTER_QR_BLOCK = 1.9;
const GAP_ABOVE_BOX = 6.1;

const BOX: CSSProperties = {
  boxSizing: "border-box",
  background: "#fff",
  border: "2px solid var(--rule-tile)",
  flexShrink: 0,
};

const LABEL_LINE: CSSProperties = {
  color: "var(--ink-deep)",
  fontSize: 13,
  fontWeight: 800,
  lineHeight: 1.2,
  textAlign: "center",
  whiteSpace: "nowrap",
};

const DATE_LINE: CSSProperties = {
  color: "var(--ink-deep)",
  fontSize: 12.5,
  fontWeight: 800,
  lineHeight: 1.25,
  whiteSpace: "nowrap",
};

function CalendarGlyph() {
  return (
    <svg
      width={25}
      height={26}
      viewBox="0 0 26 28"
      fill="none"
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0, color: "var(--ink-deep)" }}
    >
      <path
        d="M8 1.1V5.8M18 1.1V5.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect x="1" y="5" width="24" height="22" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M1 7.2A2.2 2.2 0 0 1 3.2 5h19.6A2.2 2.2 0 0 1 25 7.2v4.4H1z"
        fill="currentColor"
      />
      <path
        d="M6.6 6.4v2a1.4 1.4 0 0 0 2.8 0v-2M16.6 6.4v2a1.4 1.4 0 0 0 2.8 0v-2"
        stroke="#fff"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M9 11.6V27M17 11.6V27M1 15.5h24M1 19.4h24M1 23.3h24"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function IdentityPanel({
  result,
  showQr,
  qrSvg,
}: {
  result: ResultCard;
  showQr: boolean;
  qrSvg: string | null;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: 604.8,
        top: 60,
        width: 162.1,
        height: 443.4,
        zIndex: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 7,
      }}
    >
      {showQr && qrSvg ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6.6,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              boxSizing: "border-box",
              width: 132,
              height: 23.4,
              borderRadius: 4,
              background: "var(--navy)",
              color: "#fff",
              fontSize: 11,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "0.02em",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            SCAN TO VERIFY
          </div>
          <div
            style={{
              ...BOX,
              width: 114,
              height: 100,
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <QrCode svg={qrSvg} size={88} />
            {/* Center crest, as printed on the official card. The QR is
                generated with error correction H, which tolerates it. */}
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                display: "grid",
                placeItems: "center",
                width: 26,
                height: 26,
                borderRadius: 5,
                background: "rgba(255, 255, 255, 0.92)",
              }}
            >
              <BiseLogo width={20} height={22} />
            </span>
          </div>
        </div>
      ) : null}

      <div style={{ marginTop: GAP_AFTER_QR_BLOCK, flexShrink: 0, display: "flex" }}>
        <PhotoFrame
          src={protectedAssetUrl("candidate-photo")}
          alt={result.name}
          width={149.6}
          height={166}
        />
      </div>

      <div
        style={{
          ...BOX,
          width: 162.1,
          height: 63.7,
          marginTop: GAP_ABOVE_BOX,
          borderRadius: 8,
          padding: "3px 5px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={LABEL_LINE}>Registration No.</div>
        <div style={LABEL_LINE}>{result.barcodeValue}</div>
        <div style={{ marginTop: 2, display: "flex", flexShrink: 0 }}>
          <Barcode value={result.barcodeValue} width={150} height={21} />
        </div>
      </div>

      <div
        style={{
          ...BOX,
          width: 162.1,
          height: 41,
          marginTop: GAP_ABOVE_BOX,
          borderRadius: 8,
          padding: "0 7px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
        }}
      >
        <CalendarGlyph />
        <div style={{ minWidth: 0 }}>
          <div style={DATE_LINE}>Date of Issue</div>
          <div style={DATE_LINE}>{result.dateOfIssue}</div>
        </div>
      </div>
    </div>
  );
}
