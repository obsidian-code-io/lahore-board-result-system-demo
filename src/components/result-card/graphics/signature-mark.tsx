import { protectedAssetUrl } from "@/lib/media/protected-assets";

/**
 * The controller's signature, supplied as artwork rather than drawn in code. Placed
 * as-is: no filter, no tint, no recolouring.
 *
 * The source has generous transparent margin around the ink (content occupies roughly
 * x[17,479] y[56,518] of 494x547), so it is fitted with `contain` inside the box the
 * signature panel gives it rather than sized from its own aspect ratio — that keeps the
 * visible ink optically centred instead of floating high in its frame.
 *
 * Of everything on the card this is the asset most worth stealing, so it is painted as
 * a background rather than an `<img>`: no "Save image as…", no drag-out, and the file
 * itself is never addressable (see `lib/media/protected-assets.ts`).
 */
export function SignatureMark({
  width,
  height,
}: {
  width: number;
  height: number;
}) {
  return (
    <div
      aria-hidden="true"
      className="scale-125"
      style={{
        width,
        height,
        flexShrink: 0,
        backgroundImage: `url("${protectedAssetUrl("signature")}")`,
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
