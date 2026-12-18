/*
 * Snapshot real websites into same-origin pages for the "Feel it" demo.
 *
 * Why: the demo replaces the wheel engine with an injected script, which only
 * works when the page is same-origin. Real sites therefore cannot be iframed
 * AND smooth-scrolled. Capturing their rendered HTML and serving it from
 * public/feel/live/ keeps the content real while making it same-origin.
 *
 * Usage:  node scripts/snapshot-feel-sites.mjs
 * Env:    CHROME_PATH=/path/to/chrome  (optional override)
 *
 * Notes:
 *  - Scripts are stripped, so pages are static. That is intentional: no
 *    scroll hijacking, no consent popups re-appearing, no ad refresh.
 *  - CSS, images and video still load from the original CDNs at runtime.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "feel", "live");

const CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  `${process.env.LOCALAPPDATA}/ms-playwright/chromium-1255/chrome-win64/chrome.exe`,
  "C:/Users/USER 3/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const SITES = [
  {
    name: "apple",
    url: "https://www.apple.com/",
    // Apple's product tiles start hidden and are revealed by JS we strip.
    extraCss: `
      [data-anim], [data-analytics-section-engagement] [style*="opacity:0"] {
        opacity: 1 !important;
        transform: none !important;
      }
    `,
  },
  {
    name: "espn",
    url: "https://www.espn.com/",
    extraCss: `
      #onetrust-consent-sdk, #_evidon-background, .constrast-switch,
      [class*="CookieBanner"], [data-testid="cookie-banner"] { display: none !important; }
    `,
  },
  {
    name: "figma",
    url: "https://www.figma.com/whats-new/",
    extraCss: `
      [class*="cookie" i], [id*="cookie" i], [class*="consent" i] { display: none !important; }
    `,
  },
];

const BOOT_CSS = `
  html { scroll-behavior: auto !important; }
  html, body { overscroll-behavior: auto !important; }
  /* The demo owns the wheel: kill any inner scroll container. */
  [data-winscroll-scroll-root] { overflow: visible !important; height: auto !important; max-height: none !important; }
  /* Ad slots and embed iframes stay blank once scripts are off. */
  iframe { display: none !important; }
  /* Hide "skip to content" and back-to-top affordances that trap the eye. */
  a[href^="#main"], a[href="#top"] { display: none !important; }
