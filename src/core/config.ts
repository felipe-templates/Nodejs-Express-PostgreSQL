import { z } from 'zod';

const envSchema = z.object({
  PORT: z.string().default('3000'),
  NODE_ENV: z.string().default('development'),
  FRONTEND_URL: z.string().default('http://localhost:3000'),
});

const { success, error, data } = envSchema.safeParse(process.env);

if (!success) {
  console.error('X Error in environment variables:', error.format());
  process.exit(1);
}

export const { PORT, NODE_ENV, FRONTEND_URL } = data;
