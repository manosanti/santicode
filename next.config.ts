import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The résumé page is gone; old links land on the home.
    return [{ source: "/curriculo", destination: "/", permanent: false }];
  },
};

export default nextConfig;