`;

const NEUTRALIZER = `
(function () {
  document.addEventListener("click", function (event) {
    var el = event.target;
    while (el && el !== document.body) {
      if (el.tagName === "A" || el.tagName === "BUTTON") {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      el = el.parentElement;
    }
  }, true);
  document.addEventListener("submit", function (event) {
    event.preventDefault();
  }, true);
  // Fixed overlays (chat widgets, promo bars) are removed so the wheel demo
  // is not fighting a floating panel.
  window.addEventListener("load", function () {
    var nodes = document.querySelectorAll(
      '[id*="intercom"], [class*="intercom"], [id*="drift"], [class*="drift-frame"], iframe[title*="chat" i]'
    );
    nodes.forEach(function (node) { node.remove(); });
  });
})();
`;

async function findBrowser() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  for (const candidate of CANDIDATES) {
    try {
      await fs.access(candidate);
      return candidate;
    } catch {
      /* keep looking */
    }
  }
  return undefined;
}

function stripScripts(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<link\b[^>]*rel=["']?(?:modulepreload|preload)["']?[^>]*as=["']?script["']?[^>]*>/gi, "");
}

function rewrite(html, site) {
  const head = [
    `<meta name="robots" content="noindex, nofollow">`,
    `<style>${BOOT_CSS}${site.extraCss ?? ""}</style>`,
  ].join("");

  let out = html;
  if (/<head[^>]*>/i.test(out)) {
    out = out.replace(/<head([^>]*)>/i, `<head$1>${head}`);
  } else {
    out = head + out;
  }

  const tail = [
    `<style>html{scrollbar-width:none}html::-webkit-scrollbar{display:none}</style>`,
    `<script src="/feel/reader.js" defer></script>`,
    `<script>${NEUTRALIZER}</script>`,
  ].join("");

  if (/<\/body>/i.test(out)) {
    out = out.replace(/<\/body>/i, `${tail}</body>`);
  } else {
    out += tail;
  }

  return out;
}

async function main() {
  const executablePath = await findBrowser();
  if (!executablePath) {
    console.error(
      "No Chromium/Chrome/Edge found. Set CHROME_PATH and run again.",
    );
    process.exitCode = 1;
    return;
  }

  await fs.mkdir(outDir, { recursive: true });

  const browser = await chromium.launch({ executablePath });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 1,
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  });

  for (const site of SITES) {
    const page = await context.newPage();
    try {
      await page.goto(site.url, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      await page.waitForTimeout(site.settle ?? 5000);

      // Walk the page so lazy images and reveal classes fire, then return.
      await page.evaluate(async () => {
        const step = window.innerHeight * 0.8;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        for (let y = 0; y < max; y += step) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 180));
        }
        window.scrollTo(0, 0);
        await new Promise((resolve) => setTimeout(resolve, 400));
      });

      // Drop consent banners and floating widgets from the live DOM. Anything
      // pinned to the viewport that is not the site header is a popup the
      // scroll demo does not want.
      await page.evaluate(() => {
        const selectors = [
          "#onetrust-consent-sdk",
          "#_evidon-background",
          '[id*="cookie" i]',
          '[class*="cookie" i]',
          '[class*="consent" i]',
          '[id*="consent" i]',
          '[class*="CookieBanner"]',
          '[aria-label*="cookie" i]',
          '[id*="intercom"]',
          '[class*="intercom"]',
        ];
        document.querySelectorAll(selectors.join(",")).forEach((node) => {
          if (node.getBoundingClientRect().height > 0) node.remove();
        });

        const viewportHeight = window.innerHeight;
        document.querySelectorAll("body *").forEach((node) => {
          const style = getComputedStyle(node);
          if (style.position !== "fixed") return;
          const rect = node.getBoundingClientRect();
          if (rect.height === 0) return;
          const isHeader = rect.top <= 8 && rect.height < 140;
          if (isHeader) return;
          const isBottomBar =
            rect.bottom >= viewportHeight - 8 &&
            rect.height < viewportHeight * 0.5;
          const isFullOverlay = rect.height > viewportHeight * 0.6;
          if (isBottomBar || isFullOverlay) node.remove();
        });
      });

      const metrics = await page.evaluate(() => ({
        height: document.documentElement.scrollHeight,
        title: document.title,
      }));

      // Promote lazy-load attributes to real ones: without scripts, nothing
      // would ever swap data-src into src and the page would be full of holes.
      await page.evaluate(() => {
        const promote = (el, from, to) => {
          if (!el.getAttribute(to)) {
            const value = el.getAttribute(from);
            if (value) el.setAttribute(to, value);
          }
        };
        for (const img of document.querySelectorAll("img")) {
          promote(img, "data-src", "src");
          promote(img, "data-original", "src");
          promote(img, "data-lazy-src", "src");
          promote(img, "data-srcset", "srcset");
          img.removeAttribute("loading");
        }
        for (const source of document.querySelectorAll("source[data-srcset]")) {
          promote(source, "data-srcset", "srcset");
        }
        for (const video of document.querySelectorAll("video[data-src]")) {
          promote(video, "data-src", "src");
        }
      });

      // Freeze every asset reference to an absolute URL so the saved page can
      // live on our origin without a <base> tag (which would also hijack the
      // path to our reader script).
      await page.evaluate(() => {
        const abs = (value) => {
          if (!value || /^(data:|blob:|javascript:|mailto:|tel:|#)/i.test(value)) {
            return value;
          }
          try {
            return new URL(value, document.baseURI).href;
          } catch {
            return value;
          }
        };

        for (const el of document.querySelectorAll("[src]")) {
          el.setAttribute("src", abs(el.getAttribute("src")));
        }
        for (const el of document.querySelectorAll("[href]")) {
          el.setAttribute("href", abs(el.getAttribute("href")));
        }
        for (const el of document.querySelectorAll("[poster]")) {
          el.setAttribute("poster", abs(el.getAttribute("poster")));
        }
        for (const attr of ["srcset", "data-srcset"]) {
          for (const el of document.querySelectorAll(`[${attr}]`)) {
            const next = el
              .getAttribute(attr)
              .split(",")
              .map((candidate) => {
                const [url, ...rest] = candidate.trim().split(/\s+/);
                return [abs(url), ...rest].join(" ");
              })
              .join(", ");
            el.setAttribute(attr, next);
          }
        }
        const absolutizeCss = (css) =>
          css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (match, quote, url) => {
            if (/^(data:|blob:|#)/i.test(url)) return match;
            return `url("${abs(url)}")`;
          });

        for (const el of document.querySelectorAll("[style]")) {
          el.setAttribute("style", absolutizeCss(el.getAttribute("style")));
        }
        for (const el of document.querySelectorAll("style")) {
          el.textContent = absolutizeCss(el.textContent);
        }
      });

      const html = rewrite(stripScripts(await page.content()), site);
      const file = path.join(outDir, `${site.name}.html`);
      await fs.writeFile(file, html, "utf8");

      const kb = Math.round(Buffer.byteLength(html) / 1024);
      console.log(
        `  ${site.name.padEnd(6)} ${String(kb).padStart(5)} kB  ${metrics.height}px  ${metrics.title}`,
      );
    } catch (error) {
      console.error(`  ${site.name.padEnd(6)} failed: ${error.message}`);
      process.exitCode = 1;
    } finally {
      await page.close();
    }
  }

  await browser.close();
  console.log(`\nWritten to ${path.relative(root, outDir)}`);
}

main();
