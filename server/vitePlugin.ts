import type { Plugin } from 'vite';
import {
  handleChat,
  handleInsights,
  handleSummary,
  handleStatus,
} from './aiHandler';

export function aiApiPlugin(): Plugin {
  return {
    name: 'ai-api-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url || '';
        if (!url.startsWith('/api/')) return next();

        const pathname = url.split('?')[0].replace(/\/+$/, '');

        try {
          if (pathname === '/api/status' && req.method === 'GET') {
            return handleStatus(req, res);
          }
          if (pathname === '/api/chat' && req.method === 'POST') {
            return handleChat(req, res);
          }
          if (pathname === '/api/insights' && req.method === 'POST') {
            return handleInsights(req, res);
          }
          if (pathname === '/api/summary' && req.method === 'POST') {
            return handleSummary(req, res);
          }
          res.statusCode = 404;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Not Found' }));
        } catch (err: any) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Server error' }));
        }
      });
    },
  };
}
