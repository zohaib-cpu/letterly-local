#!/usr/bin/env ts-node

import { Client } from 'pg';
import { config } from 'dotenv';

// Load environment variables
config();

// Database connection
const dbConfig = {
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT || '5432'),
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  ssl: process.env.NODE_ENV !== 'local' && process.env.DATABASE_HOST ? { rejectUnauthorized: false } : false,
};

const USER_EMAIL = 'jane.chen+student@letterly.io';
const ORGANIZATION_ID = 85; // Letterly organization

async function unsubscribeUser(): Promise<void> {
  const client = new Client(dbConfig);

  try {
    console.log('🔕 Unsubscribing user from organization subscription programs...');
    console.log('='.repeat(60));

    await client.connect();
    console.log('✅ Database connection established\n');

    // Step 1: Find the user by email
    console.log(`📧 Step 1: Finding user with email: ${USER_EMAIL}`);
    const userResult = await client.query(`
      SELECT u.id, u."fullUserName"
      FROM "user" u
      LEFT JOIN user_email ue ON u."userEmailId" = ue.id
      WHERE ue.email = $1
      LIMIT 1
    `, [USER_EMAIL]);

    if (userResult.rows.length === 0) {
      throw new Error(`User with email ${USER_EMAIL} not found`);
    }

    const user = userResult.rows[0];
    console.log(`   ✅ Found user:`);
    console.log(`      ID: ${user.id}`);
    console.log(`      Name: ${user.fullUserName || 'N/A'}`);

    // Step 2: Find the organization by ID
    console.log(`\n🏢 Step 2: Finding organization ID: ${ORGANIZATION_ID}`);
    const orgResult = await client.query(`
      SELECT id, "organizationName", "organizationShortName"
      FROM organization
      WHERE id = $1
        AND "deletedAt" IS NULL
      LIMIT 1
    `, [ORGANIZATION_ID]);

    if (orgResult.rows.length === 0) {
      throw new Error(`Organization with ID ${ORGANIZATION_ID} not found`);
    }

    const organization = orgResult.rows[0];
    console.log(`   ✅ Found organization:`);
    console.log(`      ID: ${organization.id}`);
    console.log(`      Name: ${organization.organizationName}`);
    console.log(`      Short Name: ${organization.organizationShortName}`);

    // Step 3: Find ALL subscriptions for this user in the organization (regardless of status)
    console.log(`\n🔍 Step 3: Finding all subscriptions (including deleted)...`);
    const subscriptionsResult = await client.query(`
      SELECT 
        us.id,
        us.status,
        us."currentPeriodStart",
        us."currentPeriodEnd",
        us."stripeSubscriptionId",
        us."deletedAt",
        us."createdAt",
        o."organizationName",
        sp."billingInterval",
        sp."priceUSD"
      FROM user_subscription us
      JOIN organization o ON us."organizationId" = o.id
      LEFT JOIN subscription_plan sp ON us."subscriptionPlanId" = sp.id
      WHERE us."userId" = $1
        AND us."organizationId" = $2
    `, [user.id, organization.id]);

    if (subscriptionsResult.rows.length === 0) {
      console.log(`   ℹ️  No subscriptions found for this user in the organization.`);
      console.log('\n' + '='.repeat(60));
      console.log('✅ User is already unsubscribed!');
      console.log('='.repeat(60));
      return;
    }

    console.log(`   📋 Found ${subscriptionsResult.rows.length} subscription record(s):`);
    subscriptionsResult.rows.forEach((sub, index) => {
      console.log(`\n      Subscription ${index + 1}:`);
      console.log(`         ID: ${sub.id}`);
      console.log(`         Organization: ${sub.organizationName}`);
      console.log(`         Status: ${sub.status}`);
      if (sub.billingInterval) {
        console.log(`         Billing: ${sub.billingInterval}ly ($${sub.priceUSD || 'N/A'})`);
      }
      console.log(`         Period: ${sub.currentPeriodStart} to ${sub.currentPeriodEnd}`);
      console.log(`         Stripe ID: ${sub.stripeSubscriptionId || 'N/A'}`);
      console.log(`         Deleted: ${sub.deletedAt ? 'Yes (' + sub.deletedAt + ')' : 'No'}`);
    });

    // Step 4: Find payment records that might be related to subscriptions
    console.log(`\n💳 Step 4: Finding payment records related to subscriptions...`);
    
    // Get subscription creation dates to find payments created around the same time
    const subscriptionDates = subscriptionsResult.rows
      .map(sub => sub.createdAt || sub.currentPeriodStart)
      .filter(Boolean);
    
    let paymentQuery = `
      SELECT 
        up.id,
        up."paymentUSD",
        up."paymentDate",
        up."createdAt",
        up."detailedFields",
        pp."paymentProcessorName"
      FROM user_payment up
      LEFT JOIN payment_processor pp ON up."paymentProcessorId" = pp.id
      WHERE up."userId" = $1
        AND up."deletedAt" IS NULL
    `;
    
    const paymentParams: any[] = [user.id];
    
    // If we have subscription dates, find payments created within 1 hour of subscription creation
    if (subscriptionDates.length > 0) {
      const dateConditions = subscriptionDates.map((date, idx) => {
        const paramIdx = paymentParams.length + 1;
        paymentParams.push(date);
        return `(up."createdAt" >= $${paramIdx}::timestamp - INTERVAL '1 hour' 
                 AND up."createdAt" <= $${paramIdx}::timestamp + INTERVAL '1 hour')`;
      }).join(' OR ');
      
      paymentQuery += ` AND (${dateConditions} OR up."detailedFields"->>'stripeCheckoutSessionId' IS NOT NULL)`;
    } else {
      // If no subscription dates, just check for payments with checkout session IDs
      paymentQuery += ` AND up."detailedFields"->>'stripeCheckoutSessionId' IS NOT NULL`;
    }
    
    const paymentsResult = await client.query(paymentQuery, paymentParams);
    
    if (paymentsResult.rows.length === 0) {
      console.log(`   ℹ️  No payment records found that might be related to subscriptions.`);
    } else {
      console.log(`   📋 Found ${paymentsResult.rows.length} payment record(s) that might be subscription-related:`);
      paymentsResult.rows.forEach((payment, index) => {
        const checkoutSessionId = payment.detailedFields?.stripeCheckoutSessionId || 'N/A';
        const paymentIntentId = payment.detailedFields?.stripePaymentIntentId || 'N/A';
        console.log(`\n      Payment ${index + 1}:`);
        console.log(`         ID: ${payment.id}`);
        console.log(`         Amount: $${payment.paymentUSD || 'N/A'}`);
        console.log(`         Payment Date: ${payment.paymentDate || 'N/A'}`);
        console.log(`         Created: ${payment.createdAt}`);
        console.log(`         Processor: ${payment.paymentProcessorName || 'N/A'}`);
        console.log(`         Checkout Session ID: ${checkoutSessionId}`);
        console.log(`         Payment Intent ID: ${paymentIntentId}`);
      });
    }

    // Step 5: Hard delete all subscription records
    console.log(`\n🗑️  Step 5: Hard deleting all subscription records...`);
    const deleteResult = await client.query(`
      DELETE FROM user_subscription
      WHERE "userId" = $1
        AND "organizationId" = $2
      RETURNING id, status, "organizationId"
    `, [user.id, organization.id]);

    if (deleteResult.rows.length === 0) {
      console.log(`   ℹ️  No subscriptions were deleted (may have already been removed).`);
    } else {
      console.log(`   ✅ Successfully deleted ${deleteResult.rows.length} subscription record(s):`);
      deleteResult.rows.forEach((sub, index) => {
        console.log(`      ${index + 1}. Subscription ID ${sub.id} (Organization ID: ${sub.organizationId}, Status: ${sub.status})`);
      });
    }

    // Step 6: Hard delete payment records related to subscriptions
    let deletedPaymentsCount = 0;
    if (paymentsResult.rows.length > 0) {
      console.log(`\n💳 Step 6: Hard deleting payment records related to subscriptions...`);
      
      // Build delete query with same conditions as the select query
      let deletePaymentQuery = `
        DELETE FROM user_payment
        WHERE "userId" = $1
          AND "deletedAt" IS NULL
      `;
      
      const deletePaymentParams: any[] = [user.id];
      
      if (subscriptionDates.length > 0) {
        const dateConditions = subscriptionDates.map((date, idx) => {
          const paramIdx = deletePaymentParams.length + 1;
          deletePaymentParams.push(date);
          return `("createdAt" >= $${paramIdx}::timestamp - INTERVAL '1 hour' 
                   AND "createdAt" <= $${paramIdx}::timestamp + INTERVAL '1 hour')`;
        }).join(' OR ');
        
        deletePaymentQuery += ` AND (${dateConditions} OR "detailedFields"->>'stripeCheckoutSessionId' IS NOT NULL)`;
      } else {
        deletePaymentQuery += ` AND "detailedFields"->>'stripeCheckoutSessionId' IS NOT NULL`;
      }
      
      deletePaymentQuery += ` RETURNING id, "paymentUSD", "createdAt"`;
      
      const deletePaymentsResult = await client.query(deletePaymentQuery, deletePaymentParams);
      deletedPaymentsCount = deletePaymentsResult.rows.length;
      
      if (deletePaymentsResult.rows.length === 0) {
        console.log(`   ℹ️  No payment records were deleted (may have already been removed).`);
      } else {
        console.log(`   ✅ Successfully deleted ${deletePaymentsResult.rows.length} payment record(s):`);
        deletePaymentsResult.rows.forEach((payment, index) => {
          console.log(`      ${index + 1}. Payment ID ${payment.id} (Amount: $${payment.paymentUSD || 'N/A'}, Created: ${payment.createdAt})`);
        });
      }
    } else {
      console.log(`\n💳 Step 6: Skipping payment deletion (no payment records found)`);
    }

    // Step 7: Verification - Check that no subscriptions remain
    console.log(`\n🔍 Step 7: Verifying deletion...`);
    const verifyResult = await client.query(`
      SELECT COUNT(*) as count
      FROM user_subscription us
      WHERE us."userId" = $1
        AND us."organizationId" = $2
    `, [user.id, organization.id]);

    const remainingCount = parseInt(verifyResult.rows[0].count || '0', 10);
    if (remainingCount === 0) {
      console.log(`   ✅ Verification successful: No subscription records remain`);
    } else {
      console.log(`   ⚠️  Warning: ${remainingCount} subscription record(s) still found in database`);
    }

    console.log('\n' + '='.repeat(60));
    console.log('✅ User unsubscription completed!');
    console.log(`   Deleted ${deleteResult.rows.length} subscription record(s)`);
    if (deletedPaymentsCount > 0) {
      console.log(`   Deleted ${deletedPaymentsCount} payment record(s) related to subscriptions`);
    }
    console.log('='.repeat(60));
  } catch (error) {
    console.error('\n❌ Error unsubscribing user:', error.message);
    throw error;
  } finally {
    await client.end();
    console.log('\n🔌 Database connection closed');
  }
}

// Run the script
if (require.main === module) {
  unsubscribeUser()
    .then(() => {
      console.log('\n✨ Script execution completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n💥 Script execution failed:', error);
      process.exit(1);
    });
}

export { unsubscribeUser };
