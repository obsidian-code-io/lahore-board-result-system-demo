/**
 * The low-poly triangle band behind the card header, supplied as artwork rather than
 * drawn in code. Placed as-is: no filter, no tint, no recolouring.
 *
 * The source PNG had ~51px of transparent padding on the left and ~56px trailing below
 * the shapes, so the triangles sat inset from the left edge while already touching the
 * right — rendering it at full card width left a visible gap on one side only. The file
 * has been trimmed to its true content bounding box (1075x243 -> 1024x187) so a single
 * uniform width scale now reaches both edges evenly; the artwork itself is unchanged.
 */
const NATURAL_WIDTH = 1024;
const NATURAL_HEIGHT = 187;

export function HeaderPolygons({
  width,
  className,
}: {
  /** Rendered width; height follows the artwork's own aspect ratio. */
  width: number;
  className?: string;
}) {
  const height = Math.round((width * NATURAL_HEIGHT) / NATURAL_WIDTH);

  return (
    // eslint-disable-next-line @next/next/no-img-element -- fixed-size print artwork, not a responsive image
    <img
      src="/header.png"
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      className={className}
      style={{ display: "block", width, height }}
    />
  );
}
