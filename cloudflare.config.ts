import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "10print",
    compatibilityDate: "2025-03-29",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./worker/index.ts",
    previewUrls: true,
    observability: {
      enabled: false,
      headSamplingRate: 1,
      logs: {
        enabled: true,
        headSamplingRate: 1,
        persist: true,
        invocationLogs: true,
      },
      traces: {
        enabled: true,
        persist: true,
        headSamplingRate: 1,
      },
    },
  },
});
