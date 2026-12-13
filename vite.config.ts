import react from "@vitejs/plugin-react";
import browserslistToEsbuild from "browserslist-to-esbuild";
import { defineConfig } from "vitest/config";
import { site } from "./src/config/site";

const target = browserslistToEsbuild();

export function applySiteUrl(html: string, url: string): string {
  return html.replaceAll("%SITE_URL%", url);
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "site-url",
      transformIndexHtml: (html) => applySiteUrl(html, site.url),
    },
  ],
  build: {
    target,
    cssTarget: target,
    // The PDF engine (pdfmake, about 850 kB) and its fonts (about 855 kB) are separate
    // chunks that load only when the visitor presses "Download CV". The limit covers them;
    // the chunk every visitor loads is about 410 kB.
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      onwarn(warning, warn) {
        if (process.env["CI"]) {
          throw new Error(`Bundler warning: ${warning.message}`);
        }
        warn(warning);
      },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["tests/support/setup.ts"],
    include: ["tests/**/*.test.{ts,tsx}"],
    passWithNoTests: true,
    coverage: {
      provider: "v8",
      include: ["src/data/validation.ts"],
      thresholds: {
        "src/data/validation.ts": { branches: 100 },
      },
    },
  },
});
