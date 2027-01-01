// Placeholder API: answers every request with 503, so no data or upstream
// access is reachable. /api/health answers 200 "placeholder" so a platform
// health check passes and you can tell this apart from the real API
// (which answers {"status":"ok"}). No dependencies, no secrets.
import http from 'node:http';

const PORT = process.env.PORT || 3000;

const headers = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

http
  .createServer((req, res) => {
    const path = (req.url || '/').split('?')[0];
    if (path === '/api/health') {
      res.writeHead(200, headers);
      return res.end(JSON.stringify({ status: 'placeholder' }));
    }
    res.writeHead(503, headers);
    res.end(JSON.stringify({ error: 'Service offline' }));
  })
  .listen(PORT, () => console.log(`placeholder API on ${PORT}`));
