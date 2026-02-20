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
const ORGANIZATION_ID = 85;

async function verifySubscription(): Promise<void> {
  const client = new Client(dbConfig);

  try {
    console.log('🔍 Verifying subscription record...');
    console.log('='.repeat(60));

    await client.connect();
    console.log('✅ Database connection established\n');

    // Find user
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
    console.log(`User: ${user.fullUserName} (ID: ${user.id})\n`);

    // Get subscription record
    const subscriptionResult = await client.query(`
      SELECT 
        us.id,
        us."userId",
        us."organizationId",
        us."subscriptionPlanId",
        us."stripeSubscriptionId",
        us.status,
        us."currentPeriodStart",
        us."currentPeriodEnd",
        us."createdAt",
        us."updatedAt",
        us."deletedAt",
        o."organizationName",
        sp."billingInterval",
        sp."priceUSD",
        sp."trialDays"
      FROM user_subscription us
      JOIN organization o ON us."organizationId" = o.id
      JOIN subscription_plan sp ON us."subscriptionPlanId" = sp.id
      WHERE us."userId" = $1
        AND us."organizationId" = $2
        AND us."deletedAt" IS NULL
      ORDER BY us."createdAt" DESC
      LIMIT 1
    `, [user.id, ORGANIZATION_ID]);

    if (subscriptionResult.rows.length === 0) {
      console.log('❌ No active subscription found for this user in this organization');
      return;
    }

    const sub = subscriptionResult.rows[0];
    console.log('✅ Subscription Record Found:');
    console.log('='.repeat(60));
    console.log(`  Subscription ID: ${sub.id}`);
    console.log(`  User ID: ${sub.userId}`);
    console.log(`  Organization: ${sub.organizationName} (ID: ${sub.organizationId})`);
    console.log(`  Plan ID: ${sub.subscriptionPlanId}`);
    console.log(`  Billing: ${sub.billingInterval}ly ($${sub.priceUSD})`);
    console.log(`  Trial Days: ${sub.trialDays}`);
    console.log(`  Status: ${sub.status}`);
    console.log(`  Stripe Subscription ID: ${sub.stripeSubscriptionId || 'N/A (test subscription)'}`);
    console.log(`  Period Start: ${sub.currentPeriodStart}`);
    console.log(`  Period End: ${sub.currentPeriodEnd}`);
    console.log(`  Created At: ${sub.createdAt}`);
    console.log(`  Updated At: ${sub.updatedAt}`);
    console.log(`  Deleted At: ${sub.deletedAt || 'Not deleted'}`);

    // Check if subscription is currently active
    const now = new Date();
    const periodEnd = new Date(sub.currentPeriodEnd);
    const isActive = sub.status === 'active' && periodEnd > now;

    console.log('\n📊 Status Check:');
    console.log(`  Is Active: ${isActive ? '✅ Yes' : '❌ No'}`);
    console.log(`  Current Date: ${now.toISOString()}`);
    console.log(`  Period End: ${periodEnd.toISOString()}`);
    console.log(`  Days Remaining: ${isActive ? Math.ceil((periodEnd.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)) : 0}`);

    // Get subscription programs user has access to
    const programsResult = await client.query(`
      SELECT id, "programName", "costUSD"
      FROM program
      WHERE "organizationId" = $1
        AND subscription = true
        AND "deletedAt" IS NULL
      ORDER BY id ASC
    `, [ORGANIZATION_ID]);

    console.log(`\n📚 Subscription Programs Accessible (${programsResult.rows.length}):`);
    programsResult.rows.forEach((p: any, index: number) => {
      console.log(`  ${index + 1}. ${p.programName} (ID: ${p.id})`);
    });

    console.log('\n' + '='.repeat(60));
    console.log('✅ Verification complete!');
    console.log('='.repeat(60));

  } catch (error) {
    console.error('\n❌ Error verifying subscription:', error.message);
    throw error;
  } finally {
    await client.end();
    console.log('\n🔌 Database connection closed');
  }
}

// Run the script
if (require.main === module) {
  verifySubscription()
    .then(() => {
      console.log('\n✨ Script execution completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n💥 Script execution failed:', error);
      process.exit(1);
    });
}

export { verifySubscription };

