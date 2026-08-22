import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@resenalo/db", "@resenalo/core"],
  serverExternalPackages: ["@neondatabase/serverless", "ws"],
};

export default nextConfig;
