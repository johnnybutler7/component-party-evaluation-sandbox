import { expect, test, type Page } from "@playwright/test";

function firstMultiFileEditor(page: Page) {
  const tabs = page.getByRole("button", { name: "name.html" }).first().locator("..");
  return { editor: tabs.locator(".."), tabs };
}

test("shows Copied after copying the selected file", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: (value: string) => ((window as any).copiedSnippet = value) },
    });
  });
  await page.goto("/?f=aurelia2");
  await expect(page.locator('[data-testid^="code-editor-"]').first()).toBeVisible();

  const { editor, tabs } = firstMultiFileEditor(page);
  await tabs.getByRole("button").nth(1).click();
  const selectedSource = await editor.locator("pre").innerText();

  await editor.locator(".group").hover();
  await editor.locator('button[aria-label="Copy to clipboard"]').click();

  await expect(editor.getByTestId("copy-feedback")).toHaveText("Copied");
  await expect.poll(() => page.evaluate(() => (window as any).copiedSnippet)).toBe(selectedSource);
  await expect(editor.getByTestId("copy-feedback")).toHaveText("", { timeout: 3_000 });
});

test("reports failure when clipboard copy and its fallback fail", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: () => Promise.reject(new Error("Clipboard unavailable")) },
    });
    document.execCommand = () => false;
  });
  await page.goto("/?f=aurelia2");
  await expect(page.locator('[data-testid^="code-editor-"]').first()).toBeVisible();

  const { editor } = firstMultiFileEditor(page);
  await editor.locator(".group").hover();
  await editor.locator('button[aria-label="Copy to clipboard"]').click();

  await expect(editor.getByTestId("copy-feedback")).toHaveText("Copy failed");
});

test("clears copy feedback when switching files", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: () => Promise.resolve() },
    });
  });
  await page.goto("/?f=aurelia2");
  await expect(page.locator('[data-testid^="code-editor-"]').first()).toBeVisible();

  const { editor, tabs } = firstMultiFileEditor(page);
  await editor.locator(".group").hover();
  await editor.locator('button[aria-label="Copy to clipboard"]').click();
  await expect(editor.getByTestId("copy-feedback")).toHaveText("Copied");

  await tabs.getByRole("button").nth(1).click();

  await expect(editor.getByTestId("copy-feedback")).toHaveText("");
});
