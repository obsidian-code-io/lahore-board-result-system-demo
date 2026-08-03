function PortraitPlaceholder({ alt }: { alt: string }) {
  return (
    <svg
      role="img"
      width="100%"
      height="100%"
      viewBox="0 0 100 125"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block" }}
    >
      <title>{alt}</title>

      <defs>
        <linearGradient id="bise-photo-sky" x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0" stopColor="#5991DD" />
          <stop offset="0.55" stopColor="#4E89D6" />
          <stop offset="1" stopColor="#4680CB" />
        </linearGradient>

        <radialGradient id="bise-photo-glow" cx="0.5" cy="0.3" r="0.6">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="bise-photo-vignette" cx="0.5" cy="0.42" r="0.75">
          <stop offset="0.55" stopColor="#2F65AB" stopOpacity="0" />
          <stop offset="1" stopColor="#2F65AB" stopOpacity="0.3" />
        </radialGradient>

        <linearGradient id="bise-photo-skin" x1="0.3" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#C6B2A4" />
          <stop offset="0.6" stopColor="#B4A093" />
          <stop offset="1" stopColor="#9E8A7E" />
        </linearGradient>

        <linearGradient id="bise-photo-hair" x1="0.25" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#443A3B" />
          <stop offset="0.55" stopColor="#332B2C" />
          <stop offset="1" stopColor="#241E20" />
        </linearGradient>

        <linearGradient id="bise-photo-shirt" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#F3F6FB" />
          <stop offset="1" stopColor="#DDE4EE" />
        </linearGradient>

        <linearGradient id="bise-photo-tie" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#48608A" />
          <stop offset="0.55" stopColor="#3D547E" />
          <stop offset="1" stopColor="#2C3F62" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="100" height="125" fill="url(#bise-photo-sky)" />
      <rect x="0" y="0" width="100" height="125" fill="url(#bise-photo-glow)" />

      <path
        d="M41.8 63C41.8 75.6 41 83.6 38.4 90.2H61.6C59 83.6 58.2 75.6 58.2 63Z"
        fill="url(#bise-photo-skin)"
      />
      <path
        d="M41.8 63C41.8 68.4 41.7 72.8 41.4 76.4C45.2 79.6 54.8 79.6 58.6 76.4C58.3 72.8 58.2 68.4 58.2 63Z"
        fill="#8B7869"
        opacity="0.5"
      />

      <path
        d="M50 88.4C33.4 88.4 19.4 94.6 11.4 103.6C5.4 110.2 1.9 117.2 0.4 125H99.6C98.1 117.2 94.6 110.2 88.6 103.6C80.6 94.6 66.6 88.4 50 88.4Z"
        fill="url(#bise-photo-shirt)"
      />

      <path d="M42.2 87.2L50 104.4L57.8 87.2Z" fill="#C3CDDD" />
      <path
        d="M42.2 86.8L50 104.4L36.4 99.2L34.4 90.4Z"
        fill="#FBFCFE"
        stroke="#C9D3E1"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <path
        d="M57.8 86.8L50 104.4L63.6 99.2L65.6 90.4Z"
        fill="#F2F5FA"
        stroke="#C9D3E1"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />

      <path d="M46 101.2H54L55.2 109H44.8Z" fill="url(#bise-photo-tie)" />
      <path d="M45.1 108.4H54.9L57.2 125H42.8Z" fill="url(#bise-photo-tie)" />
      <path d="M46 101.2H50L50 109H44.8Z" fill="#FFFFFF" opacity="0.09" />

      <ellipse cx="30.8" cy="48" rx="2.9" ry="4.5" fill="#A99383" />
      <ellipse cx="69.2" cy="48" rx="2.9" ry="4.5" fill="#A99383" />
      <path
        d="M31 46.6C31 30 38.6 20.8 50 20.8C61.4 20.8 69 30 69 46.6C69 61.6 62 76.6 50 76.6C38 76.6 31 61.6 31 46.6Z"
        fill="url(#bise-photo-skin)"
      />

      <path
        d="M28.6 53.4C26.8 30 35.6 14.6 50 14.6C64.4 14.6 73.2 30 71.4 53.4C70.4 42.4 68 34 64.8 29.8C59.8 34.8 50.6 36.4 43 34.6C39 33.6 35.8 31.6 33.8 29C31.4 33.6 29.4 43 28.6 53.4Z"
        fill="url(#bise-photo-hair)"
      />
      <path
        d="M37.6 20.8C42.4 17.6 48.8 16.2 55 17.4C49.8 17.8 43.8 19.6 40 23.2C38.8 24.4 37.8 26 37.2 27.6C36.5 25.2 36.6 22.5 37.6 20.8Z"
        fill="#FFFFFF"
        opacity="0.13"
      />

      <rect
        x="0"
        y="0"
        width="100"
        height="125"
        fill="url(#bise-photo-vignette)"
      />
    </svg>
  );
}

/**
 * Unlike the rest of the card artwork this stays an `<img>`: it carries the candidate's
 * name as alt text, which a CSS background would throw away. The file is still served
 * only through the guarded `/media` route, never from `public/`.
 */
export function PhotoFrame({
  src,
  alt,
  width,
  height,
}: {
  src?: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <div
      style={{
        boxSizing: "border-box",
        width,
        height,
        flexShrink: 0,
        background: "#fff",
        border: "2px solid var(--rule-tile)",
        borderRadius: 8,
        overflow: "hidden",
      }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
          }}
        />
      ) : (
        <PortraitPlaceholder alt={alt} />
      )}
    </div>
  );
}
