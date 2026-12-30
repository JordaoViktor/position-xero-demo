import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const RESERVED = ['/@vite/', '/@fs/', '/@id/', '/node_modules/', '/src/', '/assets/', '/img/', '/fonts/', '/css/', '/js/'];

function rewriteRoutes() {
  const rewrite = (req) => {
    if (!req.url) return;
    const pathname = req.url.split('?')[0];
    const query = req.url.includes('?') ? '?' + req.url.split('?').slice(1).join('?') : '';
    if (pathname === '/experience' || pathname === '/experience/') {
      req.url = '/experience.html' + query;
      return;
    }
    const last = pathname.split('/').pop() || '';
    const hasExtension = last.includes('.');
    if (pathname !== '/' && !hasExtension && !RESERVED.some((p) => pathname.startsWith(p)) && !pathname.startsWith('/@')) {
      // The conventional SPA (home, packages, work, blog, legal…) lives in home.html.
      // index.html and experience.html are the preserved original immersive page.
      req.url = '/home.html' + query;
    }
  };
  return {
    name: 'position-xero-routes',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => { rewrite(req); next(); });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => { rewrite(req); next(); });
    },
  };
}

export default defineConfig({
  appType: 'mpa',
  plugins: [rewriteRoutes()],
  build: {
    rollupOptions: {
      input: {
        main: resolve('index.html'),
        experience: resolve('experience.html'),
        home: resolve('home.html'),
      },
    },
  },
});
