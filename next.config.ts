import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  experimental: { cpus: 3 },
  outputFileTracingExcludes: {
    "/*": [".party-secrets/**/*", "private-decks/**/*"],
  },
  poweredByHeader: false,
};
export default config;
