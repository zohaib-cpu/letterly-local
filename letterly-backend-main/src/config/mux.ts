import { registerAs } from '@nestjs/config';
import { config as dotenvConfig } from 'dotenv';

dotenvConfig({ path: '.env' });

const config = {
  MUX_TOKEN_ID: process.env.MUX_TOKEN_ID,
  MUX_TOKEN_SECRET: process.env.MUX_TOKEN_SECRET,
  MUX_KEY_ID: process.env.MUX_KEY_ID,
  MUX_KEY_SECRET: process.env.MUX_KEY_SECRET,
};

export default registerAs('mux', () => config);
