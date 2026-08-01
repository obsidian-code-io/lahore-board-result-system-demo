export function BiseLogo({
  src,
  width,
  height,
}: {
  src: string;
  width: number;
  height: number;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      style={{ display: "block", width, height, objectFit: "contain" }}
    />
  );
}
