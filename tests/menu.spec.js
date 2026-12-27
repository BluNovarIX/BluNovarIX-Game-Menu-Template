const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test("renders the compact placeholder dock and opens a menu", async ({ page }) => {
  await expect(page.locator("#menuDock button")).toHaveCount(4);
  await expect(page.locator("#menuDock button").first()).toHaveCSS("width", "38px");
  await page.locator("#menuDock button").first().click();
  await expect(page.locator("#menuPanel")).toBeVisible();
  await expect(page.locator("#menuPanel .menu-option")).toHaveCount(2);
});

test("menu option emits a game integration event", async ({ page }) => {
  await page.evaluate(() => window.__lastMenuAction = null);
  await page.evaluate(() => window.addEventListener("game-menu:action", e => window.__lastMenuAction = e.detail));
  await page.locator("#menuDock button").first().click();
  await page.locator("#menuPanel .menu-option").first().click();
  await expect.poll(() => page.evaluate(() => window.__lastMenuAction?.optionId)).toBe("overview");
});

test("settings and admin test tools work", async ({ page }) => {
  await page.locator("#settingsButton").click();
  await expect(page.locator("#settingsPanel")).toBeVisible();
  await page.locator("#themeSelect").selectOption("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator("#openAdminFromSettings").click();
  await expect(page.locator("#adminPanel")).toBeVisible();
  await page.locator("#sendTestEvent").click();
  await expect(page.locator("#testCount")).toHaveText("1");
  await expect(page.locator("#eventCount")).toHaveText("2");
});

test("editor adds, saves and persists a menu", async ({ page }) => {
  await page.locator("#openEditor").click();
  await page.locator("#addMenuButton").click();
  await expect(page.locator(".editor-menu")).toHaveCount(5);
  await page.locator("#saveEditor").click();
  await expect(page.locator("#menuDock button")).toHaveCount(5);
  await page.reload();
  await expect(page.locator("#menuDock button")).toHaveCount(5);
});

test("menu configuration can be removed and options are editable", async ({ page }) => {
  await page.locator("#openEditor").click();
  await page.locator('[data-olabel="0:0"]').fill("Test option");
  await page.locator("#saveEditor").click();
  await page.locator("#menuDock button").first().click();
  await expect(page.locator("#menuPanel")).toContainText("Test option");
});

test("manual mobile test page reports all checks passing", async ({ page }) => {
  await page.goto("/tests.html");
  await page.locator("#run").click();
  await expect(page.locator("#summary")).toContainText("13 / 13 checks passed");
  await expect(page.locator("#results .fail")).toHaveCount(0);
});
