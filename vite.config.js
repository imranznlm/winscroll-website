import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { faqs, site } from "./src/lib/site.js";

const siteUrl = (process.env.VITE_SITE_URL || site.url).replace(/\/$/, "");
const downloadUrl = site.download.startsWith("http")
  ? site.download
  : `${siteUrl}${site.download}`;

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Windows 10, Windows 11",
  softwareVersion: site.version,
  description: site.description,
  downloadUrl,
  offers: {
    "@type": "Offer",
    price: site.pricing.price,
    priceCurrency: site.pricing.currency,
    url: `${siteUrl}/#pricing`,
    availability: "https://schema.org/InStock",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const jsonLd = [softwareJsonLd, faqJsonLd]
  .map(
    (data) =>
      `<script type="application/ld+json">${JSON.stringify(data).replace(
        /</g,
        "\\u003c",
      )}</script>`,
  )
  .join("\n    ");

export default defineConfig({
  plugins: [
    react(),
    {
      name: "winscroll-seo",
      transformIndexHtml(html) {
        return html
          .replaceAll("__SITE_URL__", siteUrl)
          .replace("__JSON_LD__", jsonLd);
      },
      generateBundle() {
        const today = new Date().toISOString().slice(0, 10);

        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
        });

        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
Host: ${siteUrl}
`,
        });
      },
    },
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: "modern-compiler",
      },
    },
  },
  server: {
    port: 5038,
  },
  preview: {
    port: 4173,
  },
});
