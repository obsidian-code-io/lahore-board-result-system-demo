import path from "node:path";
import { fileURLToPath } from "node:url";

import type { NextConfig } from "next";

// This config is ESM, so __dirname is not available.
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    // Next resolves the workspace root by walking up for a lockfile, and finds a stray
    // bun.lock in the user's home directory — which makes it treat C:\Users\ZAIN as the
    // root. Pin it here so resolution and file watching stay scoped to this project.
    root: projectRoot,
  },
};

export default nextConfig;
