/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static site in ./out — host anywhere (Vercel, GitHub Pages, Netlify)
  images: { unoptimized: true },
  serverExternalPackages: ["shiki", "@shikijs/rehype"],
};
export default nextConfig;
