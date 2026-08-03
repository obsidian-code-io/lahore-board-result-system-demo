import { protectedAssetUrl } from "@/lib/media/protected-assets";

/**
 * The guilloche rosette, supplied as artwork rather than drawn in code.
 *
 * The asset is 242x237 (not square) with its own alpha — max 156, so it already reads
 * as a soft watermark and needs no extra fading. It is placed as-is: no filter, no
 * tint, no recolouring.
 *
 * Painted as a background rather than an `<img>`: it is purely decorative, so it loses
 * nothing, and a background has no "Save image as…" entry and cannot be dragged out.
 */

/** Natural size of assets/rosette.png. */
const NATURAL_WIDTH = 242;
const NATURAL_HEIGHT = 237;

export function Rosette({
  width,
  className,
}: {
  /** Rendered width; height follows the artwork's own aspect ratio. */
  width: number;
  className?: string;
}) {
  const height = Math.round((width * NATURAL_HEIGHT) / NATURAL_WIDTH);

  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        width,
        height,
        backgroundImage: `url("${protectedAssetUrl("rosette")}")`,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
