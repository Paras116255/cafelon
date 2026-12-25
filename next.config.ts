import type { NextConfig } from "next";
import widths from "./src/lib/imageWidths.json";

const nextConfig: NextConfig = {
  // Plain files in `out`, ready for any static host.
  output: "export",
  images: {
    // Sizes are made ahead of time by scripts/images.mjs, from the same widths.
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    ...widths,
  },
};

export default nextConfig;
