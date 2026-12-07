import type { NextConfig } from "next";

/**
 * STATIC_PREVIEW=1 gera uma exportação estática (pasta /out) usada apenas
 * para prévias fora da Vercel. Na Vercel, o build padrão é usado.
 */
const isStaticPreview = process.env.STATIC_PREVIEW === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isStaticPreview,
  },
  ...(isStaticPreview ? { output: "export" as const, trailingSlash: true, assetPrefix: "." } : {}),
};

export default nextConfig;
