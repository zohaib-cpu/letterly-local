# Viral Loops Service

A NestJS service implementation for integrating with the Viral Loops API, featuring a mock service for development and testing environments.

## Overview

This module provides integration with the Viral Loops referral platform, allowing users to:
- Create and manage campaign participants
- Track referrals and conversions
- Process webhooks from Viral Loops
- Mock API calls in development/test environments

## Architecture

### Service Structure

```
src/viral-loops/
├── services/
│   ├── viral-loops-base.service.ts      # Abstract base class
│   ├── viral-loops.service.ts           # Production service (real API calls)
│   ├── viral-loops-mock.service.ts      # Mock service (test/dev environments)
│   ├── viral-loops.service.spec.ts      # Production service tests
│   └── viral-loops-mock.service.spec.ts # Mock service tests
├── viral-loops.module.ts                # Module with conditional provider
├── viral-loops.module.spec.ts           # Module tests
├── entities/viral-loops.entity.ts       # Database entity
├── controllers/                         # API controllers
└── README.md                            # This documentation
```

### Conditional Service Selection

The module automatically selects the appropriate service implementation based on the `VIRAL_LOOPS_API_TOKEN` environment variable:

- **Mock Service**: Used when `VIRAL_LOOPS_API_TOKEN` is `"test"` or `"dev"` (case-insensitive)
- **Real Service**: Used for all other token values

## Configuration

### Environment Variables

```bash
# Required for both services
VIRAL_LOOPS_API_TOKEN=your-api-token-here
VIRAL_LOOPS_CAMPAIGN_ID=your-campaign-id-here

# For mock service (development/testing)
VIRAL_LOOPS_API_TOKEN=test
# or
VIRAL_LOOPS_API_TOKEN=dev
```

### Module Integration

```typescript
import { ViralLoopsModule } from './viral-loops/viral-loops.module';

@Module({
  imports: [ViralLoopsModule],
  // ...
})
export class AppModule {}
```

## Service Usage

### Injection

```typescript
import { ViralLoopsService } from './viral-loops/services/viral-loops.service';

@Injectable()
export class UserService {
  constructor(
    private readonly viralLoopsService: ViralLoopsService,
  ) {}
}
```

### Available Methods

#### `getCampaignParticipant(email, firstName?, lastName?, failOnNotFound?)`
Retrieves or creates a campaign participant.

```typescript
const participant = await this.viralLoopsService.getCampaignParticipant(
  'user@example.com',
  'John',
  'Doe'
);
// Returns: { referralCode: 'abc123', email: 'user@example.com', ... }
```

#### `createCampaignParticipant(email, firstName?, lastName?)`
Creates a new campaign participant.

```typescript
const newParticipant = await this.viralLoopsService.createCampaignParticipant(
  'user@example.com',
  'John',
  'Doe'
);
```

#### `getParticipantReferrer(email)`
Gets the referrer information for a participant.

```typescript
const referrer = await this.viralLoopsService.getParticipantReferrer(
  'user@example.com'
);
// Returns: { referrerEmail: 'referrer@example.com', referralCode: 'ref123' }
```

#### `isViralLoopsPurchaser(email)`
Checks if an email has made a purchase through viral loops.

```typescript
const isPurchaser = await this.viralLoopsService.isViralLoopsPurchaser(
  'user@example.com'
);
// Returns: boolean
```

#### `addSuccessfulReferral(email)`
Records a successful referral conversion.

```typescript
await this.viralLoopsService.addSuccessfulReferral('user@example.com');
```

#### `handleWebhook(request)`
Processes incoming webhooks from Viral Loops.

```typescript
await this.viralLoopsService.handleWebhook(req);
```

## Mock Service Behavior

When using the mock service (`VIRAL_LOOPS_API_TOKEN=test` or `dev`):

### Mock Data Generation
- **Referral Codes**: Generated as `mock-{emailPrefix}-{timestamp}`
- **Participants**: Returns provided data with mock referral code
- **Referrers**: Always returns `null` values
- **Purchaser Status**: Always returns `false`

### Mock Responses
```typescript
// getCampaignParticipant response
{
  referralCode: 'mock-user-1640995200000',
  email: 'user@example.com',
  firstName: 'John',
  lastName: 'Doe'
}

// getParticipantReferrer response  
{
  referrerEmail: null,
  referralCode: null
}
```

