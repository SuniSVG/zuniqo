import type {NextConfig} from 'next';

<<<<<<< HEAD
const isNetlifyStatic = process.env.NETLIFY === 'true';

=======
>>>>>>> 2874c2c94a33ff211491c669902a0a256cb8cdb4
const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
<<<<<<< HEAD
  images: {
    unoptimized: isNetlifyStatic,
=======
  // Allow access to remote image placeholder.
  images: {
>>>>>>> 2874c2c94a33ff211491c669902a0a256cb8cdb4
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
<<<<<<< HEAD
        pathname: '/**',
      },
    ],
  },
  output: isNetlifyStatic ? 'export' : 'standalone',
=======
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  output: process.env.NETLIFY === 'true' ? undefined : 'standalone',
>>>>>>> 2874c2c94a33ff211491c669902a0a256cb8cdb4
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
