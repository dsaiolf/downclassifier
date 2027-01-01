// Placeholder frontend: serves one blank "offline" page for every path.
// No dependencies, no secrets.
import http from 'node:http';

const PORT = process.env.PORT || 3000;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Offline</title>
</head>
<body style="font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;color:#555">
<p>This service is currently offline.</p>
</body>
</html>`;

http
  .createServer((_req, res) => {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(html);
  })
  .listen(PORT, () => console.log(`placeholder frontend on ${PORT}`));
