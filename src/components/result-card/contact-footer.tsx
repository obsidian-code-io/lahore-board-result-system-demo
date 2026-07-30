/*
 * The contact row that sits between the body of the sheet and the security bar. It is a
 * solid blue band with white text and white outline icons - not a white strip - and it runs
 * the full 794px width, so the two edge bands (zIndex 4) overprint its ends.
 *
 * The three items are absolutely positioned from the reference rather than flowed: the
 * globe sits just clear of the left band, and the phone group is centred a touch right of
 * the sheet's centreline in the original, which flowed layout could not reproduce.
 */

import type { ReactNode } from "react";

/*
 * Every glyph is drawn so its ink fills its own box edge to edge, letting the item's `left`
 * be the ink's left edge. Strokes are authored in user units and land on 1.6 device px at
 * the size each glyph is painted, which is the weight the reference icons carry.
 */
const strokeGlyph = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  style: { display: "block", flexShrink: 0 },
} as const;

/** Measured 19.2 x 19.0px in the reference; 24 user units painted at 18px, stroke 2.13 -> 1.6px. */
function GlobeGlyph() {
  return (
    <svg
      {...strokeGlyph}
      width={18}
      height={18}
      viewBox="0 0 24 24"
      strokeWidth={2.13}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10.94" />
      <ellipse cx="12" cy="12" rx="5.5" ry="10.94" />
      <path d="M12 1.06v21.88" />
      <path d="M1.06 12h21.88" />
      <path d="M2.79 6.1h18.42" />
      <path d="M2.79 17.9h18.42" />
    </svg>
  );
}

/*
 * A solid handset crescent, matching the filled shape in the reference (13 x 14.5px of ink).
 * The viewBox is cropped to the path's own ink box so the 13.5 x 15 painted size is all
 * glyph and no padding.
 */
function PhoneGlyph() {
  return (
    <svg
      width={13.5}
      height={15}
      viewBox="3 3 18 18"
      fill="currentColor"
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0 }}
    >
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

/*
 * An open envelope: a landscape rectangle with a heavy V flap, 21.5 x 15.6px of ink. Both
 * axes scale by ~0.488, so the 3.27-unit stroke is an even 1.6px on the rectangle and the V.
 */
function MailGlyph() {
  return (
    <svg
      {...strokeGlyph}
      width={21.5}
      height={15.6}
      viewBox="0 0 44 32"
      strokeWidth={3.27}
      aria-hidden="true"
    >
      <rect x="1.64" y="1.64" width="40.72" height="28.72" />
      <path d="M4.6 4.6 22 17.6 39.4 4.6" />
    </svg>
  );
}

/**
 * `www.biselahore.com` is printed with the board's own name in a heavier weight. The split
 * is done on the "bise" segment so the emphasis follows the data, not a hard-coded string;
 * a website without that segment simply renders plain.
 */
function WebsiteLabel({ value }: { value: string }) {
  const marker = "bise";
  const at = value.indexOf(marker);

  if (at === -1) {
    return <>{value}</>;
  }

  return (
    <>
      {value.slice(0, at)}
      <span style={{ fontWeight: 800 }}>{marker}</span>
      {value.slice(at + marker.length)}
    </>
  );
}

/** One icon + label pair. `left` is the icon's left edge on the band. */
function ContactItem({
  left,
  gap,
  glyph,
  children,
}: {
  left: number;
  gap: number;
  glyph: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: 0,
        bottom: 0,
        display: "flex",
        alignItems: "center",
        gap,
      }}
    >
      {glyph}
      <span>{children}</span>
    </div>
  );
}

export function ContactFooter({
  contact,
}: {
  contact: { website: string; phone: string; email: string };
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 1060.9,
        width: 794,
        height: 31.4,
        zIndex: 3,
        background: "var(--contact-bg)",
        color: "#ffffff",
        fontSize: 15,
        fontWeight: 400,
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}
    >
      <ContactItem left={26.4} gap={6.8} glyph={<GlobeGlyph />}>
        <WebsiteLabel value={contact.website} />
      </ContactItem>

      <ContactItem left={339} gap={5.7} glyph={<PhoneGlyph />}>
        {contact.phone}
      </ContactItem>

      <ContactItem left={592.5} gap={6.3} glyph={<MailGlyph />}>
        {contact.email}
      </ContactItem>
    </div>
  );
}
