// Browser smoke test for hydration and basic navigation after production build.
// Uses the Chrome installed on GitHub-hosted Ubuntu runners and playwright-core.
import assert from "node:assert/strict";
import fs from "node:fs";
import { spawn } from "node:child_process";
import { chromium } from "playwright-core";

const candidates = [process.env.CHROME_PATH, "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium"].filter(Boolean);
const executablePath = candidates.find((p) => fs.existsSync(p));
assert.ok(executablePath, "Chrome executable not found in CI runner");
const base = "http://127.0.0.1:4173";
const server = spawn("npm", ["run", "preview", "--", "--host", "127.0.0.1", "--port", "4173", "--strictPort"], { stdio: "ignore" });
let browser;

async function serverReady() {
  for (let i = 0; i < 40; i++) {
    if (server.exitCode !== null) throw new Error("Vite preview terminated before becoming ready");
    try {
      const res = await fetch(base, { signal: AbortSignal.timeout(1500) });
      if (res.ok) return;
    } catch { /* Vite preview has not started yet */ }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("Vite preview did not start on port 4173");
}

try {
  await serverReady();
  browser = await chromium.launch({ executablePath, headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const routes = ["/", "/fr", "/fr/sdr-externalise", "/fr/agence-lead-generation-b2b", "/ai-for-proptech", "/outsourced-sdr"];
  for (const route of routes) {
    const page = await browser.newPage();
    const hydrationErrors = [];
    const pageErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error" && /hydration|hydrat|did not match|server html/i.test(msg.text())) hydrationErrors.push(msg.text());
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));
    const res = await page.goto(base + route, { waitUntil: "domcontentloaded", timeout: 30000 });
    assert.equal(res?.status(), 200, route + " returned a non-200 status");
    await page.locator("h1").first().waitFor({ state: "visible", timeout: 12000 });
    await page.waitForTimeout(1500);
    const h1Count = await page.locator("h1").count();
    const h2Count = await page.locator("h2").count();
    assert.equal(h1Count, 1, route + " has duplicate H1s after hydration");
    assert.ok(h2Count >= 2, route + " has too little rendered content");
    assert.deepEqual(hydrationErrors, [], route + " hydration mismatch");
    assert.deepEqual(pageErrors, [], route + " uncaught page errors");
    console.log("PASS browser " + route + ": 1 H1, " + h2Count + " H2s, no runtime/hydration errors");
    await page.close();
  }


  // Exercise actual SPA navigation in both responsive menus. Correct hrefs alone
  // do not prove that <html lang> and the managed head are updated after a click.
  const metadata = {
    "/": { lang: "en", alternate: "/fr", description: "Done-for-you AI automation and consulting for small and growing businesses. Save time, improve operations and grow revenue — or talk to the NLG website and let it guide you." },
    "/fr": { lang: "fr", alternate: "/", description: "Automatisation IA et conseil IA pour PME et entreprises en croissance. Gagnez du temps, améliorez vos opérations et vos revenus — ou parlez directement au site NLG." },
    "/contact": { lang: "en", alternate: "/fr/contact", description: "Contact NLG Consulting to discuss AI-powered growth systems, revenue operations, strategic advisory and commercial execution for FinTech, PropTech and B2B companies." },
    "/fr/contact": { lang: "fr", alternate: "/contact", description: "Contactez NLG Consulting pour discuter de systèmes de croissance IA, revenue operations et conseil stratégique pour FinTech, PropTech et entreprises B2B." },
  };
  const origin = "https://www.nlgconsulting.co";
  async function assertRuntimeHead(page, path) {
    const { lang, alternate, description } = metadata[path];
    const en = lang === "en" ? path : alternate;
    const fr = lang === "fr" ? path : alternate;
    await page.waitForFunction(({ path, lang, description, origin, en, fr }) => {
      const canonicals = [...document.head.querySelectorAll('link[rel="canonical"]')];
      const descriptions = [...document.head.querySelectorAll('meta[name="description"]')];
      const alternates = [...document.head.querySelectorAll('link[rel="alternate"][hreflang]')];
      return location.pathname === path && document.documentElement.lang === lang &&
        canonicals.length === 1 && canonicals[0].getAttribute("data-rh") === "true" && canonicals[0].href === origin + path &&
        descriptions.length === 1 && descriptions[0].content === description &&
        alternates.length === 3 &&
        [["en", en], ["fr", fr], ["x-default", en]].every(([language, target]) =>
          alternates.filter(link => link.hreflang === language && link.href === origin + target).length === 1);
    }, { path, lang, description, origin, en, fr }, { timeout: 15000 });
    assert.equal(await page.evaluate(() => window.__nlgSpaSmokeMarker), "same-document", path + " unexpectedly reloaded");
    console.log("PASS runtime head " + path + ": lang=" + lang + ", one canonical and description, three correct alternates");
  }

  for (const mobile of [false, true]) {
    const page = await browser.newPage({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1366, height: 900 },
      locale: "en-US",
      isMobile: mobile,
      hasTouch: mobile,
    });
    await page.addInitScript(() => {
      localStorage.setItem("nlg_language_redirect_done", "true");
      localStorage.setItem("nlgconsent-v2", JSON.stringify({ analytics: false, marketing: false, timestamp: Date.now() }));
    });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(base + "/", { waitUntil: "domcontentloaded" });
    await page.locator("h1").first().waitFor({ state: "visible" });
    await page.evaluate(() => { window.__nlgSpaSmokeMarker = "same-document"; });
    console.log("Checking runtime head in " + (mobile ? "mobile (390px)" : "desktop (1366px)") + " menu");
    await assertRuntimeHead(page, "/");

    async function clickMenuLink(currentLang, label) {
      if (mobile) {
        await page.getByRole("button", { name: currentLang === "fr" ? "Ouvrir le menu" : "Open menu", exact: true }).click();
      }
      await page.getByRole("link", { name: label, exact: true }).first().click();
    }

    await clickMenuLink("en", mobile ? "🇫🇷 Français" : "FR");
    await assertRuntimeHead(page, "/fr");
    await clickMenuLink("fr", mobile ? "🇬🇧 English" : "EN");
    await assertRuntimeHead(page, "/");
    await clickMenuLink("en", "Contact");
    await assertRuntimeHead(page, "/contact");
    await clickMenuLink("en", mobile ? "🇫🇷 Français" : "FR");
    await assertRuntimeHead(page, "/fr/contact");
    await clickMenuLink("fr", mobile ? "🇬🇧 English" : "EN");
    await assertRuntimeHead(page, "/contact");
    assert.deepEqual(errors, [], "runtime SPA errors");
    await page.close();
  }

  const languageCases = [
    ["/insights", "/fr/ressources"],
    ["/fr/ressources", "/insights"],
    ["/insights/ai-audit-checklist", "/fr/ressources/audit-ia-entreprise"],
    ["/fr/ressources/prix-consultant-ia", "/insights/ai-consulting-cost"],
    ["/fractional-ai-consultant", "/fr/consultant-ia-fractionnel"],
    ["/proptech-lead-generation", "/fr/agence-lead-generation-b2b"],
  ];
  for (const [route, expected] of languageCases) {
    const page = await browser.newPage();
    await page.goto(base + route, { waitUntil: "domcontentloaded" });
    await page.locator('a[href="' + expected + '"]').first().waitFor({ state: "attached", timeout: 15000 });
    console.log("PASS language navigation " + route + " => " + expected);
    await page.close();
  }
} finally {
  if (browser) await browser.close();
  server.kill("SIGTERM");
}
