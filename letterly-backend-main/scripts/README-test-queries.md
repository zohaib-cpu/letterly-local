# Sample Query Test Script

This script tests all the sample queries used in the admin database query interface to ensure they work correctly with the database.

## Usage

### Prerequisites

1. Make sure you have a PostgreSQL database running
2. Ensure the database has the correct schema and data
3. Install dependencies: `npm install`

### Running the Tests

```bash
# Run from the backend directory
npm run test:queries
```

### Environment Variables

The script uses the following environment variables (with defaults):

- `DATABASE_HOST` (default: localhost)
- `DATABASE_PORT` (default: 5432)
- `DATABASE_NAME` (default: letterly)
- `DATABASE_USER` (default: postgres)
- `DATABASE_PASSWORD` (default: password)

You can set these in your environment or create a `.env` file:

```bash
export DATABASE_HOST=your-db-host
export DATABASE_PORT=5432
export DATABASE_NAME=letterly
export DATABASE_USER=your-username
export DATABASE_PASSWORD=your-password
```

### What the Script Tests

The script tests queries from these categories:

1. **Database** - Basic database info and schema queries
2. **Users** - User-related queries and statistics
3. **Organizations** - Organization data and categories
4. **Assignments** - Assignment queries with joins
5. **Classes** - Class-related queries
6. **Documents** - Document queries and types
7. **Analytics** - Performance and activity queries
8. **System** - System health and statistics

### Output

The script provides:

- ✅ **Real-time feedback** for each query test
- 📊 **Summary statistics** (passed/failed counts, success rate)
- ❌ **Detailed error information** for failed queries
- 💾 **JSON results file** saved to `scripts/test-results.json`

### Example Output

```
🚀 Starting Sample Query Tests
================================
🔌 Connecting to database...
✅ Connected successfully!

📊 Testing 20 sample queries...

🧪 Testing: Database version
📝 Query: SELECT version();
✅ PASSED - 1 rows returned in 15ms

🧪 Testing: All users
📝 Query: SELECT u.id, u."firstName", u."lastName", u.email, u."userTypeId", u."organizationId", u."createdAt"...
✅ PASSED - 150 rows returned in 45ms

...

📈 TEST SUMMARY
================
✅ Passed: 18
❌ Failed: 2
📊 Total: 20
🎯 Success Rate: 90.0%

💾 Results saved to: /path/to/scripts/test-results.json
```

### Troubleshooting

**Connection Issues:**
- Verify database credentials
- Check if PostgreSQL is running
- Ensure the database exists

**Query Failures:**
- Check if tables exist in the database
- Verify column names match the schema
- Ensure data exists for the queries to return results

**Permission Issues:**
- Make sure the database user has SELECT permissions
- Check if the user can access the public schema

### Integration with CI/CD

This script can be integrated into your CI/CD pipeline to ensure sample queries remain valid:

```yaml
# Example GitHub Actions step
- name: Test Sample Queries
  run: npm run test:queries
  env:
    DATABASE_HOST: ${{ secrets.DATABASE_HOST }}
    DATABASE_PORT: ${{ secrets.DATABASE_PORT }}
    DATABASE_NAME: ${{ secrets.DATABASE_NAME }}
    DATABASE_USER: ${{ secrets.DATABASE_USER }}
    DATABASE_PASSWORD: ${{ secrets.DATABASE_PASSWORD }}
```

### Updating the Script

When you add new sample queries to the frontend, update the `sampleQueries` object in `test-sample-queries.js` to include them in the test suite.
