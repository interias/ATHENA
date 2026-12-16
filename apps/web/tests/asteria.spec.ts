import { expect, test } from "@playwright/test";

test("opens Asteria and the available harbor lessons on a narrow screen", async ({ page }) => {
  await page.route("**/api/game", (route) =>
    route.request().method() === "GET" ? route.continue() : route.fulfill({ json: { revision: 1 } }),
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".player")).toBeVisible();
  await page.getByRole("button", { name: "Atlas", exact: true }).click();
  await expect(page.getByRole("button", { name: /Myra/ })).toBeVisible();
  await expect(page.locator(".ready")).toHaveCount(31);
  await expect(page.getByRole("link", { name: /Bibliothek/ })).toHaveAttribute("href", "/lesen");
  await page.locator(".exit").click();
  await page.getByRole("button", { name: "Quellen", exact: true }).click();
  await expect(page.getByRole("link", { name: /Alle Lektionen/ })).toBeVisible();
  await expect(page.locator("body")).not.toContainText("nicht öffnen");
});

test("persists the harbor journey and pays each reward once", async ({ page, request }) => {
  test.skip(process.env.ATHENA_EMPTY_GAME_TEST !== "1", "Requires a dedicated empty test database.");
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url() + " " + r.status());
  });
  const save = async () => await (await request.get("/api/game")).json();
  const button = (name: string) => page.getByRole("button", { name, exact: true });
  const choice = (i: number) => page.locator('[name="choice"]').nth(i).check();
  const back = () => page.locator(".exit").click();
  const atlas = () => button("Atlas").click();
  const assess = async () => {
    await page
      .locator('textarea[aria-label="Deine Antwort"]')
      .fill("Fiktiver Testfall mit einer eigenen Einordnung.");
    await button("Mit Musterlösung vergleichen").click();
    await expect(button("Gut")).toBeVisible();
    for (const box of await page.locator('.response input[type="checkbox"]').all()) await box.check();
    await button("Gut").click();
    await expect(page.locator(".response")).toContainText("Selbsteinschätzung gespeichert");
  };
  await page.goto("/");
  await expect(page.locator(".xp-badge")).toHaveText("0 XP");
  await page.locator(".voice").click();
  await choice(0);
  await button("Reaktionen aufdecken").click();
  await page.locator("#note").fill("Meine Notiz <Test>");
  await button("Notiz eintragen").click();
  await button("Als gelesen markieren").click();
  await expect(page.locator("[data-mark]")).toContainText("Gelesen ✓");
  await button("Einordnung").click();
  await choice(1);
  await button("Antwort prüfen").click();
  await expect(page.locator(".response")).toBeVisible();
  await button("Kraftfall").click();
  await assess();
  await button("Nächste Lektion →").click();
  await page.locator('[name="voyage"]').nth(1).check();
  await button("Antwort prüfen").click();
  await expect(page.locator(".response")).toBeVisible();
  await button("Nächste Lektion →").click();
  await assess();
  await page.locator("#note").fill("Meine zweite Notiz");
  await button("Notiz eintragen").click();
  await button("Zur Palästra →").click();
  await page.locator(".wax .alt").first().click();
  await page.locator(".wax .toggle").click();
  await expect(page.locator(".solution")).toBeVisible();
  await back();
  await expect(page.locator(".xp-badge")).toHaveText("30 XP");
  await expect(page.locator(".energy")).toHaveText("Lernenergie 70");
  await button("Talente").click();
  await page.locator("[data-star='1']").click();
  await page.locator('[onclick="toggleSkill(1)"]').click();
  await back();
  await atlas();
  await page.getByRole("button", { name: /Kolosseum/ }).click();
  for (const gain of [20, 5]) {
    await page.locator('[onclick="exams.start(0)"]').click();
    await page.locator('[onclick="exams.pick(0,0)"]').click();
    await button("Prüfung abschließen →").click();
    await expect(page.locator(".verdict")).toContainText("+" + gain + " XP");
    await button("Zurück zur Prüfungswahl").click();
  }
  await back();
  await page.locator(".heroEdit").click();
  await page.locator(".effigy input").fill("Thalia");
  await button("Fertig").click();
  await page.locator(".pouch").click();
  await page.locator('[data-relic="boots"]').click();
  await page.locator('[data-wear="boots"]').click();
  await back();
  await page.locator(".sunrise").click();
  await expect(page.locator(".ring")).toContainText("Tagesquest");
  const correct = (await page.locator(".ring h1").innerText()) === "Laufvergleich" ? 0 : 1;
  await page.locator('[onclick^="daily.pick"]').nth(correct).click();
  await expect(page.locator(".ring")).toContainText("Heute gelöst");
  await back();
  await expect.poll(async () => (await save()).state["athena.asteria.days.v1"]).toContain('"done":true');
  await expect.poll(async () => (await save()).state["athena.asteria.arena.v1"]).toBe("[2,0]");
  expect((await save()).practiced).toEqual(["q-ch01-01", "q-ch01-02", "q-ch01-04", "q-ch01-05"]);
  await page.reload();
  await expect(page.locator(".xp-badge")).toHaveText("55 XP");
  await expect(page.locator(".voice")).toContainText("Hafenarchiv");
  await expect(page.locator(".pouch")).toHaveAccessibleName(/50 Gold/);
  await expect(page.locator(".player")).toContainText("Thalia");
  await page.locator(".voice").click();
  await expect(page.locator("#note")).toHaveValue("Meine zweite Notiz");
  await expect(page.locator(".response")).toContainText("Selbsteinschätzung gespeichert");
  await back();
  await page.getByRole("button", { name: /Logbuch/ }).click();
  await expect(page.locator(".jr-note")).toHaveText("Meine Notiz <Test>");
  await back();
  await button("Talente").click();
  await expect(page.locator("[data-star='1']")).toHaveAccessibleName(/Aktiv/);
  expect(errors).toEqual([]);
});
