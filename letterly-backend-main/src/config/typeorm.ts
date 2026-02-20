import { registerAs } from '@nestjs/config';
import { config as dotenvConfig } from 'dotenv';
import { DataSource, DataSourceOptions } from 'typeorm';

dotenvConfig({ path: '.env' });

// Development optimizations
const isDevelopment =
  process.env.NODE_ENV === 'development' ||
  process.env.NODE_ENV === 'local' ||
  !process.env.NODE_ENV;

// Optimized timeouts for development
const maxQueryExecutionTime = isDevelopment ? 5 * 1000 : 30 * 1000; // 5s for dev, 30s for prod
const statementTimeout = isDevelopment ? 10 * 1000 : 240 * 1000; // 10s for dev, 240s for prod
const maxConnectionsPerNode = isDevelopment
  ? 10
  : process.env.NODE_ENV === 'production'
    ? 60
    : undefined;

const config = {
  type: 'postgres',
  ...(process.env.NODE_ENV !== 'development' &&
  process.env.REPLICA_DATABASE_HOST !== undefined
    ? {
        replication: {
          master: {
            host: process.env.DATABASE_HOST,
            port: +process.env.DATABASE_PORT,
            username: process.env.DATABASE_USER,
            password: process.env.DATABASE_PASSWORD,
            database: process.env.DATABASE_NAME,
          },
          slaves: [
            {
              host: process.env.REPLICA_DATABASE_HOST,
              port: +process.env.DATABASE_PORT,
              username: process.env.DATABASE_USER,
              password: process.env.DATABASE_PASSWORD,
              database: process.env.DATABASE_NAME,
            },
          ],
        },
      }
    : {
        host: process.env.DATABASE_HOST,
        port: +process.env.DATABASE_PORT,
        username: process.env.DATABASE_USER,
        password: process.env.DATABASE_PASSWORD,
        database: process.env.DATABASE_NAME,
      }),
  autoLoadEntities: true,
  synchronize: false,
  // Enable query logging in development to identify slow queries
  logging: isDevelopment ? ['error', 'warn'] : ['error'],
  // Log slow queries in development
  maxQueryExecutionTime: maxQueryExecutionTime,
  entities: ['dist/**/*.entity{.ts,.js}'],
  migrations: ['dist/migrations/*{.ts,.js}'],
  migrationsTableName: 'migrations',
  ssl: process.env.NODE_ENV !== 'local' ? true : false,
  poolErrorHandler: async (err) => {
    console.info('Retrying to reconnect...');

    try {
      const reconnection = setInterval(async () => {
        console.log('Retrying connection...');
        const connection = new DataSource(config as DataSourceOptions);

        const db = await connection.initialize();

        if (db.isInitialized) clearInterval(reconnection);
      }, 5000);
    } catch (error) {
      console.error('Pool error:', error);
      console.error('Pool error handler:', err);
    }
  },
  extra: {
    // Optimized timeouts
    statement_timeout: statementTimeout,
    query_timeout: statementTimeout,
    idle_in_transaction_session_timeout: statementTimeout,

    // Connection pool optimization for development
    ...(isDevelopment
      ? {
          // Development pool settings
          max: 10, // Limit concurrent connections
          min: 2, // Keep minimum connections alive
          acquireTimeoutMillis: 5000, // Fast timeout for getting connections
          idleTimeoutMillis: 30000, // Close idle connections quickly
          evictionRunIntervalMillis: 5000, // Check for idle connections frequently
        }
      : {
          // Production pool settings
          ...(maxConnectionsPerNode && { max: maxConnectionsPerNode }),
        }),

    ...(process.env.NODE_ENV !== 'local'
      ? {
          ssl: {
            rejectUnauthorized: false,
          },
        }
      : {}),
  },
};

export default registerAs('typeorm', () => config);
export const connectionSource = new DataSource(config as DataSourceOptions);
