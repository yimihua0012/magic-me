/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'oyjtcajkjrlvtttnbhdq.supabase.co',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/_next/image',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/blog/category/free-photo-utilities',
        destination: '/photo-tools',
        statusCode: 301,
      },
      {
        source: '/blog/category/blogs',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/blog/category/how-to',
        destination: '/blog',
        statusCode: 301,
      },
      {
        source: '/de/blog/category/ai-headshot',
        destination: '/de/ai-headshot-linkedin',
        statusCode: 301,
      },
      {
        source: '/es/blog/category/tecnologia',
        destination: '/es/blog',
        statusCode: 301,
      },
    ]
  },
}

module.exports = nextConfig
