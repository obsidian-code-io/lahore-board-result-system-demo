import { HeaderPolygons } from "./graphics/header-polygons";

export function PolyBackground() {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 794,
        height: 1123,
        zIndex: 0,
      }}
    >
      <div style={{ position: "absolute", left: 0, top: 0 }}>
        <HeaderPolygons width={794} />
      </div>
    </div>
  );
}
