import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "rija-portfolio",
    compatibilityDate: "2026-12-08",
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});
