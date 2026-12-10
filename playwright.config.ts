import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: "http://127.0.0.1:3101",
    browserName: "chromium",
    launchOptions: process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox"]} : undefined,
  },
  webServer: {command:"npm run start -- --hostname 127.0.0.1 --port 3101",url:"http://127.0.0.1:3101",reuseExistingServer:!process.env.CI},
});
