import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    env: {
      DATABASE_URL: "postgresql://ci:ci@127.0.0.1:5432/ci",
    },
  },
});
