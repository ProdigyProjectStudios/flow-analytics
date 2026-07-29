import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  handleChat,
  handleInsights,
  handleSummary,
  handleStatus,
} from './aiHandler';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT) || 5000;

const app = express();

app.get('/api/status', (req, res) => handleStatus(req as any, res as any));
app.post('/api/chat', (req, res) => handleChat(req as any, res as any));
app.post('/api/insights', (req, res) =>
  handleInsights(req as any, res as any)
);
app.post('/api/summary', (req, res) => handleSummary(req as any, res as any));

app.use(
  express.static(distDir, {
    index: false,
    maxAge: '1h',
  })
);

app.get('*', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[prod] Flow Analytics listening on http://0.0.0.0:${PORT}`);
});
