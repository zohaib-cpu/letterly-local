import { registerAs } from '@nestjs/config';
import { config as dotenvConfig } from 'dotenv';

dotenvConfig({ path: '.env' });

const config = {
  DB_PASSWORD_SALT: process.env.DB_PASSWORD_SALT,
  FRONTEND_URL: process.env.FRONTEND_URL,
  WORDPRESS_API_URL: process.env.WORDPRESS_API_URL,
  WORDPRESS_API_KEY: process.env.WORDPRESS_API_KEY,
  WORDPRESS_API_ENABLED: process.env.WORDPRESS_API_ENABLED,
  WORDPRESS_IN_API_KEY: process.env.WORDPRESS_IN_API_KEY,
};

export default registerAs('app', () => config);
