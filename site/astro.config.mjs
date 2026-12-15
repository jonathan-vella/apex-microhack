// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import starlight from "@astrojs/starlight";
import rehypeMermaid from "rehype-mermaid-lite";
import starlightThemeNova from "starlight-theme-nova";

// https://astro.build/config
export default defineConfig({
  site: "https://microhack.apexops.pro",
  base: "/",
  trailingSlash: "always",
  redirects: {
    "/challenges/challenge-1-onboarding-coe/": "/getting-started/setup/#kickoff-onboarding",
    "/challenges/challenge-2-waf-assessment/": "/challenges/challenge-1-assess/",
    "/challenges/challenge-3-coe-authoring/": "/challenges/challenge-2-design/",
    "/challenges/challenge-4-coe-consumer-preview/": "/challenges/challenge-3-deliver/",
    "/challenges/challenge-5-rfi-rfp-pursuit/": "/challenges/challenge-4-win/",
    "/challenges/challenge-6-as-built-docs/": "/challenges/challenge-3-deliver/",
    "/challenges/challenge-7-executive-showcase/": "/challenges/challenge-5-showcase/",
  },
  vite: {
    build: {
      chunkSizeWarningLimit: 650,
    },
  },
  markdown: {
    syntaxHighlight: {
      type: "shiki",
      excludeLangs: ["mermaid", "math"],
    },
    processor: unified({
      rehypePlugins: [rehypeMermaid],
    }),
  },
  integrations: [
    starlight({
      title: "APEX MicroHack",
      description:
        "1-day hands-on hackathon: Master IaC-driven Azure infrastructure delivery using platform engineering practices — accelerated by GitHub Copilot.",
      plugins: [
        starlightThemeNova({
          nav: [
            { label: "Getting Started", href: "/getting-started/" },
            { label: "Challenges", href: "/challenges/" },
            { label: "Guides", href: "/guides/" },
            { label: "Reference", href: "/reference/" },
            { label: "About", href: "/about/" },
          ],
        }),
      ],
      disable404Route: true,
      favicon: "/images/favicon.svg",
      logo: {
        src: "./src/assets/images/logo.svg",
      },
      editLink: {
        baseUrl: "https://github.com/jonathan-vella/apex-microhack/edit/main/site/",
      },
      lastUpdated: true,
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/jonathan-vella/apex-microhack",
        },
      ],
      sidebar: [
        {
          label: "Getting Started",
          collapsed: true,
          items: [{ autogenerate: { directory: "getting-started" } }],
        },
        {
          label: "Challenges",
          collapsed: true,
          items: [{ autogenerate: { directory: "challenges" } }],
        },
        {
          label: "Guides",
          collapsed: true,
          items: [{ autogenerate: { directory: "guides" } }],
        },
        {
          label: "Reference",
          collapsed: true,
          items: [{ autogenerate: { directory: "reference" } }],
        },
        {
          label: "About",
          collapsed: true,
          items: [{ autogenerate: { directory: "about" } }],
        },
      ],
      customCss: [
        "@fontsource/space-grotesk/400.css",
        "@fontsource/space-grotesk/700.css",
        "@fontsource/manrope/400.css",
        "@fontsource/manrope/700.css",
        "@fontsource/ibm-plex-mono/400.css",
        "@fontsource/ibm-plex-mono/500.css",
        "./src/styles/custom.css",
      ],
      components: {
        Footer: "./src/components/Footer.astro",
      },
    }),
  ],
});
