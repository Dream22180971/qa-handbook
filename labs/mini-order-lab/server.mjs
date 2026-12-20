import { createServer } from './src/app.mjs';

const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || '127.0.0.1';
const server = createServer();

server.listen(port, host, () => {
  console.log(`Mini Order Lab running at http://${host}:${port}`);
  console.log('API health: /api/health · Stop with Ctrl+C');
});
