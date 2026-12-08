import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "rija-portfolio",
    compatibilityDate: "2026-12-08",
    entrypoint: "./worker/index.ts",
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api/*", "/"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
