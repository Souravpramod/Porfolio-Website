import dotenv from 'dotenv';

dotenv.config();

const required = ['MONGODB_URI'];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(
      `Missing required environment variable: ${key}. Copy .env.example to .env and fill it in.`
    );
  }
}

const rawPort = Number(process.env.PORT);

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: Number.isInteger(rawPort) && rawPort > 0 ? rawPort : 5000,
  mongoUri: process.env.MONGODB_URI,
  clientOrigin: (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
};
