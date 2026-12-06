import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
const credentials = JSON.parse(
  readFileSync(
    process.env.E2E_CREDENTIALS_PATH || "/tmp/portfolio-e2e-credentials.json",
    "utf8",
  ),
) as { email: string; password: string };
test.setTimeout(60000);
test.use({ actionTimeout: 10000 });
test("real login, PostgreSQL content edits, public refresh, inbox and logout", async ({
  page,
}) => {
  await page.goto("/admin/login");
  await page.getByLabel("Email", { exact: true }).fill(credentials.email);
  await page.getByLabel("Password", { exact: true }).fill(credentials.password);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.locator("h1")).toHaveText("dashboard");
  const me = await (await page.request.get("/api/v1/auth/me")).json();
  const headers = {
    Origin: "http://127.0.0.1:4173",
    "X-CSRF-Token": me.csrfToken,
  };
  const resources = [
    ["project", "projects", "/en/projects"],
    ["education", "education", "/en/education"],
    ["skill", "skills", "/en/skills"],
    ["achievement", "achievements", "/en/university-life"],
    ["activity", "activities", "/en/university-life"],
  ];
  for (const [kind, screen, publicPath] of resources) {
    const slug = "e2e-" + kind + "-" + Date.now();
    const tr = Object.fromEntries(
      ["en", "kk", "ru", "nl"].map((l) => [
        l,
        {
          title: "Synthetic " + kind,
          summary: "Test summary",
          body: "Synthetic initial " + kind,
          contribution: "Testing",
        },
      ]),
    );
    const created = await page.request.post("/api/v1/admin/content", {
      headers,
      data: {
        kind,
        slug,
        status: "published",
        sort_order: 999,
        skill_evidence: kind === "skill" ? "verified_practice" : null,
        translations: tr,
      },
    });
    expect(created.status()).toBe(201);
    const row = await created.json();
    try {
      await page.goto("/admin/" + screen);
      const tableRow = page
        .getByRole("row")
        .filter({ hasText: "Synthetic " + kind });
      await tableRow.getByRole("button", { name: "Edit", exact: true }).click();
      await page
        .getByLabel("body", { exact: true })
        .fill("Synthetic updated " + kind);
      await page
        .getByRole("button", { name: "Save content", exact: true })
        .click();
      await expect(page.getByRole("status")).toHaveText("Content saved.");
      if (kind === "project") {
        await page
          .getByRole("row")
          .filter({ hasText: "Synthetic project" })
          .getByRole("button", { name: "Edit", exact: true })
          .click();
        await page
          .getByLabel("Editing language", { exact: true })
          .selectOption("nl");
        await page
          .getByLabel("body", { exact: true })
          .fill("Bijgewerkte synthetische inhoud");
        await page
          .getByRole("button", { name: "Save content", exact: true })
          .click();
        await expect(page.getByRole("status")).toHaveText("Content saved.");
        await page.goto("/nl/projects/" + slug);
        await expect(page.locator("main")).toContainText(
          "Bijgewerkte synthetische inhoud",
        );
      }
      const stored = await (
        await page.request.get("/api/v1/admin/content/" + row.id)
      ).json();
      expect(stored.translations.en.body).toBe("Synthetic updated " + kind);
      await page.goto(publicPath);
      if (kind === "project")
        await page
          .getByRole("heading", { name: "Synthetic project" })
          .getByRole("link")
          .click();
      await expect(page.locator("main")).toContainText(
        "Synthetic updated " + kind,
      );
    } finally {
      expect(
        (
          await page.request.delete("/api/v1/admin/content/" + row.id, {
            headers,
            timeout: 5000,
          })
        ).status(),
      ).toBe(204);
    }
  }
  await page.goto("/admin/profile");
  const record = (
    await (await page.request.get("/api/v1/admin/content")).json()
  ).find((r: { slug: string }) => r.slug === "home-01");
  try {
    await page
      .getByRole("row")
      .filter({ hasText: record.translations.en.title })
      .getByRole("button", { name: "Edit", exact: true })
      .click();
    await page
      .getByLabel("Display name (public text)", { exact: true })
      .fill("Synthetic Profile Update");
    await page
      .getByRole("button", { name: "Save content", exact: true })
      .click();
    await expect(page.getByRole("status")).toHaveText("Content saved.");
    await page.goto("/en");
    await expect(page.locator("h1")).toContainText("Synthetic Profile Update");
  } finally {
    await page.request.put("/api/v1/admin/content/" + record.id, {
      headers,
      data: record,
    });
  }
  await page.goto("/en/contact");
  for (const [key, value] of Object.entries({
    name: "Browser Test",
    email: "browser@example.invalid",
    subject: "E2E inbox verification",
    message: "An isolated end-to-end contact message.",
  }))
    await page.locator("[name=" + key + "]").fill(value);
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText(
    "Your message was accepted.",
  );
  await page.goto("/admin/messages");
  await expect(
    page.getByRole("heading", { name: "E2E inbox verification" }),
  ).toBeVisible();
  const message = page
    .locator(".admin-message")
    .filter({ hasText: "E2E inbox verification" });
  await message.getByRole("button", { name: "Mark read", exact: true }).click();
  await expect(
    message.getByRole("button", { name: "Mark unread" }),
  ).toBeVisible();
  await page.screenshot({
    path: "test-results/screenshots/phase-05-admin-messages.png",
    fullPage: true,
  });
  page.once("dialog", (dialog) => dialog.accept());
  await message.getByRole("button", { name: "Delete message" }).click();
  await expect(
    page.getByRole("heading", { name: "E2E inbox verification" }),
  ).not.toBeVisible();
  const asset = (await (await page.request.get('/api/v1/admin/media')).json()).find((m: {source:string}) => m.source.endsWith('university-recognition.webp'));
  try {
    await page.goto('/admin/settings');
    await page.getByLabel('Edit existing image', {exact:true}).selectOption(String(asset.id));
    const updated = {...asset, translations:{...asset.translations,en:{...asset.translations.en,caption:'Synthetic CMS photo caption',alt_text:'Synthetic CMS photo alternative'}}};
    await page.getByLabel('Image metadata JSON', {exact:true}).fill(JSON.stringify(updated));
    await page.getByRole('button',{name:'Save image reference',exact:true}).click();
    await expect(page.getByRole('status')).toHaveText('Media saved.');
    await page.goto('/en/university-life');
    await expect(page.getByRole('img',{name:'Synthetic CMS photo alternative',exact:true})).toBeVisible();
    const savedAsset = (await (await page.request.get('/api/v1/admin/media')).json()).find((m:{id:number})=>m.id===asset.id);
    expect(savedAsset.translations.en.caption).toBe('Synthetic CMS photo caption');
  } finally {
    expect((await page.request.put('/api/v1/admin/media/'+asset.id,{headers,data:asset})).status()).toBe(200);
  }
  await page.goto("/admin");
  await expect(page.locator(".admin-stats > div")).toHaveCount(4);
  await page.screenshot({
    path: "test-results/screenshots/phase-05-dashboard.png",
    fullPage: true,
  });
  await page.getByRole("button", { name: "Log out", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Administrator sign in" }),
  ).toBeVisible();
  expect((await page.request.get("/api/v1/admin/content")).status()).toBe(401);
});
