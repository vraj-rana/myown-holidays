import { defineConfig, type UserConfig } from "vite";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";

export default defineConfig(async ({ command }): Promise<UserConfig> => {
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
    plugins.push(nitro({ defaultPreset: "cloudflare-module" }));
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
