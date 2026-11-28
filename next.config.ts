import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  experimental: { cpus: 3 },
  poweredByHeader: false,
};
export default config;
