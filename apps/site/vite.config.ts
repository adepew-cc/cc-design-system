import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Plugin to serve /admin/index.html and config.yml with correct content types
    {
      name: 'serve-admin',
      enforce: 'pre', // Run before other plugins
      configureServer(server) {
        const adminMiddleware = (req: any, res: any, next: (err?: unknown) => void) => {
          const originalUrl = (req?.originalUrl || req?.url || '').toString();
          const pathname = originalUrl.split('?')[0];

          if (pathname.startsWith('/admin')) {
            console.log('[Admin Middleware] intercepting', originalUrl);
          }

          if (pathname === '/admin' || pathname === '/admin/') {
            try {
              const adminHtml = readFileSync(join(__dirname, 'public/admin/index.html'), 'utf-8');
              res.statusCode = 200;
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.end(adminHtml);
              return;
            } catch (error) {
              console.error('Error serving admin:', error);
              next();
              return;
            }
          }

          if (pathname === '/admin/config.yml') {
            try {
              const configPath = join(__dirname, 'admin-config/config.yml');
              const configYml = readFileSync(configPath, 'utf-8');
              res.statusCode = 200;
              res.setHeader('Content-Type', 'text/yaml; charset=utf-8');
              res.setHeader('Cache-Control', 'no-store');
              res.end(configYml);
              return;
            } catch (error) {
              console.error('Error serving config.yml:', error);
              next();
              return;
            }
          }

          next();
        };

        if (Array.isArray(server.middlewares.stack)) {
          server.middlewares.stack.unshift({ route: '', handle: adminMiddleware });
        } else {
          server.middlewares.use(adminMiddleware);
        }
      }
    }
  ],
  resolve: {
    dedupe: ['@mantine/core', '@mantine/hooks', 'react', 'react-dom']
  },
  optimizeDeps: {
    include: ['@clearcompany/clearco-ui']
  },
  publicDir: 'public',
  server: {
    fs: {
      strict: false
    }
  }
})
