import type { NextConfig } from "next";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

// Load .env from monorepo root so API keys are available to API routes
try {
  const envPath = resolve(__dirname, "../../.env");
  const envContent = readFileSync(envPath, "utf-8");
  for (const line of envContent.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex);
    const value = trimmed.slice(eqIndex + 1);
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
} catch {
  // .env file not found — API keys must be set via environment
}

const nextConfig: NextConfig = {
  transpilePackages: ["@my-video/core"],
  serverExternalPackages: [
    "@my-video/templates",
    "remotion",
    "@remotion/bundler",
    "@remotion/renderer",
    "@remotion/cli",
    "@remotion/media-parser",
    "@remotion/media-utils",
    "@remotion/studio",
    "@remotion/streaming",
    "@remotion/zod-types",
  ],
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals = config.externals || [];
      // Force all remotion and rspack packages to be external on the server
      // to prevent webpack from trying to bundle native .node modules
      const remotionExternal = (
        /^(@remotion\/|remotion|@rspack\/|@my-video\/templates)/
      );
      if (Array.isArray(config.externals)) {
        config.externals.push(({ request }: { request?: string }, callback: (err?: null, result?: string) => void) => {
          if (request && remotionExternal.test(request)) {
            return callback(null, `commonjs ${request}`);
          }
          callback();
        });
      }
    }
    return config;
  },
};

export default nextConfig;
