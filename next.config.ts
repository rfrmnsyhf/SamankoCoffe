import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/SamankoCoffe",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },

      // Future production CDN
      // { protocol: "https", hostname: "res.cloudinary.com" },
      // { protocol: "https", hostname: "*.supabase.co" },
      // { protocol: "https", hostname: "blob.vercel-storage.com" },
    ],
  },
};

export default nextConfig;
