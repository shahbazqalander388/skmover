import dns from 'node:dns'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import viteCompression from 'vite-plugin-compression'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

function localReviewsApiPlugin(mode) {
  const attachMiddleware = (middlewares) => {
    const env = loadEnv(mode, process.cwd(), '');
    if (env.MONGODB_URI && !process.env.MONGODB_URI) {
      process.env.MONGODB_URI = env.MONGODB_URI;
    }

    // Node's c-ares resolver on Windows can fall back to loopback when only IPv6/virtual DNS is present,
    // which breaks mongodb+srv:// SRV lookups locally.
    const currentServers = dns.getServers();
    if (currentServers.length === 0 || currentServers.every((s) => s === '127.0.0.1' || s === '::1')) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
    }

    middlewares.use('/api/reviews', async (req, res, next) => {
      if (req.url && req.url !== '/' && !req.url.startsWith('?')) {
        return next();
      }

      try {
        const chunks = [];
        for await (const chunk of req) {
          chunks.push(chunk);
        }
        req.body = Buffer.concat(chunks).toString('utf8');

        res.status = (code) => {
          res.statusCode = code;
          return res;
        };
        res.json = (payload) => {
          if (!res.headersSent) {
            res.setHeader('Content-Type', 'application/json');
          }
          res.end(JSON.stringify(payload));
          return res;
        };

        const { default: handler } = await import('./api/reviews.js');
        await handler(req, res);
      } catch (err) {
        console.error('[local /api/reviews] error:', err);
        if (!res.headersSent) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Local API middleware failed.' }));
        }
      }
    });
  };

  return {
    name: 'local-reviews-api',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [
    localReviewsApiPlugin(mode),
    react(),
    tailwindcss(),
    viteCompression({ algorithm: 'brotliCompress', ext: '.br' }),
    viteCompression({ algorithm: 'gzip', ext: '.gz' }),
    ViteImageOptimizer({
      png: { quality: 80 },
      jpeg: { quality: 80 },
      jpg: { quality: 80 },
      webp: { quality: 80, lossless: true },
      avif: { quality: 70 },
    })
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
              return 'react-vendor';
            }
            if (id.includes('framer-motion')) {
              return 'framer-motion';
            }
            if (id.includes('gsap')) {
              return 'gsap';
            }
            if (id.includes('swiper')) {
              return 'swiper';
            }
            return 'vendor';
          }
        },
      },
    },
  },
}))
