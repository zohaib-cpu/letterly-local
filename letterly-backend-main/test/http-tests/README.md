# Letterly Backend HTTP Test Files

This directory contains comprehensive HTTP test files for manual and automated testing of the Letterly backend API, with special focus on assignment-related endpoints that use `assignment.service.ts`.

## Files Overview

### 1. `letterly-api-test.http` (Basic/General Testing)
- **Purpose**: General API endpoint testing with basic authentication and common endpoints
- **Coverage**: Dashboard, user profile, statistics, search, and basic assignment endpoints
- **Use Case**: General API health checks and basic functionality testing

### 2. `letterly-api-assignments.http` (Comprehensive Assignment Testing)
- **Purpose**: Complete coverage of all endpoints that use `assignment.service.ts`
- **Coverage**: 50+ test cases covering all assignment-related endpoints
- **Sections**:
  - Direct Assignment Endpoints (Global Controller)
  - Direct Assignment Endpoints (Class-Specific Controller)
  - Indirect Endpoints (Dashboard, Filters, Search)
  - Error Testing
  - Performance Testing

### 3. `letterly-api-admin-coach-view.http` (⭐ Focused Admin Coach View Testing)
- **Purpose**: Deep testing of the admin coach view endpoint (main focus area)
- **Coverage**: 55+ test cases specifically for `/assignments/admin/coach-view`
- **Test Categories**:
  - Basic functionality
  - Individual filters (coach, student, status, program, class, date, search)
  - Filter combinations
  - Pagination scenarios
  - Error handling
  - Authorization testing
  - Performance testing
  - Real-world scenarios

## Prerequisites

### 1. Environment Setup
- Backend server running on configured baseUrl (see environment files)
- Organization: configured per environment
- **Credentials**: Stored securely in `http-client.private.env.json` (gitignored)
- **Configuration**: Public settings in `http-client.env.json`

**⚠️ SECURITY**: Never commit credentials to version control. Use environment files!

📖 **See `ENVIRONMENT-SETUP.md` for detailed setup instructions.**

### 2. VS Code Extensions
- **REST Client** extension by Huachao Mao
- This allows you to run HTTP requests directly from VS Code

### 3. Alternative Tools
- **Postman**: Import the HTTP files as collections
- **Insomnia**: Can parse REST Client format
- **curl**: Convert requests to curl commands

## Usage Instructions

### Running Tests in VS Code (REST Client)

1. **Open any `.http` file** in VS Code
2. **Click "Send Request"** above any HTTP request
3. **View response** in the right panel
4. **Variables are automatically resolved** from the login response

### Test Execution Flow

```
1. Run Authentication Request First
   └── POST /test/auth/login/username-password
   
2. JWT Token is Automatically Extracted
   └── @jwtToken = {{login.response.body.AccessToken}}
   
3. Run Any Protected Endpoint Test
   └── Uses: Authorization: Bearer {{jwtToken}}
```

### Key Variables

Variables are now loaded from environment files for security:

```http
### Loaded from http-client.env.json and http-client.private.env.json
@baseUrl = {{baseUrl}}
@organization = {{organization}}
@username = {{username}}
@password = {{password}}
@contentType = {{contentType}}
@jwtToken = {{login.response.body.AccessToken}}
```

**Setup**: Select environment (dev/staging/production) in VS Code REST Client status bar.

## Test Categories

### ✅ Assignment Service Endpoints Coverage

#### Direct Usage (assignment.service.ts methods):
- `findAllForStudentV2()` - Student assignments
- `findAllForStudentMenu()` - Student menu
- `findDetailsForStudent()` - Student assignment details
- `findAllForCoach()` - Coach assignments
- `findAll()` - Admin assignments
- `findAllForAdminCoachView()` - ⭐ **Main focus area**
- `findAllByStatus()` - Assignments by status
- `findAllForStudentGroupDaily()` - Student group daily
- `findAllForCoachGroupDaily()` - Coach group daily
- `create()` - Create assignment
- `clone()` - Clone assignment
- `adminUpdate()` - Update assignment
- `remove()` - Delete assignment
- `update()` - Student update
- `markAsComplete()` - Mark complete
- `reset()` - Reset assignment
- `uploadAssignmentDocuments()` - File upload