### Logging
The mock service logs all method calls at `log` level:
```
[ViralLoopsMockService] ViralLoops Mock Service initialized - API calls will be mocked
[ViralLoopsMockService] Mock: getCampaignParticipant called for user@example.com
[ViralLoopsMockService] Mock: addSuccessfulReferral called for user@example.com
```

## Testing

### Test Coverage

The test suite includes **32 tests** across **3 test files**:

#### Mock Service Tests (`viral-loops-mock.service.spec.ts`)
- ✅ Service initialization and logging
- ✅ All method implementations with mock data
- ✅ Input validation (empty email errors)
- ✅ Unique referral code generation
- ✅ Webhook handling (no-op behavior)

#### Real Service Tests (`viral-loops.service.spec.ts`)
- ✅ Environment variable validation
- ✅ Service initialization
- ✅ Input validation for all methods
- ✅ Repository interactions
- ✅ Webhook data processing
- ✅ Error handling

#### Module Tests (`viral-loops.module.spec.ts`)
- ✅ Conditional service provider selection
- ✅ Service instantiation verification
- ✅ Environment-based logic validation

### Running Tests

```bash
# Run all viral loops tests
npm test -- --testPathPattern="viral-loops.*\.spec\.ts"

# Run specific test files
npm test src/viral-loops/services/viral-loops-mock.service.spec.ts
npm test src/viral-loops/services/viral-loops.service.spec.ts
npm test src/viral-loops/viral-loops.module.spec.ts
```

### Test Philosophy

The tests follow these principles:
- **Mock Service**: Focuses on data validation and mock behavior
- **Real Service**: Emphasizes input validation and core logic
- **Module**: Validates conditional provider selection
- **Simplified Approach**: Avoids complex HTTP mocking for reliability

## Development Workflow

### Local Development
```bash
# Use mock service
VIRAL_LOOPS_API_TOKEN=dev npm run start:dev

# Check logs for mock confirmation
# You should see: "ViralLoops Mock Service initialized - API calls will be mocked"
```

### Testing Environment
```bash
# Use mock service in tests
VIRAL_LOOPS_API_TOKEN=test npm test
```

### Production Environment
```bash
# Use real service
VIRAL_LOOPS_API_TOKEN=your-production-token npm run start:prod
```

## Error Handling

### Common Errors (Both Services)

#### `BadRequestException: Email is required`
- **Cause**: Empty or null email provided to service methods
- **Solution**: Ensure all email parameters are valid strings
- **Services**: Both real and mock services validate email input

#### `InternalServerErrorException: Viral Loops API token is not set`
- **Cause**: Missing `VIRAL_LOOPS_API_TOKEN` environment variable (real service only)
- **Solution**: Set the environment variable

#### `InternalServerErrorException: Viral Loops campaign ID is not set`  
- **Cause**: Missing `VIRAL_LOOPS_CAMPAIGN_ID` environment variable (real service only)
- **Solution**: Set the environment variable

### Service-Specific Error Handling

#### Real Service (`ViralLoopsService`)

**API Method Error Handling:**
- **Input Validation**: Throws `BadRequestException` for missing email
- **404 Errors**: Automatically creates participants when not found (smart fallback)
- **API Failures**: Logs detailed error information and re-throws as `InternalServerErrorException`
- **Network Errors**: Includes response status, API messages, and context

**Error Logging Strategy:**
```typescript
// Detailed error logging with context
this.logger.error(
  `Error getting campaign participant for email: ${email}, status: ${err.response?.status}, message: ${errorMessage}`
);
```

**Webhook Error Handling:**
- **Database Failures**: Logs errors but continues processing (graceful degradation)
- **Missing Data**: Uses fallback values (`'- unknown -'`) rather than failing
- **Processing**: Never throws exceptions during webhook processing

**Referral Conversion Errors:**
- **API Failures**: Logs errors but does not throw (non-blocking)
- **Silent Failures**: Allows application to continue even if referral tracking fails

#### Mock Service (`ViralLoopsMockService`)

**Simplified Error Handling:**
- **Input Validation**: Same `BadRequestException` for missing email
- **No API Errors**: Cannot have network/API failures since no external calls are made
- **No Database Errors**: Webhook processing is a no-op
- **No Initialization Errors**: No environment variable dependencies

