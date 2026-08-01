const INK = "#1b3f7a";

const CROSSBAR =
  "M3.4 22.8C4.2 20.2 7.6 18.6 13.4 17.6C32 14.2 54 10.6 74 8.2C86 6.8 96 5.4 102.4 3.4C104.6 2.7 106 3.4 105.6 5";

const ASCENDER =
  "M31 41.6C30 33 31 22 33.4 13.2C34.2 10.2 35.4 6.6 37.6 5.4C39.4 4.4 40.6 6 39.8 8.6C38.6 12.6 36.4 16.4 35.6 22C34.6 29 34.8 35.4 35.4 41.4";

const FLOURISH =
  "M44 35.4C45.6 25 49.8 15.6 55 15.4C59 15.2 61.6 22.6 64.2 33.4C66.4 24.4 71 15 75.8 14.8C79.8 14.6 82.6 21.6 85.4 30.6C90.4 23 99.4 12.4 107 6.8C113.4 2.2 121.4 3.4 122.6 9.2C123.8 15.2 116 20.6 107.2 23.6C97 27 84.4 33.6 73.4 42.4";

function SignaturePlaceholder() {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 128 46"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke={INK}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block" }}
    >
      <path d={CROSSBAR} strokeWidth="1.9" />
      <path d={ASCENDER} strokeWidth="2.9" />
      <path d={FLOURISH} strokeWidth="3.2" />
    </svg>
  );
}

export function SignatureMark({
  src,
  width,
  height,
  className,
}: {
  src?: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        boxSizing: "border-box",
        width,
        height,
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      ) : (
        <SignaturePlaceholder />
      )}
    </div>
  );
}
