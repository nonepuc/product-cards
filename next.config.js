/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: process.env.NODE_ENV === 'production' ? '/product-cards' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/product-cards/' : '',
}

module.exports = nextConfig
