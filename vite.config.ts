import { defineConfig, type UserConfig } from "vite";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { getDestinationRoutes } from "./src/data/destinations/index.ts";

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://api.whatsapp.com https://wa.me; frame-ancestors 'self' *;",
};

const SITE_ORIGIN = "https://myownvisa.in";

function buildSitemapXml(
  entries: Array<{ path: string; changefreq: string; priority: string }>,
): string {
  const urls = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${SITE_ORIGIN}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export default defineConfig(async ({ command }): Promise<UserConfig> => {
  const destinationRoutes = getDestinationRoutes();
  const prerenderRoutes = [
    "/",
    "/privacy-policy",
    "/refund-policy",
    "/terms",
    ...destinationRoutes.map((r) => r.path),
  ];
  const sitemapEntries = [
    { path: "/", changefreq: "weekly", priority: "1.0" },
    ...destinationRoutes
      .filter((r) => !r.isAlias)
      .map((r) => ({ path: r.path, changefreq: "weekly", priority: "0.8" })),
    { path: "/privacy-policy", changefreq: "monthly", priority: "0.3" },
    { path: "/refund-policy", changefreq: "monthly", priority: "0.3" },
    { path: "/terms", changefreq: "monthly", priority: "0.3" },
  ];

  const plugins = [
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      importProtection: {
        behavior: "error",
        client: {
          files: ["**/server/**"],
          specifiers: ["server-only"],
        },
      },
    }),
    viteReact(),
  ];

  if (command === "build") {
    const { nitro } = await import("nitro/vite");
    plugins.push(
      nitro({
        defaultPreset: "cloudflare-module",
        hooks: {
          compiled: async () => {
            const ssrEntryPath = path.resolve(
              import.meta.dirname,
              "node_modules/.nitro/vite/services/ssr/index.js",
            );
            const ssrMod = (await import(pathToFileURL(ssrEntryPath).href)) as {
              default: {
                fetch: (req: Request, env: unknown, ctx: unknown) => Promise<Response>;
              };
            };
            const outDir = path.resolve(import.meta.dirname, ".output/public");
            fs.mkdirSync(outDir, { recursive: true });

            for (const routePath of prerenderRoutes) {
              const res = await ssrMod.default.fetch(
                new Request(`${SITE_ORIGIN}${routePath}`),
                {},
                {},
              );
              if (res.status !== 200) {
                throw new Error(`Prerender failed for ${routePath}: HTTP ${res.status}`);
              }
              const html = await res.text();
              const targetFile =
                routePath === "/"
                  ? path.join(outDir, "index.html")
                  : path.join(outDir, routePath.slice(1), "index.html");
              fs.mkdirSync(path.dirname(targetFile), { recursive: true });
              fs.writeFileSync(targetFile, html);
            }

            fs.writeFileSync(path.join(outDir, "sitemap.xml"), buildSitemapXml(sitemapEntries));
            console.log(
              `[prerender] Generated ${prerenderRoutes.length} static HTML pages and sitemap.xml`,
            );
          },
        },
        routeRules: {
          "/**": {
            headers: {
              ...SECURITY_HEADERS,
              "Cache-Control": "public, max-age=0, must-revalidate",
            },
          },
          "/assets/**": {
            headers: {
              ...SECURITY_HEADERS,
              "Cache-Control": "public, max-age=31536000, immutable",
            },
          },
          "/_build/**": {
            headers: {
              ...SECURITY_HEADERS,
              "Cache-Control": "public, max-age=31536000, immutable",
            },
          },
          "/fonts/**": {
            headers: {
              ...SECURITY_HEADERS,
              "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
            },
          },
          "/images/**": {
            headers: {
              ...SECURITY_HEADERS,
              "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
            },
          },
        },
      }),
    );
  }

  return {
    resolve: {
      tsconfigPaths: true,
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
    },
    server: {
      host: "::",
      port: 8080,
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            const normalized = id.replace(/\\/g, "/");
            if (
              normalized.includes("/node_modules/react/") ||
              normalized.includes("/node_modules/react-dom/") ||
              normalized.includes("/node_modules/scheduler/")
            ) {
              return "vendor-react";
            }
            if (normalized.includes("/node_modules/gsap/")) {
              return "vendor-gsap";
            }
            if (
              normalized.includes("/node_modules/@tanstack/react-router/") ||
              normalized.includes("/node_modules/@tanstack/router-core/") ||
              normalized.includes("/node_modules/@tanstack/react-query/") ||
              normalized.includes("/node_modules/@tanstack/query-core/")
            ) {
              return "vendor-tanstack";
            }
            if (normalized.includes("/node_modules/lucide-react/")) {
              return "vendor-lucide";
            }
            return undefined;
          },
        },
      },
    },
    plugins: plugins as unknown as NonNullable<UserConfig["plugins"]>,
  };
});
