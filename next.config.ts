import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import path from "path";

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
});

const nextConfig: NextConfig = {
  appDir: true,
  devIndicators: false,
  pageExtensions: ["js", "jsx", "mdx", "ts", "tsx"],
  compiler: {
    removeConsole: process.env.NODE_ENV !== "development",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "a-us.storyblok.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "a2-us.storyblok.com",
        port: "",
        pathname: "/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
    qualities: [85],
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
      include: [
        path.resolve(__dirname, '../types'),
      ],
    });
    return config;
  },
  async redirects() {
    return [
      {
        source: "/home-page-new",
        destination: "/",
        permanent: true,
      },
      {
        source: "/about-new",
        destination: "/about",
        permanent: true,
      },
    ];
  },
};

export default withMDX(nextConfig);
