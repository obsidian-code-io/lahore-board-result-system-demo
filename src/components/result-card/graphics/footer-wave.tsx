import { protectedAssetUrl } from "@/lib/media/protected-assets";

/**
 * The blue wave in the sheet's bottom-left corner, supplied as artwork rather than
 * drawn in code. Placed as-is: no filter, no tint, no recolouring.
 *
 * Painted as a background rather than an `<img>` — see the note in `rosette.tsx`.
 */

/** Natural size of assets/footer.png. */
const NATURAL_WIDTH = 512;
const NATURAL_HEIGHT = 297;

export function FooterWave({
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
        backgroundImage: `url("${protectedAssetUrl("footer-wave")}")`,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
