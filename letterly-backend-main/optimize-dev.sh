#!/bin/bash

# Letterly Development Environment Optimizer
# This script optimizes PostgreSQL and application settings for development

echo "🔧 Optimizing Letterly Development Environment..."
echo ""

# Function to load environment variables from .env file
load_env() {
    if [ -f ".env" ]; then
        echo "📄 Loading environment variables from .env file..."
        # Export variables from .env file, ignoring comments and empty lines
        export $(grep -v '^#' .env | grep -v '^$' | xargs)
        echo "   ✅ Environment variables loaded"
    else
        echo "   ⚠️  .env file not found, using default values"
    fi
}

# Function to parse DATABASE_HOST connection string
parse_database_connection() {
    # Set defaults first
    DB_HOST="localhost"
    DB_PORT="5432"
    DB_USER="postgres"
    DB_PASSWORD="postgres"
    DB_NAME="letterly"
    DB_SSL=""

    if [ -z "$DATABASE_HOST" ]; then
        echo "   ℹ️  Using default database connection settings"
        return
    fi

    # Check if DATABASE_HOST is a connection string (starts with postgresql:// or postgres://)
    if [[ $DATABASE_HOST =~ ^postgres(ql)?:// ]]; then
        echo "   🔗 Parsing PostgreSQL connection string..."
        
        # Remove protocol
        connection_string=${DATABASE_HOST#postgres*://}
        
        # Extract user:password if present
        if [[ $connection_string == *"@"* ]]; then
            auth_part=${connection_string%%@*}
            host_part=${connection_string#*@}
            
            if [[ $auth_part == *":"* ]]; then
                DB_USER=${auth_part%%:*}
                DB_PASSWORD=${auth_part#*:}
            else
                DB_USER=$auth_part
                DB_PASSWORD=""
            fi
        else
            host_part=$connection_string
        fi
        
        # Extract host:port/database
        if [[ $host_part == *"/"* ]]; then
            host_port=${host_part%%/*}
            DB_NAME=${host_part#*/}
            # Remove query parameters if present
            DB_NAME=${DB_NAME%%\?*}
        else
            host_port=$host_part
        fi
        
        # Extract host and port
        if [[ $host_port == *":"* ]]; then
            DB_HOST=${host_port%%:*}
            DB_PORT=${host_port#*:}
        else
            DB_HOST=$host_port
        fi
        
        echo "   ✅ Connection parsed - Host: $DB_HOST, Port: $DB_PORT, Database: $DB_NAME"
    else
        # Treat as hostname only (cloud databases like Neon, Supabase, etc.)
        DB_HOST="$DATABASE_HOST"
        echo "   🌐 Using cloud database hostname: $DB_HOST"
        
        # Detect cloud database providers and set appropriate defaults
        if [[ $DB_HOST == *".neon.tech"* ]]; then
            echo "   ☁️  Detected Neon database"
            DB_SSL="?sslmode=require"
        elif [[ $DB_HOST == *".supabase.co"* ]]; then
            echo "   ☁️  Detected Supabase database"
            DB_SSL="?sslmode=require"
        elif [[ $DB_HOST == *".amazonaws.com"* ]] || [[ $DB_HOST == *".rds."* ]]; then
            echo "   ☁️  Detected AWS RDS database"
            DB_SSL="?sslmode=prefer"
        fi
    fi

    # Override with environment variables if present (for cloud databases)
    if [ -n "$DATABASE_USER" ]; then
        DB_USER="$DATABASE_USER"
        echo "   👤 Using DATABASE_USER: $DB_USER"
    fi
    
    if [ -n "$DATABASE_PASSWORD" ]; then
        DB_PASSWORD="$DATABASE_PASSWORD"
        echo "   🔑 Using DATABASE_PASSWORD from environment"
    fi
    
    if [ -n "$DATABASE_NAME" ]; then
        DB_NAME="$DATABASE_NAME"
        echo "   🗄️  Using DATABASE_NAME: $DB_NAME"
    fi
    
    if [ -n "$DATABASE_PORT" ]; then
        DB_PORT="$DATABASE_PORT"
        echo "   🔌 Using DATABASE_PORT: $DB_PORT"
    fi
}

# Function to check if PostgreSQL is running
check_postgres() {
    # For cloud databases, pg_isready may not work reliably, so we'll try a simple query instead
    if [[ $DB_HOST == *".neon.tech"* ]] || [[ $DB_HOST == *".supabase.co"* ]] || [[ $DB_HOST == *".amazonaws.com"* ]]; then
        echo "   🌐 Testing cloud database connection..."
        if ! PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -c "SELECT 1;" > /dev/null 2>&1; then
            echo "❌ Cannot connect to database. Please check your credentials:"
            echo "   Host: $DB_HOST:$DB_PORT"
            echo "   User: $DB_USER"
            echo "   Database: $DB_NAME"
            echo "   Make sure DATABASE_USER and DATABASE_PASSWORD are set in .env"
            exit 1
        fi
    else
        # Use pg_isready for local databases
        if ! pg_isready -h "$DB_HOST" -p "$DB_PORT" > /dev/null 2>&1; then
            echo "❌ PostgreSQL is not running. Please start PostgreSQL first:"
            echo "   Docker: docker-compose up -d database"
            echo "   Local: brew services start postgresql"
            echo "   Connection: $DB_HOST:$DB_PORT"
            exit 1
        fi
    fi
    echo "   ✅ Database connection verified: $DB_HOST:$DB_PORT"
}

# Function to optimize PostgreSQL settings for development
optimize_postgres() {
    echo "📊 Optimizing PostgreSQL settings for development..."
    
    # Set SSL mode for cloud databases
    if [[ $DB_HOST == *".neon.tech"* ]] || [[ $DB_HOST == *".supabase.co"* ]] || [[ $DB_HOST == *".amazonaws.com"* ]]; then
        export PGSSLMODE=require
        echo "   🔐 SSL mode enabled for cloud database"
        
        # Cloud databases don't allow ALTER SYSTEM commands, so we'll skip PostgreSQL optimization
        echo "   ℹ️  Skipping PostgreSQL system settings (not available on managed databases)"
        return 0
    fi
    
    # Connect to PostgreSQL and optimize settings (local databases only)
    PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" << EOF
-- Development optimizations for faster queries
ALTER SYSTEM SET shared_buffers = '256MB';
ALTER SYSTEM SET effective_cache_size = '1GB';
ALTER SYSTEM SET maintenance_work_mem = '64MB';
ALTER SYSTEM SET checkpoint_completion_target = 0.9;
ALTER SYSTEM SET wal_buffers = '16MB';
ALTER SYSTEM SET default_statistics_target = 100;
ALTER SYSTEM SET random_page_cost = 1.1;
ALTER SYSTEM SET effective_io_concurrency = 200;

-- Optimize for development (more aggressive settings)
ALTER SYSTEM SET fsync = off;
ALTER SYSTEM SET synchronous_commit = off;
ALTER SYSTEM SET checkpoint_segments = 32;
ALTER SYSTEM SET wal_writer_delay = '200ms';

-- Reload configuration
SELECT pg_reload_conf();

-- Show current settings
SELECT name, setting FROM pg_settings 
WHERE name IN ('shared_buffers', 'effective_cache_size', 'maintenance_work_mem', 'fsync');
EOF

    if [ $? -eq 0 ]; then
        echo "   ✅ PostgreSQL optimized for development"
    else
        echo "   ⚠️  Failed to optimize PostgreSQL (this is optional)"
    fi
}

# Function to create indexes for common slow queries
create_indexes() {
    echo "📈 Creating performance indexes..."
    
    # Set SSL mode for cloud databases
    if [[ $DB_HOST == *".neon.tech"* ]] || [[ $DB_HOST == *".supabase.co"* ]] || [[ $DB_HOST == *".amazonaws.com"* ]]; then
        export PGSSLMODE=require
        echo "   🔐 SSL mode enabled for cloud database"
    fi
    
    PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" << EOF
-- Commonly used indexes to speed up queries
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_user_cognito_id ON "user"(cognito_id);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_user_organization_id ON "user"(organization_id);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_organization_short_name ON organization(organization_short_name);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_assignment_created_at ON assignment(created_at);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_document_created_at ON document(created_at);

-- Analyze tables for better query planning
ANALYZE;

-- Show table sizes to identify large tables
SELECT schemaname,tablename,attname,n_distinct,correlation 
FROM pg_stats 
WHERE tablename IN ('user', 'organization', 'assignment', 'document')
ORDER BY tablename, attname;
EOF

    if [ $? -eq 0 ]; then
        echo "   ✅ Performance indexes created"
    else
        echo "   ⚠️  Failed to create indexes (this is optional)"
    fi
}

# Function to clear Next.js cache
clear_frontend_cache() {
    echo "🗑️  Clearing frontend cache..."
    
    if [ -d "Frontend/.next" ]; then
        rm -rf Frontend/.next
        echo "   ✅ Next.js cache cleared"
    fi
    
    if [ -d "Frontend/node_modules/.cache" ]; then
        rm -rf Frontend/node_modules/.cache
        echo "   ✅ Node modules cache cleared"
    fi
}

# Function to optimize backend build
optimize_backend_build() {
    echo "⚡ Optimizing backend build..."
    
    cd Backend
    
    # Clear old build cache
    if [ -d "dist" ]; then
        rm -rf dist
    fi
    
    # Set development environment variable
    export NODE_ENV=development
    
    # Build with optimizations
    npm run build
    
    cd ..
    
    echo "   ✅ Backend build optimized"
}

# Main optimization routine
echo "🔍 Checking prerequisites..."

# Load environment variables first
load_env

# Parse database connection
parse_database_connection

# Validate database connection
if [ -z "$DB_HOST" ] || [ -z "$DB_PORT" ] || [ -z "$DB_USER" ] || [ -z "$DB_NAME" ]; then
    echo "❌ Invalid database connection configuration"
    echo "   Expected: postgresql://user:password@host:port/database"
    echo "   Or set individual components in .env file"
    exit 1
fi

# Check if required tools are available
command -v psql >/dev/null 2>&1 || {
    echo "❌ PostgreSQL client (psql) is required but not installed."
    echo "   macOS: brew install postgresql"
    echo "   Ubuntu: sudo apt-get install postgresql-client"
    exit 1
}

echo "   ✅ PostgreSQL client found"

# Check PostgreSQL connection
check_postgres

# Run optimizations
optimize_postgres
create_indexes
clear_frontend_cache

echo ""
echo "🎉 Development environment optimized!"
echo ""
echo "💡 Recommended next steps:"
echo "   1. Set your database connection in .env file (see examples below)"
echo "   2. Set NODE_ENV=development in your .env file"
echo "   3. Restart your development servers: ./start-dev.sh"
echo "   4. Monitor query times in the backend logs"
echo "   5. Run this script weekly to maintain optimal performance"
echo ""
echo "📝 .env file examples:"
echo ""
echo "   🌐 Cloud databases (like Neon):"
echo "   DATABASE_HOST=ep-little-scene-ae71xd5x-pooler.c-2.us-east-2.aws.neon.tech"
echo "   DATABASE_USER=your_username"
echo "   DATABASE_PASSWORD=your_password"
echo "   DATABASE_NAME=letterly"
echo ""
echo "   🔗 Connection string format:"
echo "   DATABASE_HOST=postgresql://user:password@localhost:5432/letterly"
echo ""
echo "   🏠 Local development:"
echo "   DATABASE_HOST=localhost"
echo "   DATABASE_USER=postgres"
echo "   DATABASE_PASSWORD=postgres"
echo "" 