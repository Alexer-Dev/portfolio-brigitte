/** @type {import('next').NextConfig} */
const nextConfig = {
  // Exportación estática: genera la carpeta /out (Cloudflare Pages, GitHub Pages, Netlify...)
  output: 'export',
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    domains: ['images.pexels.com'],
  },
  // Compress responses for better performance
  compress: true,
  // Enable React strict mode for catching bugs early
  reactStrictMode: true,
  // Silencia el aviso "Critical dependency" de @supabase/realtime-js (es inofensivo)
  webpack: (config) => {
    config.ignoreWarnings = [
      ...(config.ignoreWarnings || []),
      { module: /@supabase\/realtime-js/, message: /Critical dependency/ },
    ];
    return config;
  },
};

module.exports = nextConfig;
