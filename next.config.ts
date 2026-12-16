import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/crm", destination: "/product", permanent: true }];
  },
};

export default nextConfig;
