import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  appDir: true,
  devIndicators: false,
  compiler: {
    removeConsole: process.env.NODE_ENV !== "development",
  },

  turbopack: {
    rules: {
      "*.{glsl,vs,fs,vert,frag}": {
        loaders: ["raw-loader"],
        as: "*.js",
      },
    },
  },

  webpack: (config) => {
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      use: ["raw-loader"],
    });
    return config;
  },
};

export default nextConfig;
