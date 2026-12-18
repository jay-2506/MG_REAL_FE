import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// The frontend server forwards /api, /uploads, /sitemap.xml and /robots.txt to the backend.
// The browser then talks to a single site, so login cookies are first-party and are not
// blocked by iPhone/Safari/Brave/incognito third-party cookie rules.
//
//   API_PROXY_TARGET     backend URL, e.g. https://mg-real.onrender.com (default: local API)
//   PROXY_SHARED_SECRET  same value as on the backend; lets it trust the visitor IP we forward,
//                        so its per-IP rate limits do not lump every visitor together
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env };
  const target = (env.API_PROXY_TARGET || 'http://127.0.0.1:5000').trim().replace(/\/+$/, '');
  const proxySecret = (env.PROXY_SHARED_SECRET || '').trim();

  function clientIp(req) {
    const header = (name) => String(req.headers[name] || '').split(',')[0].trim();
    return (
      header('cf-connecting-ip') ||
      header('true-client-ip') ||
      header('x-forwarded-for') ||
      req.socket?.remoteAddress ||
      ''
    );
  }

  const proxyRule = {
    target,
    changeOrigin: true,
    secure: true,
    configure(proxy) {
      proxy.on('proxyReq', (proxyReq, req) => {
        if (proxySecret) {
          proxyReq.setHeader('x-mg-proxy-secret', proxySecret);
          proxyReq.setHeader('x-mg-client-ip', clientIp(req));
        }
      });
    },
  };

  const proxy = {
    '/api': proxyRule,
    '/uploads': proxyRule,
    '/sitemap.xml': proxyRule,
    '/robots.txt': proxyRule,
  };

  const allowedHosts = ['mg-real-fe.onrender.com', '.onrender.com'];
  const port = Number(env.PORT) || undefined;

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      host: true,
      port,
      allowedHosts,
      proxy,
    },
    // Production: `npm run build` then `npm start` (vite preview serves dist/ with the same proxy)
    preview: {
      host: true,
      port,
      allowedHosts,
      proxy,
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            motion: ['framer-motion'],
            forms: ['react-hook-form', '@hookform/resolvers', 'zod'],
          },
        },
      },
    },
  };
});