**Error Logging Strategy:**
```typescript
// Simple method call logging
this.logger.log(`Mock: getCampaignParticipant called for ${email}`);
```

**Webhook Handling:**
- **No Database Operations**: Webhook data is never persisted
- **No Error Recovery**: Simply logs the call and returns

### Error Handling Comparison

| Scenario | Real Service | Mock Service |
|----------|-------------|--------------|
| **Email Validation** | `BadRequestException` | `BadRequestException` |
| **API Failures** | Detailed logging + `InternalServerErrorException` | N/A (no API calls) |
| **404 Not Found** | Auto-create participant | N/A (always returns mock data) |
| **Webhook Failures** | Log error, continue processing | N/A (no-op) |
| **Network Issues** | Comprehensive error context | N/A (no network calls) |
| **Environment Issues** | Throws during initialization | No environment dependencies |
| **Referral Tracking** | Non-blocking error logging | No-op (no failures possible) |

### Development vs Production Error Behavior

#### Development/Testing (Mock Service)
- **Predictable**: No external API failures
- **Fast Feedback**: Immediate responses, no network timeouts
- **Isolated**: Application logic testing without API dependencies
- **Simple Debugging**: Only input validation errors possible

#### Production (Real Service)
- **Resilient**: Graceful handling of API failures
- **Informative**: Detailed error logging for troubleshooting
- **Fallback Behavior**: Auto-creation of missing participants
- **Non-Blocking**: Webhook and referral errors don't break user flows

### Best Practices for Error Handling

#### When Using Real Service
```typescript
try {
  const participant = await this.viralLoopsService.getCampaignParticipant(email);
} catch (error) {
  if (error instanceof BadRequestException) {
    // Handle validation errors - user input issue
    return { error: 'Invalid email provided' };
  } else {
    // Handle service errors - log and provide fallback
    this.logger.error('Viral loops service unavailable', error);
    return { participant: null, source: 'fallback' };
  }
}
```

#### When Using Mock Service
```typescript
try {
  const participant = await this.viralLoopsService.getCampaignParticipant(email);
  // Mock service will always return data (no API failures)
} catch (error) {
  // Only possible error is BadRequestException for invalid input
  return { error: 'Email is required' };
}
```

## Best Practices

### Environment Management
```typescript
// Good: Check which service is active
if (process.env.VIRAL_LOOPS_API_TOKEN?.toLowerCase() === 'test') {
  // Mock service behavior
} else {
  // Real service behavior
}
```

### Error Handling
```typescript
try {
  await this.viralLoopsService.getCampaignParticipant(email);
} catch (error) {
  if (error instanceof BadRequestException) {
    // Handle validation errors
  } else {
    // Handle service errors
  }
}
```

### Logging
The services provide different log levels:
- **Mock Service**: `warn` for initialization, `log` for method calls
- **Real Service**: `log` for initialization, `error` for failures

## Migration Guide

### From Previous Implementation
If migrating from a previous viral loops implementation:

1. **Update imports**:
   ```typescript
   // Old
   import { ViralLoopsService } from './old-path';
   
   // New
   import { ViralLoopsService } from './viral-loops/services/viral-loops.service';
   ```

2. **Environment variables**: Ensure `VIRAL_LOOPS_API_TOKEN` and `VIRAL_LOOPS_CAMPAIGN_ID` are set

3. **Method signatures**: Check that method calls match the new interface

4. **Testing**: Use `VIRAL_LOOPS_API_TOKEN=test` for test environments

### Adding New Methods

To extend the service:

1. Add method to `ViralLoopsBaseService`
2. Implement in both `ViralLoopsService` and `ViralLoopsMockService`  
3. Add tests for both implementations

## Contributing

### Code Standards
- Follow existing TypeScript and NestJS patterns
- Maintain test coverage for all new functionality
- Use proper error handling and logging
- Document environment variables and configuration

### Pull Request Requirements
- All tests must pass (`npm test`)
- Both real and mock services must be updated
- Documentation updates for new features
- Proper commit message formatting

## Support

For issues related to:
- **Viral Loops API**: Check the official Viral Loops documentation
- **Service Implementation**: Review this README and test files
- **Environment Setup**: Verify all required environment variables are set
- **Testing**: Ensure test environment uses mock service (`VIRAL_LOOPS_API_TOKEN=test`)

---

*Created: July 2025* 