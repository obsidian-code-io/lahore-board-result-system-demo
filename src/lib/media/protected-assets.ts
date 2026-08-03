import "server-only";

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * The board's crest, the controller's signature and the guilloche security artwork are
 * the pieces a forger would need to assemble a convincing fake result card. They
 * therefore live in `assets/` rather than `public/`: nothing under `assets/` is served
 * statically, so there is no `/signature.png` to guess, curl, hotlink or bulk-download.
 *
 * They reach the browser only through `/media/[key]`, which serves them exclusively to
 * same-origin image requests coming from a page of this app.
 *
 * This cannot stop someone who is looking at a rendered card from extracting the pixels
 * out of the DOM or taking a screenshot — nothing can, since the browser must be given
 * the artwork in order to draw it. What it removes is the cheap, scriptable route to a
 * pristine original: the full-resolution transparent PNGs are never addressable.
 */
export type ProtectedAssetId =
  | "crest"
  | "signature"
  | "header-band"
  | "footer-wave"
  | "rosette"
  | "candidate-photo";

type AssetSource = {
  file: string;
  contentType: string;
};

const SOURCES: Record<ProtectedAssetId, AssetSource> = {
  crest: { file: "logo.png", contentType: "image/png" },
  signature: { file: "signature.png", contentType: "image/png" },
  "header-band": { file: "header.png", contentType: "image/png" },
  "footer-wave": { file: "footer.png", contentType: "image/png" },
  rosette: { file: "rosette.png", contentType: "image/png" },
  "candidate-photo": {
    file: "candidate-photo.jpeg",
    contentType: "image/jpeg",
  },
};

export type ProtectedAsset = {
  key: string;
  bytes: Buffer;
  contentType: string;
};

/** Truncated content hash: unguessable without the page, and a natural cache buster. */
const KEY_LENGTH = 16;

let table: {
  byId: Map<ProtectedAssetId, ProtectedAsset>;
  byKey: Map<string, ProtectedAsset>;
} | null = null;

function load() {
  if (table) return table;

  const directory = path.join(process.cwd(), "assets");
  const byId = new Map<ProtectedAssetId, ProtectedAsset>();
  const byKey = new Map<string, ProtectedAsset>();

  for (const [id, source] of Object.entries(SOURCES) as [
    ProtectedAssetId,
    AssetSource,
  ][]) {
    const bytes = readFileSync(path.join(directory, source.file));
    const key = createHash("sha256")
      .update(bytes)
      .digest("hex")
      .slice(0, KEY_LENGTH);

    const asset: ProtectedAsset = { key, bytes, contentType: source.contentType };
    byId.set(id, asset);
    byKey.set(key, asset);
  }

  table = { byId, byKey };
  return table;
}

/** The URL to render for an asset. Server components only — it reads from disk. */
export function protectedAssetUrl(id: ProtectedAssetId): string {
  const asset = load().byId.get(id);
  if (!asset) throw new Error(`Unknown protected asset: ${id}`);
  return `/media/${asset.key}`;
}

export function findProtectedAsset(key: string): ProtectedAsset | null {
  return load().byKey.get(key) ?? null;
}
