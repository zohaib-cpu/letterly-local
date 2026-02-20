// Trigger build for staging deployment
import { ValidationPipe } from '@nestjs/common';
import { NestFactory, PartialGraphHost } from '@nestjs/core';
import { useContainer } from 'class-validator';
import { writeFileSync } from 'fs';
import { AppModule } from './app.module';
import { SERVER } from './common/constants/server';
import { AllExceptionsFilter } from './common/exceptions/all-exceptions.exceptions';
import { ReqLoggingInterceptor } from './util/requests.logger';
import './util/sentry';
import { setupSwagger } from './util/setup-swagger';
import * as bodyParser from 'body-parser';

if (process.env.NODE_ENV !== 'local') {
  process.env.NO_COLOR = 'true';
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    snapshot: process.env.NODE_ENV === 'dev',
    abortOnError: false,
    rawBody: true,
    logger: ['error', 'warn', 'log', 'verbose', 'debug'],
  });

  app.useGlobalInterceptors(new ReqLoggingInterceptor());

  // Configure body parser for larger file uploads (videos can be up to 100MB)
  // Preserve raw body for Stripe webhook signature verification
  app.use(
    bodyParser.json({
      limit: '100mb',
      verify: (req: any, res, buf) => {
        // Store raw body for webhook endpoints that need signature verification
        const url = req.url || req.originalUrl || '';
        if (url.includes('/static/payments/webhooks/stripe')) {
          req.rawBody = buf;
        }
      },
    }),
  );
  app.use(bodyParser.urlencoded({ limit: '100mb', extended: true }));

  app.useGlobalPipes(
    new ValidationPipe({
      forbidNonWhitelisted: true,
      whitelist: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  app.setGlobalPrefix(':organization', {
    exclude: [
      '/',
      'letterly-administrator/(.*)',
      'admin/(.*)',
      'static/(.*)',
      'auth/callback/(.*)',
      'auth/callback(.*)',
      'users/global/(.*)',
      'notifications/global/(.*)',
      'url/(.*)',
      'single-purchase-page/(.*)',
      '.well-known/(.*)',
    ],
  });

  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  if (process.env.NODE_ENV !== 'production') {
    setupSwagger(
      app,
      process.env.SWAGGER_AUTH_DISABLED === 'true'
        ? undefined
        : {
            username: process.env.SWAGGER_USER || 'letterly',
            password: process.env.SWAGGER_PASSWORD || 'letterly-password',
          },
    );
  }

  app.useGlobalFilters(new AllExceptionsFilter());

  app.enableCors({
    origin: [
      `http://0.0.0.0:${SERVER.PORT}/*`,
      `http://localhost:${SERVER.PORT}/*`,

      // Frontend
      `http://0.0.0.0:3000`,
      `http://localhost:3000`,
      'http://localhost:3002',
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  console.debug(
    `[PM2 Server] - Max memory restart ${process.env.APP_MAX_MEMORY_RESTART}`,
  );

  console.debug(`[PM2 Server] - Instances ${process.env.APP_INSTANCES}`);

  await app.listen(SERVER.PORT);
}

bootstrap().catch((error) => {
  console.error(error);
  writeFileSync('graph.json', PartialGraphHost.toString() ?? '');
  process.exit(1);
});

process.on('unhandledRejection', (e) => {
  console.error('❌ Unhandled error ❌');
  console.log(e);
  console.error('❌ / Unhandled error ❌');
});

process.on('uncaughtException', (e) => {
  console.error('❌ Uncaught exception ❌');
  console.log(e);
  console.error('❌ / Uncaught exception ❌');
});
