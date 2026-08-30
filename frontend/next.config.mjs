/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    // Midnight SDK uses isomorphic-ws which bundles a broken WebSocket for browser
    config.resolve.alias['isomorphic-ws'] = new URL('./lib/isomorphic-ws-fix.mjs', import.meta.url).pathname;
    // Required for Midnight SDK (WASM + top-level await)
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
      child_process: false,
    };
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
      topLevelAwait: true,
    };
    return config;
  },
};

export default nextConfig;
