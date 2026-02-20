import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from '@nestjs/swagger';
import * as expressBasicAuth from 'express-basic-auth';

interface SwaggerConfig {
  username: string;
  password: string;
}

export function setupSwagger(
  app: INestApplication,
  config: SwaggerConfig | undefined,
): void {
  if (config) {
    app.use(
      ['/documentation', '/documentation-json'],
      expressBasicAuth({
        challenge: true,
        users: {
          [config.username]: config.password,
        },
      }),
    );
  }

  const options = new DocumentBuilder()
    .setTitle(process.env.npm_package_name)
    .setVersion(process.env.npm_package_version)
    .addBearerAuth({ type: 'http', name: 'Cognito access token' })
    .addGlobalParameters({
      in: 'header',
      required: false,
      name: 'x-lang',
      description: 'Language code (en, de, etc.)',
      schema: {
        example: 'en',
        default: 'en',
      },
    })
    .addGlobalParameters({
      in: 'header',
      required: false,
      name: 'x-parent-student-id',
      description:
        'Student id provided by parent or administrator. Can be used only for the student endpoints, otherwise ignored.',
    })
    .build();

  const document = SwaggerModule.createDocument(app, options);

  // Modify the document to respect @IsPublic() decorator
  Object.values((document as OpenAPIObject).paths).forEach((path: any) => {
    Object.values(path).forEach((method: any) => {
      if (
        Array.isArray(method.security) &&
        method.security.includes('public')
      ) {
        method.security = [];
      }
    });
  });

  SwaggerModule.setup('documentation', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });
}
