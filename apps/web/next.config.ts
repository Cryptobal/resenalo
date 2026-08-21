import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appDir = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  transpilePackages: ["@resenalo/db", "@resenalo/core"],
  outputFileTracingRoot: path.join(appDir, "../.."),
  serverExternalPackages: ["@neondatabase/serverless", "ws"],
};

export default nextConfig;
