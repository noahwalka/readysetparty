import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3278";
const provider = "http://127.0.0.1:3279";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/sidebar-account.integration.ts",
  workers: 1,
  outputDir: "test-results/sidebar-account",
  preserveOutput: "never",
  use: {
    baseURL,
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH || undefined,
      args: ["--no-sandbox"],
    },
  },
  webServer: [
    {
      command: "node_modules/.bin/tsx tests/fixtures/sidebar-supabase.ts",
      url: provider + "/ready",
      reuseExistingServer: false,
    },
    {
      command: "npm run start -- -H 127.0.0.1 -p 3278",
      cwd: process.env.SIDEBAR_ACCOUNT_APP_DIR || ".",
      url: baseURL,
      reuseExistingServer: false,
      env: {
        SITE_URL: baseURL,
        SUPABASE_URL: provider,
        SUPABASE_PUBLISHABLE_KEY: "sb_publishable_loopback_test_only",
        SUPABASE_GOOGLE_ENABLED: "false",
      },
    },
  ],
});
