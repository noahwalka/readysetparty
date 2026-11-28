import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3278";
const provider = "http://127.0.0.1:3279";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.integration.ts",
  workers: 1,
  // Authorized sessions can display real protected cards. Keep browser artifacts ephemeral.
  outputDir: "test-results/auth",
  preserveOutput: "never",
  timeout: 30000,
  use: {
    baseURL,
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH || undefined,
      args: ["--no-sandbox"],
    },
  },
  webServer: [
    {
      command: "node_modules/.bin/tsx tests/fixtures/supabase.ts",
      url: provider + "/ready",
      reuseExistingServer: false,
    },
    {
      command: "npm run start -- -H 127.0.0.1 -p 3278",
      url: baseURL,
      reuseExistingServer: false,
      env: {
        SUPABASE_URL: provider,
        SUPABASE_PUBLISHABLE_KEY: "sb_publishable_loopback_test_only",
        SITE_URL: baseURL,
        SUPABASE_GOOGLE_ENABLED: "true",
      },
    },
  ],
});
