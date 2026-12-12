import { createApp } from './app.js';

const PORT = Number(process.env.PORT ?? 4000);
const CORS_ORIGIN = process.env.CORS_ORIGIN ?? 'http://localhost:5173';

const app = createApp(CORS_ORIGIN);

app.listen(PORT, () => {
  console.log(`VirtualLab backend listening on http://localhost:${PORT}`);
});
