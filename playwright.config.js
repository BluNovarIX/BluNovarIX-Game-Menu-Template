const { defineConfig } = require("@playwright/test");
module.exports = defineConfig({
  testDir: "./tests",
  timeout: 30000,
  use: { baseURL: "http://127.0.0.1:4173", browserName: "chromium", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  webServer: { command: "python3 -m http.server 4173", port: 4173, reuseExistingServer: !process.env.CI, timeout: 10000 },
  reporter: "list"
});