/**
 * The pale low-poly backdrop. Two zones, matching the reference scan: a faceted band
 * across the top ~200px behind the header, and a large diagonal sweep across the
 * lower right. The vertical middle of the sheet stays white so content reads cleanly.
 */
export function PolyBackground() {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 794,
        height: 1123,
        zIndex: 0,
      }}
    >
      <svg width={794} height={1123} viewBox="0 0 794 1123" aria-hidden="true">
        {/* ---- top faceted band ---- */}
        <polygon points="0,0 214,0 96,118 0,86" fill="var(--poly-2)" />
        <polygon points="96,118 214,0 268,0 168,150" fill="var(--poly-1)" />
        <polygon points="0,86 96,118 60,196 0,170" fill="var(--poly-1)" />
        <polygon points="168,150 268,0 322,0 232,142" fill="var(--poly-3)" />
        <polygon points="60,196 96,118 168,150 132,204" fill="var(--poly-2)" />

        <polygon points="560,0 660,0 590,96" fill="var(--poly-2)" />
        <polygon points="660,0 794,0 794,74 604,132" fill="var(--poly-3)" />
        <polygon points="590,96 660,0 604,132" fill="var(--poly-1)" />
        <polygon points="604,132 794,74 794,128 646,178" fill="var(--poly-2)" />
        <polygon points="700,0 794,0 794,52" fill="var(--poly-4)" />
        <polygon points="646,178 794,128 794,166 690,198" fill="var(--poly-1)" />
        <polygon points="470,0 560,0 512,74" fill="var(--poly-1)" />
        <polygon points="322,0 400,0 358,88 232,142" fill="var(--poly-1)" />

        {/*
          Lower-right diagonal sweep. The leading edge is measured from the scan:
          it runs from (15, 936) on the left to (794, 803) on the right — a shallow
          slope of about -0.17, not the steeper fall it first appears to have.
        */}
        <polygon
          points="794,803 794,861 15,994 15,936"
          fill="var(--poly-2)"
          opacity="0.9"
        />
        <polygon
          points="794,861 794,884 15,1017 15,994"
          fill="var(--poly-3)"
          opacity="0.5"
        />
        <polygon
          points="794,884 794,926 15,1059 15,1017"
          fill="var(--poly-1)"
        />
        {/* faint second diagonal trailing the main sweep */}
        <polygon
          points="794,926 794,968 300,1060 15,1060 15,1059"
          fill="var(--poly-2)"
          opacity="0.45"
        />
        <polygon
          points="794,968 794,1010 520,1060 300,1060"
          fill="var(--poly-1)"
          opacity="0.8"
        />
      </svg>
    </div>
  );
}
