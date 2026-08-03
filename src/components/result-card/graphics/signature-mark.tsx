/**
 * The controller's signature, supplied as artwork rather than drawn in code. Placed
 * as-is: no filter, no tint, no recolouring.
 *
 * The source has generous transparent margin around the ink (content occupies roughly
 * x[17,479] y[56,518] of 494x547), so it is fitted with `contain` inside the box the
 * signature panel gives it rather than sized from its own aspect ratio — that keeps the
 * visible ink optically centred instead of floating high in its frame.
 */
export function SignatureMark({
  width,
  height,
}: {
  width: number;
  height: number;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- fixed-size print artwork, not a responsive image
    <img
      src="/signature.png"
      alt=""
      className="scale-125"
      aria-hidden="true"
      style={{
        display: "block",
        width,
        height,
        objectFit: "contain",
        flexShrink: 0,
      }}
    />
  );
}
