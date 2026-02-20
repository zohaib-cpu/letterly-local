# Playwright E2E Tests for Letterly

This directory contains end-to-end tests for the Letterly application using Playwright. The tests focus on admin functionality for managing students and coaches across classes and assignments.

## Test Structure

### Configuration
- **`config/users.ts`** - Test user credentials and configuration
- **`playwright.config.ts`** - Playwright configuration (in project root)

### Helper Utilities
- **`helpers/test-utils.ts`** - Common test utilities including:
  - Date-based naming functions (e2eMMDDHHMM format)
  - Login helpers
  - Form interaction utilities
  - Success message verification

### Test Suites

#### Authentication Tests (`auth/admin-auth.spec.ts`)
- Admin login with valid credentials
- Invalid credential rejection
- Session persistence
- Navigation to admin sections
- Logout functionality

#### Student Management Tests (`admin/student-management.spec.ts`)
- Create new students
- Add students to classes
- Add students to assignments
- Bulk operations for multiple students
- Edit student information
- Remove students from classes

#### Coach Management Tests (`admin/coach-management.spec.ts`)
- Create new coaches
- Assign coaches to classes
- Assign coaches to supervise assignments
- Bulk coach assignments
- Edit coach information
- Remove coaches from classes
- Set coach permissions and roles
- View coach activity and statistics

## Test Data Naming Convention

All test records use the naming format `<prefix>e2eMMDDHHMM` where:
- `prefix` - Descriptive name (e.g., "TestStudent", "NewClass")
- `e2e` - Indicates this is an e2e test record
- `MMDD` - Month and day (e.g., "1129" for November 29)
- `HHMM` - Hour and minute (e.g., "1430" for 2:30 PM)

Example: `TestStudente2e11291430` for a test student created on November 29 at 2:30 PM.

## User Configuration

The tests use the following admin user by default:
- **Email**: harrisonadmin@letterly.com
- **Password**: Test123!
- **Role**: admin

Additional test users can be configured in `config/users.ts`.

## Running Tests

### Prerequisites
1. Ensure the frontend development server is running on `localhost:3000`
2. Backend services should be available and properly configured

### Available Commands

```bash
# Run all tests
yarn test:e2e
yarn playwright:test

# Run tests with UI (interactive mode)
yarn test:e2e:ui
yarn playwright:test:ui

# Run tests in headed mode (see browser)
yarn playwright:test:headed

# Debug tests
yarn playwright:test:debug

# Generate test code
yarn playwright:codegen

# View test reports
yarn playwright:report
```

### Running Specific Tests

```bash
# Run only authentication tests
npx playwright test auth/admin-auth.spec.ts

# Run only student management tests
npx playwright test admin/student-management.spec.ts

# Run only coach management tests
npx playwright test admin/coach-management.spec.ts

# Run with specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Test Development

### Adding New Tests
1. Create test files in the appropriate directory (`auth/` or `admin/`)
2. Import required utilities from `helpers/test-utils.ts`
3. Use the established patterns for test data generation
4. Follow the naming conventions for test records

### Test Utilities
The `test-utils.ts` file provides several helper functions:

```typescript
// Generate test names with date suffix
const testName = generateTestName('Student'); // StudentE2e11291430

// Generate test user data
const testUser = generateTestUser('student', 'NewStudent');

// Login as a user
await loginAs(page, user.email, user.password);

// Navigate to admin section
await navigateToAdmin(page);

// Fill form fields (tries multiple selectors)
await fillField(page, 'firstName', 'John');

// Click buttons (tries multiple selectors)
await clickButton(page, 'Save');

// Verify success messages
await verifySuccessMessage(page, 'Student created successfully');
```

### Debugging Tests
- Use `yarn playwright:test:debug` to run tests in debug mode
- Use `page.pause()` in test code to pause execution
- Use `yarn playwright:test:headed` to see browser interactions
- Check test screenshots and videos in `test-results/` directory

## CI/CD Integration

The tests are configured to run in CI environments with:
- Retries on failure (2 retries in CI)
- Parallel execution disabled in CI for stability
- HTML reports generated for test results

## Troubleshooting

### Common Issues
1. **Tests timing out**: Increase timeouts in `playwright.config.ts`
2. **Elements not found**: Update selectors in test files or `test-utils.ts`
3. **Login failures**: Verify user credentials in `config/users.ts`
4. **Server not running**: Ensure frontend dev server is running on port 3000

### Debugging Steps
1. Run tests in headed mode to see what's happening
2. Check browser developer tools for errors
3. Verify test data is being created correctly
4. Check network requests for API failures

## Contributing

When adding new tests:
1. Follow the existing patterns and structure
2. Use descriptive test names
3. Include proper cleanup when needed
4. Update this README if adding new test categories
5. Ensure tests are independent and can run in any order
