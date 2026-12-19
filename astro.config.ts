import { readFile } from "node:fs/promises";
import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import expressiveCode from "astro-expressive-code";
import favicons from "astro-favicons";
import pagefind from "astro-pagefind";
import { defineConfig, fontProviders } from "astro/config";
import callouts from "satteri-callouts";
import { loadEnv } from "vite";
import devtoolsJson from "vite-plugin-devtools-json";
import { postMarkup, wikiLinks } from "./src/plugins/markdown";

const { PUBLIC_SITE_URL } = loadEnv(
    process.env.NODE_ENV ?? "development",
    process.cwd(),
    "",
);

// https://astro.build/config
export default defineConfig({
    site: PUBLIC_SITE_URL ?? "http://localhost:4321",
    prefetch: true,
    compressHTML: true,
    prerenderConflictBehavior: "error",
    //trailingSlash: "always",
    vite: {
        plugins: [tailwindcss(), devtoolsJson()],
    },
    experimental: {
        clientPrerender: true,
    },
    fonts: [
        {
            provider: fontProviders.fontsource(),
            name: "Lora",
            cssVariable: "--font-lora",
            weights: ["400 700"],
            fallbacks: ["serif"],
            subsets: ["latin"],
        },
        {
            provider: fontProviders.fontsource(),
            name: "Fira Code",
            cssVariable: "--font-fira-code",
            weights: ["300 600"],
            fallbacks: ["monospace"],
            subsets: ["latin"],
        },
        {
            provider: fontProviders.fontsource(),
            name: "Open Sans",
            cssVariable: "--font-open-sans",
            weights: ["300 600"],
            fallbacks: ["sans-serif"],
            subsets: ["latin"],
        },
    ],
    markdown: {
        processor: satteri({
            features: { wikilinks: true },
            mdastPlugins: [wikiLinks],
            hastPlugins: [
                postMarkup,
                callouts({
                    showIndicator: false,
                    tags: { titleTextTagName: "span" },
                    props: {
                        containerProps: (_node, type) => ({
                            dataCalloutType: type,
                        }),
                        titleProps: { dataCalloutTitle: "" },
                        contentProps: { dataCalloutBody: "" },
                        foldIconProps: { hidden: true },
                    },
                }),
            ],
        }),
    },
    integrations: [
        sitemap(),
        pagefind(),
        expressiveCode({
            themes: ["catppuccin-mocha"],
            frames: false,
            styleOverrides: {
                codeFontFamily: "var(--font-mono)",
                codeFontSize: "var(--text-sm)",
                codeFontWeight: "var(--font-weight-normal)",
                codeLineHeight: "var(--leading-relaxed)",
                borderRadius: "var(--radius-md)",
                uiFontFamily: "var(--font-sans)",
                uiFontSize: "var(--text-sm)",
                uiFontWeight: "var(--font-weight-normal)",
                uiLineHeight: "var(--text-sm--line-height)",
            },
        }),
        favicons({
            name: "Abhi Agarwal",
            short_name: "Abhi Agarwal",
            input: { favicons: [await readFile("src/assets/favicon.png")] },
        }),
    ],
});
