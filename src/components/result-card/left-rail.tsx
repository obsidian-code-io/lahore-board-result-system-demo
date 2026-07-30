import type { ReactNode } from "react";

import { BiseLogo } from "./graphics/bise-logo";
import { PassHologram } from "./graphics/pass-hologram";
import { ShieldBadge } from "./graphics/shield-badge";

/**
 * The rail is a single solid navy panel, not a tile floating on the page.
 * Card-space box, measured from the reference: x 31.0, y 4.0, 116.3 x 500.5.
 */
const PANEL_LEFT = 31.0;
const PANEL_TOP = 4.0;
const PANEL_WIDTH = 116.3;
const PANEL_HEIGHT = 500.5;

/**
 * The spec quotes every rail item in card space; children are positioned inside
 * the panel, so each y loses the panel's own offset. Keeping the conversion
 * explicit means the numbers below can be diffed against the spec table verbatim.
 */
function inPanel(cardY: number) {
  return cardY - PANEL_TOP;
}

/** Horizontally centres one piece of art on the rail at an exact card-space y. */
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

/**
 * A centred stack of non-wrapping lines. Every rail caption is white and heavy;
 * only size, leading and vertical offset differ between the three of them.
 */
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

/**
 * Left rail: a full-height navy panel carrying the board crest, the PASS
 * hologram and the gold security shield, each captioned in white.
 *
 * The panel stops at y 504.5 so the marks table can run the full width of the
 * sheet underneath it.
 */
export function LeftRail({
  logoUrl,
  sessionYear,
}: {
  logoUrl?: string;
  /** Kept in step with the exam title so the sheet never shows two different years. */
  sessionYear: string;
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
      {/* Shield-shaped board crest */}
      <RailArt cardY={22} height={90}>
        <BiseLogo src={logoUrl} width={92} height={90} />
      </RailArt>

      <RailCaption
        cardY={126}
        fontSize={13.5}
        lineHeight={1.25}
        lines={["Official", "Result Card"]}
      />

      {/* Holographic PASS sticker */}
      <RailArt cardY={177} height={107}>
        <PassHologram size={107} />
      </RailArt>

      <RailCaption
        cardY={303}
        fontSize={13.5}
        lineHeight={1.3}
        lines={["BISE", "Lahore", sessionYear]}
      />

      {/* Gold security shield */}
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
