// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Your existing proxy rewrite
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://127.0.0.1:8000/api/:path*",
      },
    ];
  },

  // Optional: enable source maps for production debugging
  productionBrowserSourceMaps: true,

  // Turbopack config – empty object silences "missing turbopack config" warnings
  turbopack: {},
};

export default nextConfig;
