import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { aiApiPlugin } from "./server/vitePlugin";

// Custom plugin to inject "built by scout" tag
function injectBuiltByScoutPlugin() {
  return {
    name: 'inject-built-by-scout',
    transformIndexHtml(html: string) {
      // Inject the scout tag script reference
      const scriptTag = '<script defer src="/scout-tag.js"></script>';
      
      // Inject the script before the closing body tag
      return html.replace('</body>', scriptTag + '\n  </body>');
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), injectBuiltByScoutPlugin(), aiApiPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5000,
    allowedHosts: [
      'localhost',
      '.replit.dev',
      '.repl.co'
    ],
    watch: {
      ignored: ['**/.local/**', '**/.cache/**', '**/node_modules/**']
    }
  },
  preview: {
    host: '0.0.0.0',
    port: 5000,
    allowedHosts: [
      'localhost',
      '.replit.dev',
      '.repl.co',
      'flow-analytics.replit.app'
    ]
  }
});
