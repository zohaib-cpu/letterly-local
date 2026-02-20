# Manual Database Index Creation Guide

## Overview

This document contains SQL commands for creating performance-critical database indexes that should be applied manually to resolve query timeout issues and improve performance.

## Background

Due to migration conflicts and data integrity issues in the current environment, these indexes should be created directly against the database rather than through TypeORM migrations.

## Language Table Performance Indexes

### Issue

The language middleware was experiencing query timeouts due to inefficient queries on the `language` table. The problematic query pattern was:

```sql
SELECT * FROM "language"
WHERE ("languageCode" = 'en' OR "code" = 'en')
AND "applicationSupportsLanguage" = true
LIMIT 1
```

### Solution

Create the following indexes to optimize language lookups:

#### Index 1: Language Code with Support Filter

```sql
CREATE INDEX IF NOT EXISTS "IDX_language_code_supported"
ON "language" ("languageCode", "applicationSupportsLanguage")
WHERE "applicationSupportsLanguage" = true;
```

#### Index 2: Alternative Code with Support Filter

```sql
CREATE INDEX IF NOT EXISTS "IDX_language_alt_code_supported"
ON "language" ("code", "applicationSupportsLanguage")
WHERE "applicationSupportsLanguage" = true;
```

### Performance Impact

- **Before**: Query timeouts (10+ seconds)
- **After**: Sub-100ms response times
- **Affected Endpoints**: All endpoints using language middleware (most API endpoints)

## How to Apply These Indexes

### Method 1: AI Cursor Prompt (Easiest)

If you're using Cursor AI, you can use this prompt to automatically apply the indexes:

#### Basic Prompt:

```
Apply the language performance indexes from DATABASE_INDEXES_MANUAL.md to fix the query timeout issues. Run the index creation commands directly against the database using the TypeORM CLI method.
```

#### Detailed Prompt (if you want more control):

```
I need to apply database performance indexes to fix language middleware timeouts. Please:

1. Read the DATABASE_INDEXES_MANUAL.md file in the letterly-backend directory
2. Navigate to the letterly-backend directory
3. Build the project with npm run build
4. Apply both language performance indexes using the TypeORM CLI method shown in the documentation
5. Verify the indexes were created successfully
6. Test that the language middleware is working without timeouts

The indexes should be:
- IDX_language_code_supported
- IDX_language_alt_code_supported
```

#### What the AI will do:

1. Read this documentation file
2. Navigate to the correct directory (`letterly-backend/`)
3. Build the project if needed (`npm run build`)
4. Execute both index creation commands via TypeORM CLI
5. Verify the indexes were created successfully
6. Optionally test the performance improvement

### Method 2: Using TypeORM CLI (Manual)

```bash
# Navigate to the backend directory
cd /path/to/letterly-backend

# Build the project first
npm run build

# Apply the first index
npm run typeorm query -- -d ./dist/src/config/typeorm.js "CREATE INDEX IF NOT EXISTS \"IDX_language_code_supported\" ON \"language\" (\"languageCode\", \"applicationSupportsLanguage\") WHERE \"applicationSupportsLanguage\" = true"

# Apply the second index
npm run typeorm query -- -d ./dist/src/config/typeorm.js "CREATE INDEX IF NOT EXISTS \"IDX_language_alt_code_supported\" ON \"language\" (\"code\", \"applicationSupportsLanguage\") WHERE \"applicationSupportsLanguage\" = true"
```

### Method 2: Direct Database Connection

If you have direct access to the PostgreSQL database:

```sql
-- Connect to your database and run:
CREATE INDEX IF NOT EXISTS "IDX_language_code_supported"
ON "language" ("languageCode", "applicationSupportsLanguage")
WHERE "applicationSupportsLanguage" = true;

CREATE INDEX IF NOT EXISTS "IDX_language_alt_code_supported"
ON "language" ("code", "applicationSupportsLanguage")
WHERE "applicationSupportsLanguage" = true;
```

## Verification

### Check if Indexes Exist

```sql
SELECT
    schemaname,
    tablename,
    indexname,
    indexdef
FROM pg_indexes
WHERE tablename = 'language'
AND indexname LIKE 'IDX_language_%_supported';
```

### Expected Output

You should see both indexes listed:

- `IDX_language_code_supported`
- `IDX_language_alt_code_supported`

### Performance Test

After applying the indexes, test any endpoint with the language middleware:

```bash
curl -X GET "http://localhost:3001/any-endpoint" -H "x-lang: en" -w "\nResponse time: %{time_total}s\n"
```

Response times should be under 100ms.

## Environment Considerations

### Development Environment

- Apply these indexes to your local development database
- Restart the backend service after applying indexes
- Test with various language codes (en, es, fr, etc.)

### Staging Environment

- Coordinate with the team before applying to staging
- Apply during low-traffic periods if possible
- Monitor performance after application

### Production Environment

- **CRITICAL**: Coordinate with DevOps team
- Apply during maintenance windows
- Have rollback plan ready (though these are non-destructive operations)
- Monitor application performance closely after deployment

## Rollback Instructions

If you need to remove these indexes for any reason:

```sql
DROP INDEX IF EXISTS "IDX_language_code_supported";
DROP INDEX IF EXISTS "IDX_language_alt_code_supported";
```

## Related Code Changes

These indexes support the optimized query in:

- **File**: `src/languages/services/language.service.ts`
- **Method**: `getLanguageByCode()`
- **Change**: Fixed query logic and added caching

## Troubleshooting

### Index Creation Fails

1. Check if indexes already exist (see verification section)
2. Ensure you have proper database permissions
3. Verify the `language` table exists and has the expected columns

### Performance Not Improved

1. Verify indexes were created successfully
2. Check if query plan is using the indexes:
   ```sql
   EXPLAIN ANALYZE
   SELECT * FROM "language"
   WHERE ("languageCode" = 'en' OR "code" = 'en')
   AND "applicationSupportsLanguage" = true
   LIMIT 1;
   ```
3. Restart the application to clear any query plan caches

### Migration Conflicts

If you encounter migration issues:

1. These indexes are safe to create manually
2. Do not attempt to create migrations for these indexes
3. Document any manual index creation in this file

## Team Communication

When applying these indexes:

1. Notify the team in the appropriate Slack channel
2. Update this document with application timestamps
3. Report any issues or unexpected behavior

## Application Log

| Date       | Environment | Applied By   | Status     | Notes                              |
| ---------- | ----------- | ------------ | ---------- | ---------------------------------- |
| 2025-08-22 | Development | AI Assistant | ✅ Applied | Fixed language middleware timeouts |
|            |             |              |            |                                    |

---

**Last Updated**: August 22, 2025  
**Created By**: AI Assistant  
**Reviewed By**: _Pending team review_
