/**
 * Startup file for cPanel "Setup Node.js App" hosting (GoDaddy cPanel, Hostinger cPanel plans, etc.).
 * Run `npm install` and `npm run build` first, then set this file as the "Application startup file".
 * Hostinger's own Node.js Web Apps do not need this file: they use `npm start`.
 */
const { createServer } = require('http');
const next = require('next');

const port = parseInt(process.env.PORT || '3000', 10);
const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, () => {
    console.log(`AbhiSource ready on port ${port}`);
  });
});
