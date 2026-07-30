/*
 * Slot for the verification QR.
 *
 * The markup is produced server-side by the `qrcode` package (page.tsx) and arrives here
 * as a finished SVG string, so this component never generates, measures or animates
 * anything — it only reserves the exact square the layout budgeted and lets the CSS in
 * `result-card.css` (`.qr-code-slot`) stretch the injected <svg> to fill it.
 *
 * The string is trusted by construction: it is `qrcode`'s own SVG serialiser output, built
 * on the server from a record field, never from request input. Do not pass anything else.
 */

type QrCodeProps = {
  /** Pre-rendered QR markup. Empty on the no-QR variant. */
  svg: string;
  /** Side of the square slot, in card px. */
  size: number;
  className?: string;
};

export function QrCode({ svg, size, className }: QrCodeProps) {
  if (!svg) {
    return null;
  }

  return (
    <div className={className} style={{ width: size, height: size }}>
      <div className="qr-code-slot" dangerouslySetInnerHTML={{ __html: svg }} />
    </div>
  );
}
