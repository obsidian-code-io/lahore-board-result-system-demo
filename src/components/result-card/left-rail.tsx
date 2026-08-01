import type { ReactNode } from "react";

import type { PassFail } from "@/lib/result/types";

import { BiseLogo } from "./graphics/bise-logo";
import { PassHologram } from "./graphics/pass-hologram";
import { ShieldBadge } from "./graphics/shield-badge";

const PANEL_LEFT = 31.0;
const PANEL_TOP = 4.0;
const PANEL_WIDTH = 116.3;
const PANEL_HEIGHT = 500.5;

function inPanel(cardY: number) {
  return cardY - PANEL_TOP;
}

function RailArt({
  cardY,
  height,
  children,
}: {
  cardY: number;
  height: number;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: inPanel(cardY),
        width: PANEL_WIDTH,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {children}
    </div>
  );
}

function RailCaption({
  cardY,
  fontSize,
  lineHeight,
  lines,
}: {
  cardY: number;
  fontSize: number;
  lineHeight: number;
  lines: string[];
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: inPanel(cardY),
        width: PANEL_WIDTH,
        color: "#fff",
        fontSize,
        fontWeight: 800,
        lineHeight,
        letterSpacing: 0,
        textAlign: "center",
      }}
    >
      {lines.map((line) => (
        <div key={line} style={{ whiteSpace: "nowrap" }}>
          {line}
        </div>
      ))}
    </div>
  );
}

export function LeftRail({
  logoUrl,
  sessionYear,
  result,
}: {
  logoUrl?: string;
  sessionYear: string;
  result: PassFail;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: PANEL_LEFT,
        top: PANEL_TOP,
        width: PANEL_WIDTH,
        height: PANEL_HEIGHT,
        zIndex: 2,
        borderRadius: 3,
        background:
          "linear-gradient(180deg, var(--rail-top), var(--rail-bottom))",
      }}
    >
      <RailArt cardY={22} height={90}>
        {logoUrl ? (
          <span className="crest-seal">
            <BiseLogo src={logoUrl} width={76} height={74} />
          </span>
        ) : (
          <BiseLogo width={92} height={90} />
        )}
      </RailArt>

      <RailCaption
        cardY={126}
        fontSize={13.5}
        lineHeight={1.25}
        lines={["Official", "Result Card"]}
      />

      <RailArt cardY={177} height={107}>
        <PassHologram size={107} result={result} />
      </RailArt>

      <RailCaption
        cardY={303}
        fontSize={13.5}
        lineHeight={1.3}
        lines={["BISE", "Lahore", sessionYear]}
      />

      <RailArt cardY={379} height={62}>
        <ShieldBadge width={58} height={62} />
      </RailArt>

      <RailCaption
        cardY={442}
        fontSize={10.5}
        lineHeight={1.35}
        lines={["Secure", "Verified", "Authentic"]}
      />
    </div>
  );
}
