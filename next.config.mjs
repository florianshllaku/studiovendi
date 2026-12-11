/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Graphics used to live at /design; send old links and bookmarks to the new URLs.
  async redirects() {
    return [
      { source: "/design", destination: "/graphics", permanent: true },
      { source: "/design/:slug", destination: "/graphics/:slug", permanent: true },
      { source: "/illustrations", destination: "/graphics/illustrations", permanent: true },
      { source: "/illustrations/:slug", destination: "/graphics/illustrations/:slug", permanent: true },
    ]
  },
}

export default nextConfig
