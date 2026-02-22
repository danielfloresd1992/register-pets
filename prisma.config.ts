import 'dotenv/config';
import { defineConfig } from 'prisma/config';

const databaseUrl = process.env.DATABASE_URL || '';
if (!databaseUrl) {
  console.warn('[prisma.config] WARNING: DATABASE_URL is not set in environment');
}

export default defineConfig({
  datasource: {
    provider: 'mysql',
    url: databaseUrl,
  },
});
