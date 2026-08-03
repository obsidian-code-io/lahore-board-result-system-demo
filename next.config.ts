import path from "node:path";
import { fileURLToPath } from "node:url";

import type { NextConfig } from "next";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "standalone",
  reactCompiler: true,
  turbopack: {
    root: projectRoot,
  },
  // The card's security artwork lives in `assets/`, not `public/`, so that it is never
  // statically served. Nothing `import`s those files, so the tracer cannot see them —
  // they have to be named explicitly or the standalone build ships without them.
  outputFileTracingIncludes: {
    "/": ["./assets/**/*"],
    "/**": ["./assets/**/*"],
  },
};

export default nextConfig;
