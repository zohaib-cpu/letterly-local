# 🧪 Filter Testing Guide

## 🎯 HTTP Files Updated & Ready!

The HTTP test files have been updated to use secure environment variables and match the current filter implementation with proper authentication.

**🔒 Security Update**: All HTTP files now use environment variables instead of hardcoded credentials!

## 📁 Files Available:
- `test/http-tests/letterly-api-admin-coach-view.http` - **Main filter testing file**
- `test/http-tests/letterly-api-test.http` - Basic authentication & endpoints

## 🚀 How to Test:

### 1. **Open in VS Code/IntelliJ**
```
Open: Backend/test/http-tests/letterly-api-admin-coach-view.http
```

### 2. **Environment Setup & Authentication**

**First, configure environment variables:**
1. Select environment in VS Code REST Client status bar: `dev` | `staging` | `production`
2. Credentials are loaded from `http-client.private.env.json` (gitignored)
3. Configuration loaded from `http-client.env.json`

**Then run authentication:**
```http
# Run this request first (line 15):
POST {{baseUrl}}/{{organization}}/auth/login/username-password
```
- Uses: `{{username}}` / `{{password}}` from environment files
- JWT token is auto-extracted to `@jwtToken` variable

📖 **See `test/http-tests/ENVIRONMENT-SETUP.md` for detailed setup instructions.**

### 3. **Test Your Exact Filter Cases**

#### ⭐ **Test #16 - Your Exact Frontend Case:**
```http
GET {{baseUrl}}/{{organization}}/assignments/admin/coach-view?page=1&assignmentType=%5B%221%22%5D&coach=%5B%2219%22%5D
```

#### ⭐ **Test #17 - Complex Status & Date Filter:**
```http
GET {{baseUrl}}/{{organization}}/assignments/admin/coach-view?assignmentType=%5B%221%22%5D&page=1&assignmentStatus=%5B%221%22%2C%223%22%2C%225%22%2C%227%22%2C%229%22%2C%2211%22%2C%2213%22%5D&dueDateFrom=2025-07-15T00%3A00%3A00.000-04%3A00&dueDateTo=2025-07-01T23%3A59%3A59.000-04%3A00
```

## 🔍 **What to Watch For:**

### Backend Console Logs:
```
🔍 [DEBUG] Admin Coach View Endpoint Called!
📋 [DEBUG] Received filters: {
  assignmentType: ["1"],
  coach: ["19"],
  assignmentStatus: undefined,
  page: 1
}
🔧 [DEBUG] Processing filters in service: { assignmentType: ["1"], coach: ["19"] }
🔍 [DEBUG] Generated SQL: ... WHERE assignment.assignmentTypeId IN ($1) AND (classCoach.id IN ($2) OR topicCoach.id IN ($3))
🎯 [DEBUG] SQL Parameters: { "1": "1", "2": "19", "3": "19" }
📊 [DEBUG] Results summary: { totalResults: X, currentPageResults: Y, hasFilters: true }
```

### HTTP Response:
```json
{
  "data": [
    {
      "id": "assignment-id",
      "assignmentStatus": { "id": 1, "name": "..." },
      "coach": { "id": 19, "name": "..." },
      "assignmentType": { "id": 1, "name": "..." },
      ...
    }
  ],
  "meta": {
    "itemCount": 5,
    "totalPages": 1,
    "hasNext": false,
    "hasPrevious": false
  }
}
```

## ✅ **Test Results Expected:**

- **✅ No Auth Errors** - JWT token working
- **✅ Debug Logs Appear** - Filter processing visible
- **✅ SQL Shows Filters** - WHERE clauses include your filters
- **✅ Results Are Filtered** - itemCount changes with filters
- **✅ Response Structure** - Matches expected format

## 🚨 **If No Debug Logs:**
1. Check if backend process is running: `npm run start:dev`
2. **Verify environment setup**: Ensure you've selected the correct environment (dev/staging/production)
3. **Check credentials**: Verify `http-client.private.env.json` has correct username/password
4. Verify JWT token in HTTP client
5. Check organization exists in selected environment
6. Verify user credentials work for the selected environment

## 🎯 **Filter Parameters Reference:**

| Filter | Example | URL Encoded |
|--------|---------|-------------|
| assignmentType | `["1"]` | `%5B%221%22%5D` |
| coach | `["19"]` | `%5B%2219%22%5D` |
| student | `["456"]` | `%5B%22456%22%5D` |
| assignmentStatus | `["1","3","5"]` | `%5B%221%22%2C%223%22%2C%225%22%5D` |
| classTopic | `["101"]` | `%5B%22101%22%5D` |

---

**🎉 Happy Testing!** The filters should now work perfectly with proper authentication and debug visibility.