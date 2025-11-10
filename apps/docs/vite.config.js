import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  // Define globals for libraries that assume browser environment
  define: {
    'process.env.NODE_ENV': JSON.stringify('production')
  },
  build: {
    // Output to _site/js/islands for the built island components
    outDir: '_site/js/islands',
    emptyOutDir: true,
    // Important: Bundle everything except clearco-ui
    rollupOptions: {
      input: {
        // Layout components
        'app-shell': path.resolve(import.meta.dirname || __dirname, '_islands/layout/app-shell.jsx'),
        // Homepage components
        'homepage-features': path.resolve(import.meta.dirname || __dirname, '_islands/homepage-features.jsx'),
        // Web Components (for use throughout site)
        'web-components': path.resolve(import.meta.dirname || __dirname, '_islands/web-components/register-all.js'),
        // Form components
        'button-demo': path.resolve(import.meta.dirname || __dirname, '_islands/button-demo.jsx'),
        'textinput-demo': path.resolve(import.meta.dirname || __dirname, '_islands/textinput-demo.jsx'),
        'textarea-demo': path.resolve(import.meta.dirname || __dirname, '_islands/textarea-demo.jsx'),
        'select-demo': path.resolve(import.meta.dirname || __dirname, '_islands/select-demo.jsx'),
        'checkbox-demo': path.resolve(import.meta.dirname || __dirname, '_islands/checkbox-demo.jsx'),
        'radio-demo': path.resolve(import.meta.dirname || __dirname, '_islands/radio-demo.jsx'),
        'switch-demo': path.resolve(import.meta.dirname || __dirname, '_islands/switch-demo.jsx'),
        // Feedback components
        'alert-demo': path.resolve(import.meta.dirname || __dirname, '_islands/alert-demo.jsx'),
        'notification-demo': path.resolve(import.meta.dirname || __dirname, '_islands/notification-demo.jsx'),
        'badge-demo': path.resolve(import.meta.dirname || __dirname, '_islands/badge-demo.jsx'),
        // Data display components
        'avatar-demo': path.resolve(import.meta.dirname || __dirname, '_islands/avatar-demo.jsx'),
        'table-demo': path.resolve(import.meta.dirname || __dirname, '_islands/table-demo.jsx'),
        // Navigation components
        'tabs-demo': path.resolve(import.meta.dirname || __dirname, '_islands/tabs-demo.jsx'),
        // Overlay components
        'modal-demo': path.resolve(import.meta.dirname || __dirname, '_islands/modal-demo.jsx'),
        'drawer-demo': path.resolve(import.meta.dirname || __dirname, '_islands/drawer-demo.jsx'),
        // Progress components
        'loader-demo': path.resolve(import.meta.dirname || __dirname, '_islands/loader-demo.jsx'),
        'progress-demo': path.resolve(import.meta.dirname || __dirname, '_islands/progress-demo.jsx'),
        // Placeholder components (not yet available in clearco-ui)
        'accordion-demo': path.resolve(import.meta.dirname || __dirname, '_islands/accordion-demo.jsx'),
        'card-demo': path.resolve(import.meta.dirname || __dirname, '_islands/card-demo.jsx'),
        'pagination-demo': path.resolve(import.meta.dirname || __dirname, '_islands/pagination-demo.jsx'),
        'popover-demo': path.resolve(import.meta.dirname || __dirname, '_islands/popover-demo.jsx'),
        'tooltip-demo': path.resolve(import.meta.dirname || __dirname, '_islands/tooltip-demo.jsx'),
        // Roadmap interactive components
        'roadmap-table': path.resolve(import.meta.dirname || __dirname, '_islands/roadmap-table.jsx'),
        // Design token components
        'token-impact-dashboard': path.resolve(import.meta.dirname || __dirname, '_islands/token-impact-dashboard.jsx'),
        // Icon browser
        'icon-browser': path.resolve(import.meta.dirname || __dirname, '_islands/icon-browser.tsx'),
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
        // Keep React bundled but externalize clearco-ui
        manualChunks: undefined,
        // Use esm format with globals for externals
        format: 'es',
      },
      // Bundle everything (no externals)
      external: [],
      // Preserve entry signatures to prevent tree-shaking of exports
      preserveEntrySignatures: 'strict',
      // Disable tree-shaking to ensure our component code is kept
      treeshake: false
    },
    // Ensure all dependencies are bundled
    commonjsOptions: {
      include: [/node_modules/],
      transformMixedEsModules: true
    }
  },
  server: {
    // Configure dev server if needed
    port: 5173
  },
  // Optimize deps to ensure proper bundling
  optimizeDeps: {
    include: ['react', 'react-dom'],
    // Don't pre-bundle clearco-ui since it has browser-only code
    exclude: ['@clearcompany/clearco-ui']
  }
});
