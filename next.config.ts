import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  const isProduction = process.env.NODE_ENV === "production";

  return {
    // Keep dev artifacts isolated in `.next-dev` because Next's `output: "export"`
    // build forces `config.distDir` to `.next` when a custom distDir is configured.
    distDir: isDev ? ".next-dev" : ".next-build",
    // Keep static export for production builds without breaking dev asset serving.
    ...(isProduction ? { output: "export" as const } : {}),
    // Serve static assets from public/
    trailingSlash: false,
    experimental: {
      // Next 15 dev overlay intermittently crashes on app routes through the
      // segment explorer manifest path in this project.
      devtoolSegmentExplorer: false,
    },
    images: {
      // Required for static export
      unoptimized: true,
    },
  };
}
