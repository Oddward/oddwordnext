/** @type {import('next').NextConfig} */
const nextConfig = {
    // Every page is prerendered to ./out and served by Cloudflare static assets.
    output: 'export',
    // No image server in a static export: size and compress images before adding them.
    images: { unoptimized: true },
}

module.exports = nextConfig
