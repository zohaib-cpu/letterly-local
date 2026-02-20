import './util/sentry';
import { NestFactory } from '@nestjs/core';
import { useContainer } from 'class-validator';
import { AllExceptionsFilter } from './common/exceptions/all-exceptions.exceptions';
import { TasksModule } from './tasks.module';

if (process.env.NODE_ENV !== 'local') {
  process.env.NO_COLOR = 'true';
}

async function bootstrap() {
  const app = await NestFactory.create(TasksModule, {
    snapshot: process.env.NODE_ENV === 'dev',
    abortOnError: false,
    logger: ['error', 'warn', 'log', 'verbose', 'debug'],
  });

  useContainer(app.select(TasksModule), { fallbackOnErrors: true });

  app.useGlobalFilters(new AllExceptionsFilter());

  await app.init();

  console.log('[Tasks] - Tasks module initialized');
}

bootstrap().catch((error) => {
  console.error(error);
  process.exit(1);
});

process.on('unhandledRejection', (e) => {
  console.error('❌ Unhandled task error ❌');
  console.log(e);
  console.error('❌ / Unhandled task error ❌');
});

process.on('uncaughtException', (e) => {
  console.error('❌ Uncaught task error ❌');
  console.log(e);
  console.error('❌ / Uncaught task error ❌');
});
