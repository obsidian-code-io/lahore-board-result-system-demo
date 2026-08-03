import { protectedAssetUrl } from "@/lib/media/protected-assets";

/**
 * The board crest. Painted as a background rather than an `<img>` so it offers no
 * "Save image as…" and cannot be dragged out; the file behind it is not statically
 * served (see `lib/media/protected-assets.ts`).
 */
export function BiseLogo({
  width,
  height,
}: {
  width: number;
  height: number;
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        width,
        height,
        flexShrink: 0,
        backgroundImage: `url("${protectedAssetUrl("crest")}")`,
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
