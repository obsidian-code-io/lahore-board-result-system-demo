import type { ReactNode } from "react";

const strokeGlyph = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  style: { display: "block", flexShrink: 0 },
} as const;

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
