/* eslint-env node */
import { defineConfig, loadEnv } from 'vite';

import react from '@vitejs/plugin-react';

import { handleChat } from './api/_gemini.js';

// Khi chạy local (npm run dev / preview), phục vụ /api/chat bằng cùng mã với Vercel Function.
// GEMINI_API_KEY đọc từ .env (không có tiền tố VITE_ nên không bị nhúng vào frontend).
const chatProxy = (env) => {
  const middleware = (req, res, next) => {
    if (req.url?.split('?')[0] !== '/api/chat') return next();
    const send = (status, body) => {
      res.statusCode = status;
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Cache-Control', 'no-store');
      res.end(JSON.stringify(body));
    };
    if (req.method !== 'POST') return send(405, { error: { status: 405, code: 'METHOD', message: 'Chỉ hỗ trợ POST' } });
    let raw = '';
    req.on('data', (c) => { raw += c; if (raw.length > 200000) req.destroy(); });
    req.on('end', async () => {
      let body = {};
      try { body = JSON.parse(raw || '{}'); } catch { /* body rỗng -> 400 */ }
      const out = await handleChat({ body, env, ip: req.socket?.remoteAddress || 'local' });
      send(out.status, out.body);
    });
  };
  return {
    name: 'physicslab-chat-proxy',
    configureServer(server) { server.middlewares.use(middleware); },
    configurePreviewServer(server) { server.middlewares.use(middleware); },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ''); // đọc cả biến không có tiền tố VITE_ (chỉ dùng phía Node)
  return {
    plugins: [react(), chatProxy(env)],
    server: {
      port: 3000,
      open: true
    }
  };
});
