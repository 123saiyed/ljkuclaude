import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("has correct title", async ({ page }) => {
    await expect(page).toHaveTitle(/LJ University/);
  });

  test("hero section is visible", async ({ page }) => {
    await expect(page.locator("h1")).toBeVisible();
    const heroText = await page.locator("h1").textContent();
    expect(heroText).toBeTruthy();
  });

  test("navbar renders and has Apply Now button", async ({ page }) => {
    const navbar = page.locator("header");
    await expect(navbar).toBeVisible();
    const applyBtn = page.locator('a:has-text("Apply Now")').first();
    await expect(applyBtn).toBeVisible();
  });

  test("stats section renders", async ({ page }) => {
    await page.locator("text=Students Enrolled").scrollIntoViewIfNeeded();
    await expect(page.locator("text=Students Enrolled")).toBeVisible();
  });

  test("programs section is visible", async ({ page }) => {
    await page.locator("#programs").scrollIntoViewIfNeeded();
    await expect(page.locator("text=Find Your")).toBeVisible();
  });

  test("footer is visible with contact info", async ({ page }) => {
    await page.locator("footer").scrollIntoViewIfNeeded();
    await expect(page.locator("footer")).toBeVisible();
    await expect(page.locator("text=info@ljku.edu.in")).toBeVisible();
  });
});

test.describe("Navigation", () => {
  test("links to admissions page", async ({ page }) => {
    await page.goto("/");
    await page.click('a[href="/admissions"]');
    await expect(page).toHaveURL("/admissions");
  });

  test("links to programs page", async ({ page }) => {
    await page.goto("/");
    await page.goto("/programs");
    await expect(page).toHaveURL("/programs");
    await expect(page.locator("h1")).toContainText("Programs");
  });

  test("links to contact page", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.locator("h1")).toContainText("Touch");
  });
});

test.describe("Responsiveness", () => {
  test("mobile: menu button is visible on small screens", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    const menuBtn = page.locator('button[aria-label="Toggle menu"]');
    await expect(menuBtn).toBeVisible();
  });

  test("mobile: hero text is readable", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
  });

  test("tablet layout works", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
  });
});

test.describe("Admissions Page", () => {
  test("admission form renders", async ({ page }) => {
    await page.goto("/admissions");
    await expect(page.locator("form")).toBeVisible();
  });

  test("form submission shows confirmation", async ({ page }) => {
    await page.goto("/admissions");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    // Fill form
    const form = page.locator("form").last();
    await form.locator('input[type="text"]').first().fill("Test User");
    await form.locator('input[type="email"]').fill("test@example.com");
    await form.locator('input[type="tel"]').fill("+919876543210");
    await form.locator('input[type="text"]').last().fill("Ahmedabad");
    await form.locator("select").selectOption("MBA");
    await form.locator("button[type='submit']").click();

    await expect(page.locator("text=Thank You")).toBeVisible({ timeout: 5000 });
  });
});

test.describe("Performance", () => {
  test("page loads within acceptable time", async ({ page }) => {
    const start = Date.now();
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    const elapsed = Date.now() - start;
    expect(elapsed).toBeLessThan(10000); // 10s max for dev
  });
});

test.describe("Accessibility", () => {
  test("all images have alt text", async ({ page }) => {
    await page.goto("/");
    const images = page.locator("img");
    const count = await images.count();
    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute("alt");
      expect(alt).toBeTruthy();
    }
  });

  test("buttons have accessible labels", async ({ page }) => {
    await page.goto("/");
    const buttons = page.locator("button");
    const count = await buttons.count();
    for (let i = 0; i < count; i++) {
      const btn = buttons.nth(i);
      const text = await btn.textContent();
      const ariaLabel = await btn.getAttribute("aria-label");
      expect(text?.trim() || ariaLabel).toBeTruthy();
    }
  });
});