#### Indirect Usage (via other services):
- **Dashboard**: `getAssignmentsCount()`, `findAllForStudentV2()`
- **Filters**: `findAllForCoach()` via FiltersService
- **Dynamic Filters**: `findAllForFilters()`, `findAllDataForCoachDynamicFilters()`
- **Search**: `searchQueryForAssignments()` via SearchService

## Admin Coach View Endpoint (Main Focus)

### Endpoint
```
GET /{organization}/assignments/admin/coach-view
```

### Available Filters
- `coachId` - Filter by coach
- `studentId` - Filter by student
- `status` - Assignment status (NOT_STARTED, IN_PROGRESS, PENDING_REVIEW, COMPLETED, OVERDUE)
- `programId` - Filter by program
- `classId` - Filter by class
- `dateFrom` - Start date filter
- `dateTo` - End date filter
- `search` - Text search in assignments
- `page` - Pagination page number
- `take` - Number of records per page
- `order` - Sort order (ASC, DESC)

### Test Scenarios Covered
1. **Basic Tests**: No filters, pagination, sorting
2. **Individual Filters**: Each filter tested separately
3. **Filter Combinations**: Multiple filters combined
4. **Edge Cases**: Invalid parameters, boundary conditions
5. **Performance Tests**: Large page sizes, complex queries
6. **Real-world Scenarios**: Common admin use cases

## Expected Response Formats

### Paginated Responses
```json
{
  "data": [
    {
      "id": "assignment-id",
      "title": "Assignment Title",
      "status": "IN_PROGRESS",
      "student": { "id": "...", "name": "..." },
      "coach": { "id": "...", "name": "..." },
      "program": { "id": "...", "name": "..." },
      "class": { "id": "...", "name": "..." },
      "dueDate": "2024-12-31T23:59:59.999Z",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "meta": {
    "total": 100,
    "page": 1,
    "take": 10,
    "totalPages": 10,
    "hasNext": true,
    "hasPrevious": false
  }
}
```

### Error Responses
```json
{
  "message": "Error description",
  "error": "Error Type",
  "statusCode": 400
}
```

## Common Status Codes

- `200` - Success
- `400` - Bad Request (invalid parameters)
- `401` - Unauthorized (invalid/missing JWT token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found (resource doesn't exist)
- `500` - Internal Server Error

## Testing Best Practices

### 1. Order of Testing
1. Start with authentication
2. Test basic functionality
3. Test individual filters
4. Test filter combinations
5. Test error conditions
6. Test performance scenarios

### 2. Data Requirements
- Ensure test data exists in the database
- Use valid IDs for coaches, students, programs, classes
- Create assignments with different statuses for comprehensive testing

### 3. Error Testing
- Test with invalid tokens
- Test with non-existent IDs
- Test with invalid parameter formats
- Test boundary conditions

### 4. Performance Testing
- Test with large page sizes
- Test with complex filter combinations
- Monitor response times

## Automation Integration

These HTTP files can be integrated with automated testing tools:

### Newman (Postman CLI)
```bash
newman run letterly-api-assignments.http
```

### Custom Scripts
The HTTP format can be parsed and converted to automated test scripts in various languages:
- JavaScript/TypeScript (Jest, Mocha)
- Python (pytest, requests)
- Java (RestAssured)
- C# (RestSharp)

## Troubleshooting

### Common Issues

1. **401 Unauthorized**
   - Check if JWT token is valid
   - Re-run authentication request
   - Verify token extraction

2. **404 Not Found**
   - Verify endpoint URLs
   - Check if resources exist in database
   - Ensure correct organization parameter

3. **500 Internal Server Error**
   - Check server logs
   - Verify database connectivity
   - Check for missing dependencies

### Debug Tips

1. **Check Variables**: Hover over variables in VS Code to see resolved values
2. **Response Inspection**: Examine full response headers and body
3. **Network Tab**: Use browser dev tools for detailed request/response analysis
4. **Server Logs**: Monitor backend logs for detailed error information

## Contributing

When adding new endpoints or modifying existing ones:

1. **Update corresponding HTTP file**
2. **Add comprehensive test cases**
3. **Document expected responses**
4. **Test error conditions**
5. **Update this README**

## Notes

- ⭐ indicates endpoints that are main focus areas
- All endpoints using `assignment.service.ts` are covered
- Tests are designed for both manual and automated execution
- Real-world usage scenarios are included for practical testing 