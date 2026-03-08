import type { NextConfig } from "next";

const AGENT_URL = process.env.AGENT_URL || "http://localhost:3001";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${AGENT_URL}/api/:path*`,
      },
    ];
  },
  httpAgentOptions: {
    keepAlive: true,
  },
  serverExternalPackages: [],
};

export default nextConfig;
