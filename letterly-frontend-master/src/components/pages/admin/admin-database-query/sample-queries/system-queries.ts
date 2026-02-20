import type { SampleQuery } from './index'
// System & Performance Sample Queries
// System monitoring, performance, and maintenance queries

export const SYSTEM_QUERIES: SampleQuery[] = [
  {
    name: 'Database performance overview',
    query: `SELECT 
              schemaname,
              tablename,
              n_tup_ins as inserts,
              n_tup_upd as updates,
              n_tup_del as deletes,
              n_live_tup as live_tuples,
              n_dead_tup as dead_tuples,
              last_vacuum,
              last_autovacuum,
              last_analyze,
              last_autoanalyze
            FROM pg_stat_user_tables 
            ORDER BY n_live_tup DESC 
            LIMIT 20;`,
    description: 'Database table performance statistics',
    category: 'system',
    tags: ['performance', 'tables', 'statistics']
  },
  {
    name: 'Slow queries analysis',
    query: `SELECT 
              query,
              calls,
              total_time,
              mean_time,
              rows,
              ROUND(100.0 * shared_blks_hit / NULLIF(shared_blks_hit + shared_blks_read, 0), 2) as hit_percent
            FROM pg_stat_statements 
            ORDER BY total_time DESC 
            LIMIT 10;`,
    description: 'Find the slowest running queries',
    category: 'system',
    tags: ['performance', 'slow-queries', 'optimization']
  },
  {
    name: 'Index usage statistics',
    query: `SELECT 
              schemaname,
              tablename,
              indexname,
              idx_scan,
              idx_tup_read,
              idx_tup_fetch,
              ROUND(idx_tup_read * 100.0 / NULLIF(idx_scan, 0), 2) as avg_tuples_per_scan
            FROM pg_stat_user_indexes 
            ORDER BY idx_scan DESC 
            LIMIT 20;`,
    description: 'Index usage statistics for optimization',
    category: 'system',
    tags: ['indexes', 'performance', 'optimization']
  },
  {
    name: 'Table bloat analysis',
    query: `SELECT 
              schemaname,
              tablename,
              n_dead_tup,
              n_live_tup,
              ROUND(n_dead_tup * 100.0 / NULLIF(n_live_tup + n_dead_tup, 0), 2) as bloat_percent,
              last_vacuum,
              last_autovacuum
            FROM pg_stat_user_tables 
            WHERE n_dead_tup > 0
            ORDER BY bloat_percent DESC;`,
    description: 'Identify tables with high bloat that may need VACUUM',
    category: 'system',
    tags: ['bloat', 'maintenance', 'vacuum']
  },
  {
    name: 'Database connections',
    query: `SELECT 
              state,
              COUNT(*) as connection_count,
              COUNT(CASE WHEN state = 'active' THEN 1 END) as active_connections,
              COUNT(CASE WHEN state = 'idle' THEN 1 END) as idle_connections
            FROM pg_stat_activity 
            GROUP BY state
            ORDER BY connection_count DESC;`,
    description: 'Current database connection status',
    category: 'system',
    tags: ['connections', 'monitoring', 'status']
  },
  {
    name: 'Active queries',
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
    category: 'system',
    tags: ['connections', 'monitoring', 'active']
  },
  {
    name: 'Database locks',
    query: `SELECT 
              l.locktype,
              l.database,
              l.relation::regclass as table_name,
              l.page,
              l.tuple,
              l.virtualxid,
              l.transactionid,
              l.classid,
              l.objid,
              l.objsubid,
              l.virtualtransaction,
              l.pid,
              l.mode,
              l.granted,
              a.usename,
              a.query,
              a.query_start,
              a.state
            FROM pg_locks l
            LEFT JOIN pg_stat_activity a ON l.pid = a.pid
            WHERE NOT l.granted
            ORDER BY l.pid;`,
    description: 'Check for database locks and blocking queries',
    category: 'system',
    tags: ['locks', 'blocking', 'monitoring']
  },
  {
    name: 'Database size analysis',
    query: `SELECT 
              pg_database.datname as database_name,
              pg_size_pretty(pg_database_size(pg_database.datname)) as size
            FROM pg_database
            ORDER BY pg_database_size(pg_database.datname) DESC;`,
    description: 'Database sizes across all databases',
    category: 'system',
    tags: ['size', 'databases', 'storage']
  },
  {
    name: 'Table sizes and growth',
    query: `SELECT 
              schemaname,
              tablename,
              pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size,
              pg_total_relation_size(schemaname||'.'||tablename) as size_bytes,
              n_live_tup as row_count
            FROM pg_tables t
            JOIN pg_stat_user_tables s ON t.tablename = s.relname
            WHERE schemaname = 'public'
            ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;`,
    description: 'Table sizes and row counts for storage analysis',
    category: 'system',
    tags: ['size', 'tables', 'storage']
  },
  {
    name: 'Cache hit ratios',
    query: `SELECT 
              'Buffer Cache Hit Ratio' as metric,
              ROUND(
                (sum(blks_hit) * 100.0 / (sum(blks_hit) + sum(blks_read))), 2
              ) as percentage
            FROM pg_stat_database
            WHERE datname = current_database()
            UNION ALL
            SELECT 
              'Index Hit Ratio' as metric,
              ROUND(
                (sum(idx_tup_fetch) * 100.0 / NULLIF(sum(idx_tup_read), 0)), 2
              ) as percentage
            FROM pg_stat_user_indexes;`,
    description: 'Database cache hit ratios for performance monitoring',
    category: 'system',
    tags: ['cache', 'performance', 'hit-ratio']
  },
  {
    name: 'Long running transactions',
    query: `SELECT 
              pid,
              usename,
              application_name,
              client_addr,
              state,
              query_start,
              state_change,
              EXTRACT(EPOCH FROM (now() - query_start)) as duration_seconds,
              query
            FROM pg_stat_activity 
            WHERE state IN ('active', 'idle in transaction')
              AND query_start < NOW() - INTERVAL '5 minutes'
            ORDER BY query_start;`,
    description: 'Find long-running transactions that may need attention',
    category: 'system',
    tags: ['transactions', 'long-running', 'monitoring']
  },
  {
    name: 'Database maintenance needs',
    query: `SELECT 
              schemaname,
              tablename,
              n_dead_tup,
              n_live_tup,
              last_vacuum,
              last_autovacuum,
              last_analyze,
              last_autoanalyze,
              CASE 
                WHEN last_vacuum IS NULL THEN 'Never vacuumed'
                WHEN last_vacuum < NOW() - INTERVAL '7 days' THEN 'Needs vacuum'
                ELSE 'Recently vacuumed'
              END as vacuum_status,
              CASE 
                WHEN last_analyze IS NULL THEN 'Never analyzed'
                WHEN last_analyze < NOW() - INTERVAL '7 days' THEN 'Needs analyze'
                ELSE 'Recently analyzed'
              END as analyze_status
            FROM pg_stat_user_tables 
            WHERE n_live_tup > 1000
            ORDER BY n_dead_tup DESC;`,
    description: 'Identify tables that need maintenance (VACUUM/ANALYZE)',
    category: 'system',
    tags: ['maintenance', 'vacuum', 'analyze']
  }
] as const
