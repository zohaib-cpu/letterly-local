import { registerAs } from '@nestjs/config';
import { config as dotenvConfig } from 'dotenv';

dotenvConfig({ path: '.env' });

const config = {
  SENDGRID_EMAIL_FROM: process.env.SENDGRID_EMAIL_FROM,
  SENDGRID_EMAIL_FROM_NAME: process.env.SENDGRID_EMAIL_FROM_NAME,
  SENDGRID_API_KEY: process.env.SENDGRID_API_KEY,
  SENDGRID_EMAIL_REPLY_TO: process.env.SENDGRID_EMAIL_REPLY_TO,
};

export default registerAs('sendgrid', () => config);
