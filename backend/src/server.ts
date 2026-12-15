import { createApp } from './app.js';
import { loadEnv } from './config/env.js';
import { connectDatabase } from './db/connection.js';

async function bootstrap(): Promise<void> {
  const env = loadEnv();

  try {
    await connectDatabase(env.MONGODB_URI);
    console.log('Connected to MongoDB');
  } catch (err) {
    console.warn(
      'MongoDB unavailable at startup; persistence routes will retry when connected.',
      err
    );
  }

  const app = createApp(env.CORS_ORIGIN);
  app.listen(env.PORT, () => {
    console.log(`VirtualLab backend listening on http://localhost:${env.PORT} (${env.NODE_ENV})`);
  });
}

void bootstrap();
