import { expect, test } from "@playwright/test";

test.describe("public homepage", () => {
  test("renders the product engineering story and submits a mocked enquiry on the contact page", async ({
    page,
  }) => {
    const cmsHomeRequests: string[] = [];
    page.on("request", (request) => {
      if (request.url().includes("/api/v1/public/cms/home"))
        cmsHomeRequests.push(request.url());
    });
    await page.route("**/api/v1/public/cms/home", async (route) => {
      await route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({ message: "CMS unavailable" }),
      });
    });
    await page.route("**/api/leads", async (route) => {
      if (route.request().method() !== "POST") return route.continue();
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, reference: "playwright-test" }),
      });
    });

    await page.goto("/");
    expect(cmsHomeRequests).toHaveLength(0);
    await expect(
      page.getByRole("heading", {
        name: "Custom software development in Hyderabad",
        level: 1,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Voya Vendor Platform", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "RainWood Direct Booking Engine case study", exact: true }),
    ).toBeVisible();
    await expect(page.locator("video").first()).toBeVisible();
    await page
      .getByRole("button", { name: "Watch Voya Vendor Platform demo" })
      .first()
      .click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.locator("#engineering")).toBeVisible();
    await expect(page.locator("#pricing")).toBeVisible();
    await expect(page.locator("#contact")).toBeAttached();

    const fitsViewport = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth + 1,
    );
    expect(fitsViewport).toBe(true);

    await page.getByRole("link", { name: /Start a project/ }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole("heading", { name: "Contact DHI Software Systems", level: 1 })).toBeVisible();
    await page.getByLabel("Name", { exact: true }).fill("Playwright Tester");
    await page
      .getByLabel("Email", { exact: true })
      .fill("playwright@example.com");
    await page
      .getByLabel("Project enquiry", { exact: true })
      .fill("We need a CMS-connected SaaS website.");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByText(/your enquiry was saved/i)).toBeVisible();

    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: "Custom software development in Hyderabad",
        level: 1,
      }),
    ).toBeVisible();
    expect(cmsHomeRequests).toHaveLength(0);
  });

  test("exposes the service pages and standalone workflow case studies", async ({ page }) => {
    await page.goto("/");
    const services = page.getByRole("navigation", { name: "Software development services" });
    await expect(services.getByRole("link")).toHaveCount(5);
    await services.getByRole("link", { name: "Enterprise workflow software development" }).click();
    const servicePath = "/services/enterprise-workflows";
    await expect(page).toHaveURL(new RegExp(servicePath + "$"));
    await expect(page.getByRole("heading", { name: "Which approval workflow should we digitise first?" })).toBeVisible();

    await page.locator(".ed-sub-hero").getByRole("link", { name: "Discuss your project" }).click();
    await expect(page).toHaveURL(new RegExp(servicePath + "#contact$"));
    await expect(page.locator("#contact").getByRole("button", { name: "Send enquiry" })).toBeVisible();

    for (const [name, slug] of [
      ["Travel OS", "travel-os"],
      ["Yes We Care Admin Panel", "yes-we-care-admin"],
    ]) {
      const casePath = "/case-studies/" + slug;
      await page.getByRole("link", { name, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(casePath + "$"));
      await expect(page.getByRole("heading", { name, level: 1 })).toBeVisible();
      // Check the metadata on the same direct document load that a crawler receives.
      await page.reload();
      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveCount(1);
      await expect(canonical).toHaveAttribute("href", new RegExp(casePath + "$"));
      await page.getByRole("link", { name: "Enterprise applications & workflows" }).click();
      await expect(page).toHaveURL(new RegExp(servicePath + "$"));
    }
  });

  test("renders key content and navigation affordances on mobile", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(
      page.getByRole("button", { name: "Open menu" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "Custom software development in Hyderabad",
        level: 1,
      }),
    ).toBeVisible();
    await expect(page.locator("#capabilities")).toBeVisible();
    await expect(page.locator("#contact")).toBeAttached();
    const fitsViewport = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth + 1,
    );
    expect(fitsViewport).toBe(true);
  });
});
