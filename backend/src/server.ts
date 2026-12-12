import { createApp } from './app.js';
import { loadEnv } from './config/env.js';

const env = loadEnv();
const app = createApp(env.CORS_ORIGIN);

app.listen(env.PORT, () => {
  console.log(`VirtualLab backend listening on http://localhost:${env.PORT} (${env.NODE_ENV})`);
});
