import * as Sentry from '@sentry/nestjs';
import { config as dotenvConfig } from 'dotenv';
import * as packageJson from '../../package.json';

dotenvConfig({ path: '.env' });

if (process.env.SENTRY_DSN && process.env.NODE_ENV !== 'local') {
  console.log('Initializing Sentry for env:', process.env.NODE_ENV);

  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    environment: process.env.NODE_ENV,
    release: packageJson.version || 'unknown',
    tracesSampleRate: 1.0,
    sampleRate: 1.0,
    tracesSampler: () => 1.0,
  });
}
