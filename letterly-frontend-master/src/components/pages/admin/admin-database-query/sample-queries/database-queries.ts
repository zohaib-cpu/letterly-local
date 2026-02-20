import type { SampleQuery } from './index'
// Database Management Sample Queries
// Schema exploration and database administration queries

export const DATABASE_QUERIES: SampleQuery[] = [
  {
    name: 'List all tables',
    query: `SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public' 
            ORDER BY table_name;`,
    description: 'Get a list of all tables in the public schema',
    category: 'database',
    tags: ['schema', 'tables']
  },
  {
    name: 'Get table structure',
    query: `SELECT column_name, data_type, is_nullable, column_default
            FROM information_schema.columns 
            WHERE table_name = $1 
            ORDER BY ordinal_position;`,
    hasParams: true,
    description: 'Get detailed information about table columns',
    category: 'database',
    tags: ['schema', 'columns']
  },
  {
    name: 'Count records in table',
    query: `SELECT COUNT(*) as total_records FROM $1;`,
    hasParams: true,
    description: 'Count the number of records in a table',
    category: 'database',
    tags: ['count', 'records']
  },
  {
    name: 'Find foreign key relationships',
    query: `SELECT 
              tc.table_name, 
              kcu.column_name, 
              ccu.table_name AS foreign_table_name,
              ccu.column_name AS foreign_column_name 
            FROM information_schema.table_constraints AS tc 
            JOIN information_schema.key_column_usage AS kcu
              ON tc.constraint_name = kcu.constraint_name
            JOIN information_schema.constraint_column_usage AS ccu
              ON ccu.constraint_name = tc.constraint_name
            WHERE tc.constraint_type = 'FOREIGN KEY';`,
    description: 'Find all foreign key relationships in the database',
    category: 'database',
    tags: ['relationships', 'constraints']
  },
  {
    name: 'Sample data from table',
    query: `SELECT * FROM $1 LIMIT 10;`,
    hasParams: true,
    description: 'Get a sample of data from a table (first 10 rows)',
    category: 'database',
    tags: ['sample', 'data']
  },
  {
    name: 'Table statistics',
    query: `SELECT 
              schemaname,
              tablename,
              attname,
              n_distinct,
              correlation
            FROM pg_stats 
            WHERE tablename = $1;`,
    hasParams: true,
    description: 'Get PostgreSQL statistics for a table',
    category: 'database',
    tags: ['statistics', 'performance']
  },
  {
    name: 'Find large tables',
    query: `SELECT 
              schemaname,
              tablename,
              pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
            FROM pg_tables 
            WHERE schemaname = 'public'
            ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC
            LIMIT 10;`,
    description: 'Find the largest tables by size',
    category: 'database',
    tags: ['size', 'performance']
  },
  {
    name: 'Active connections',
    query: `SELECT 
              pid,
              usename,
              application_name,
              client_addr,
              state,
              query_start,
              query
            FROM pg_stat_activity 
            WHERE state = 'active'
            ORDER BY query_start DESC;`,
    description: 'View currently active database connections',
    category: 'database',
    tags: ['connections', 'monitoring']
  },
  {
    name: 'Database size by table',
    query: `SELECT 
              schemaname,
              tablename,
              pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size,
              pg_total_relation_size(schemaname||'.'||tablename) as size_bytes
            FROM pg_tables 
            WHERE schemaname = 'public'
            ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;`,
    description: 'Database table sizes for storage analysis',
    category: 'database',
    tags: ['database', 'size', 'storage']
  },
  {
    name: 'Index usage statistics',
    query: `SELECT 
              schemaname,
              tablename,
              indexname,
              idx_scan,
              idx_tup_read,
              idx_tup_fetch
            FROM pg_stat_user_indexes 
            ORDER BY idx_scan DESC 
            LIMIT 20;`,
    description: 'Index usage statistics for optimization',
    category: 'database',
    tags: ['indexes', 'performance', 'optimization']
  }
] as const
