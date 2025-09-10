import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  images: {
    domains: ["images.unsplash.com", "cloudinary.com"],
  },
  webpack(config, { isServer }) {
    // Add GLSL shader support
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      use: ["raw-loader", "glslify-loader"],
    });

    // Anon Aadhaar webpack configuration
    config.resolve.fallback = {
      fs: false,
      readline: false,
      crypto: false,
      stream: false,
      http: false,
      https: false,
      zlib: false,
      path: false,
      os: false,
      net: false,
      tls: false,
    };

    // Ignore problematic modules on server side
    if (isServer) {
      config.externals = config.externals || [];
      config.externals.push("@anon-aadhaar/core");
    }

    return config;
  },
  experimental: {
    esmExternals: "loose",
  },
};

export default nextConfig;
