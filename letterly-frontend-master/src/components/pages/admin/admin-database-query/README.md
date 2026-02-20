# Admin Database Query Component

A Drizzle Studio-like database management interface for the Letterly platform, built with React and TypeScript.

## Overview

This component provides a comprehensive database query interface that allows administrators to:
- Execute SQL queries against the application database
- Explore database schema and relationships
- View query results with export capabilities
- Manage query history and favorites
- Access sample queries for common operations

## Features

### Core Functionality
- **SQL Query Editor**: Monaco Editor with syntax highlighting and auto-completion
- **Schema Explorer**: Visual table browser with column details and relationships
- **Query Execution**: Secure query execution with parameter binding
- **Results Display**: Tabular results with sorting, pagination, and export options
- **Query History**: Persistent query history with execution metrics

### Security Features
- **JWT Authentication**: Secure access with token-based authentication
- **Query Validation**: Dangerous query detection and blocking
- **Parameter Binding**: SQL injection prevention through parameterized queries
- **Row Limits**: Automatic row limiting to prevent performance issues
- **Execution Timeouts**: Query timeout protection

### User Experience
- **Responsive Design**: Mobile-friendly interface with collapsible sidebar
- **Real-time Feedback**: Loading states, error handling, and success notifications
- **Keyboard Shortcuts**: Ctrl+Enter to execute queries
- **Export Options**: CSV and JSON export functionality
- **Search & Filter**: Table and column search capabilities

## File Structure

```
admin-database-query/
├── admin-database-query.tsx    # Main component
├── types.ts                    # TypeScript type definitions
├── constants.ts                # Constants and sample queries
├── api-client.ts              # API client for SQL endpoints
├── hooks/
│   ├── use-sql-query.ts       # Query management hook
│   └── use-schema.ts          # Schema management hook
├── utils/
│   └── query-utils.ts         # Utility functions
├── index.ts                   # Main exports
└── README.md                  # This file
```

## Usage

### Basic Implementation

```tsx
import { AdminDatabaseQuery } from '@/components/pages/admin/admin-database-query';

function MyPage() {
  return <AdminDatabaseQuery />;
}
```

### Next.js Page Route

```tsx
// app/[organization]/admin/database-query/page.tsx
import { AdminDatabaseQuery } from '@/components/pages/admin/admin-database-query'

export default function DatabaseQueryPage() {
  return <AdminDatabaseQuery />
}
```

### With Custom API Client

```tsx
import { AdminDatabaseQuery, SQLApiClient } from '@/components/pages/admin/admin-database-query';

function MyPage() {
  const apiClient = new SQLApiClient(organization);
  return <AdminDatabaseQuery />;
}
```

### Using Hooks Individually

```tsx
import { useSQLQuery, useSchema, SQLApiClient } from '@/components/pages/admin/admin-database-query';

function CustomQueryInterface() {
  const apiClient = new SQLApiClient(process.env.NEXT_PUBLIC_API_URL);
  const { query, executeQuery, results, isLoading } = useSQLQuery({ apiClient });
  const { schema, loadSchema } = useSchema({ apiClient });
  
  // Your custom implementation
}
```

## API Integration

The component integrates with Next.js API proxy endpoints that forward requests to the backend:

- `POST /api/[organization]/sql/run` - Execute SQL queries
- `GET /api/[organization]/sql/schema` - Retrieve database schema

### Authentication

The component automatically uses the current user's session for authentication. The Next.js API routes handle:
- Session validation using `getSession()`
- Role-based authorization (ADMINISTRATOR or DEVELOPER roles required)
- Organization-scoped access control
- Automatic token forwarding to the backend

### Organization Context

The component automatically gets the organization from the URL parameters (`useParams`), ensuring:
- Multi-tenant security isolation
- Organization-scoped API calls
- Proper error handling for missing organization context

### Query Execution

Queries are executed with parameter binding to prevent SQL injection:

```tsx
// Simple query
await apiClient.executeQuery('SELECT * FROM users LIMIT 10');

// Parameterized query
await apiClient.executeQuery('SELECT * FROM users WHERE id = $1', [42]);
```

## Configuration

### Environment Variables

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001  # Backend API URL
```

### Constants

Key constants can be modified in `constants.ts`:

```typescript
export const QUERY_LIMITS = {
  MAX_ROWS: 1000,              // Maximum rows returned
  MAX_EXECUTION_TIME_MS: 30000, // Query timeout
  MAX_QUERY_LENGTH: 10000,     // Maximum query length
};
```

## Security Considerations

### Query Validation

The component includes several security measures:

1. **Dangerous Query Detection**: Blocks queries containing DROP, TRUNCATE, ALTER, etc.
2. **Parameter Binding**: All queries use parameterized statements
3. **Row Limits**: Prevents excessive data retrieval
4. **Execution Timeouts**: Prevents long-running queries
5. **Input Validation**: Validates query syntax and parameters

### Production Safety

- SQL endpoints are disabled in production environments
- All queries are logged for audit purposes
- User actions are tracked and monitored

## Sample Queries

The component includes several sample queries for common database operations:

- List all tables
- Get table structure
- Count records in table
- Find foreign key relationships
- Sample data from table
- Table statistics
- Find large tables
- Active connections

## Error Handling

The component provides comprehensive error handling:

- **Network Errors**: Automatic retry with exponential backoff
- **Authentication Errors**: Token refresh and re-authentication
- **Query Errors**: User-friendly error messages with context
- **Validation Errors**: Field-specific error highlighting

## Performance Optimization

- **Lazy Loading**: Schema and table data loaded on demand
- **Virtual Scrolling**: Large result sets handled efficiently
- **Caching**: Frequently accessed data cached locally
- **Debounced Search**: Prevents excessive API calls

## Browser Support

- Modern browsers with ES2020+ support
- Chrome 80+, Firefox 75+, Safari 13+, Edge 80+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Dependencies

- React 18+
- TypeScript 4.9+
- Tailwind CSS
- Lucide React (icons)
- React Hot Toast (notifications)
- Monaco Editor (code editor)

## Development

### Running Tests

```bash
npm test admin-database-query
```

### Building

```bash
npm run build
```

### Linting

```bash
npm run lint
```

## Contributing

When contributing to this component:

1. Follow the existing code style and patterns
2. Add TypeScript types for all new functionality
3. Include comprehensive error handling
4. Add tests for new features
5. Update documentation as needed

## License

This component is part of the Letterly platform and follows the same licensing terms.
