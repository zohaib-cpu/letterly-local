# User Subscription Management Scripts

These scripts help manage test user subscriptions for the "letterly" organization (ID: 85).

## Prerequisites

- Ensure your `.env` file contains the database connection settings:
  ```env
  DATABASE_HOST=your_db_host
  DATABASE_PORT=5432
  DATABASE_USER=your_db_user
  DATABASE_PASSWORD=your_db_password
  DATABASE_NAME=your_db_name
  ```

## Subscribe User Script

The `subscribe-user.ts` script subscribes the test student user (`jane.chen+student@letterly.io`) to the organization's subscription. A single subscription grants access to ALL subscription programs in the organization.

### Usage

```bash
# From the backend directory
npx ts-node scripts/subscribe-user.ts
```

### What it does

1. Finds the user by email (`jane.chen+student@letterly.io`)
2. Finds the organization "letterly" (ID: 85)
3. Finds ALL subscription programs in the organization (for informational purposes)
4. Finds or creates a subscription plan for the organization (prefers yearly, falls back to any available plan)
5. Creates ONE `user_subscription` record with:
   - `organizationId` (not `programId`) - grants access to ALL subscription programs
   - Status: `active`
   - Current period: Now to billing interval (1 year for yearly, 1 month for monthly)
   - No Stripe subscription ID (test subscription)

### Example Output

```
🔔 Subscribing user to organization subscription...
============================================================
✅ Database connection established

📧 Step 1: Finding user with email: jane.chen+student@letterly.io
   ✅ Found user:
      ID: 801
      Name: Jane Chen (student)

🏢 Step 2: Finding organization ID: 85
   ✅ Found organization:
      ID: 85
      Name: Letterly
      Short Name: letterly

📋 Step 3: Finding subscription programs in organization...
   ✅ Found 2 subscription program(s) in organization:
      1. ID: 69, Name: "Letterly Subscription Program", Cost: $0
      2. ID: 72, Name: "Sub Test 03", Cost: $0

   ℹ️  Note: A subscription grants access to ALL subscription programs in the organization.

💳 Step 4: Finding subscription plan for organization...
   ✅ Found subscription plan:
      Plan ID: 4
      Billing Interval: year
      Price: $299.99
      Trial Days: 7

✨ Step 6: Creating subscription...
   ✅ Subscription created successfully:
      Subscription ID: 11
      Status: active
      Period Start: Fri Dec 05 2025 23:47:34 GMT-0800
      Period End: Sat Dec 05 2026 23:47:34 GMT-0800

✅ User subscription created successfully!
   User now has access to all subscription content in organization "Letterly"
```

## Unsubscribe User Script

The `unsubscribe-user.ts` script **hard deletes** all subscription records for the test student user in the organization, completely removing them from the database.

### Usage

```bash
# From the backend directory
npx ts-node scripts/unsubscribe-user.ts
```

### What it does

1. Finds the user by email (`jane.chen+student@letterly.io`)
2. Finds the organization "letterly" (ID: 85)
3. Finds ALL subscriptions for the user in this organization (regardless of status)
4. **Hard deletes** all subscription records using `DELETE FROM user_subscription`
5. Verifies no subscription records remain

### Example Output

```
🔕 Unsubscribing user from organization subscription programs...
============================================================
✅ Database connection established

📧 Step 1: Finding user with email: jane.chen+student@letterly.io
   ✅ Found user:
      ID: 801
      Name: Jane Chen (student)

🏢 Step 2: Finding organization ID: 85
   ✅ Found organization:
      ID: 85
      Name: Letterly
      Short Name: letterly

🔍 Step 3: Finding all subscriptions (including deleted)...
   📋 Found 1 subscription record(s):

      Subscription 1:
         ID: 11
         Organization: Letterly
         Status: active
         Billing: yearly ($299.99)
         Period: Fri Dec 05 2025 23:47:34 GMT-0800 to Sat Dec 05 2026 23:47:34 GMT-0800
         Stripe ID: N/A
         Deleted: No

🗑️  Step 4: Hard deleting all subscription records...
   ✅ Successfully deleted 1 subscription record(s):
      1. Subscription ID 11 (Organization ID: 85, Status: active)

🔍 Step 5: Verifying deletion...
   ✅ Verification successful: No subscription records remain

✅ User unsubscription completed!
   Deleted 1 subscription record(s)
```

## Notes

- These scripts are designed for testing purposes only
- The subscription created does not have a Stripe subscription ID (it's a test subscription)
- **One subscription per organization**: A single subscription grants access to ALL subscription programs in the organization
- The subscription period is set based on the billing interval (1 year for yearly, 1 month for monthly)
- To re-subscribe after unsubscribing, simply run the subscribe script again
- The subscribe script will prevent duplicate active subscriptions (you must unsubscribe before re-subscribing)
- The unsubscribe script performs **hard delete** (completely removes records from database), not soft delete

## Verification Script

The `verify-subscription.ts` script can be used to check the current subscription status:

```bash
npx ts-node scripts/verify-subscription.ts
```

This will display:
- Current subscription details (if any)
- Subscription status (active/expired)
- Days remaining
- List of subscription programs accessible








