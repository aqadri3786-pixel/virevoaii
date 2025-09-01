/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'oaidalleapiprodscus.blob.core.windows.net' },
      { protocol: 'https', hostname: 'images.openai.com' },
      { protocol: 'https', hostname: 'runwayml-images.s3.amazonaws.com' }
    ]
  },
}
export default nextConfig
