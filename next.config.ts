import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  env: {
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
    NEXT_PUBLIC_CLOUDINARY_API_KEY: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
    CLOUDNARY_KEY_NAME: process.env.CLOUDNARY_KEY_NAME,
    NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME:
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_URL: process.env.CLOUDINARY_URL,
    app_id: "2160574",
    key: "9bc17ee00b84c1163b8c",
    secret: "2b999e68ec76591a7be1",
    cluster: "ap1",
  },

  images: {
    remotePatterns: [{ hostname: "res.cloudinary.com" }],
  },
};

export default nextConfig;
