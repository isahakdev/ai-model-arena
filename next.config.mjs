/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/ai-model-arena',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
