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

async function subscribeUser(): Promise<void> {
  const client = new Client(dbConfig);

  try {
    console.log('🔔 Subscribing user to organization subscription...');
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

    // Step 3: Find ALL subscription programs for this organization (for info only)
    console.log(`\n📋 Step 3: Finding subscription programs in organization...`);
    const programsResult = await client.query(`
      SELECT id, "programName", "costUSD", subscription
      FROM program
      WHERE "organizationId" = $1
        AND subscription = true
        AND "deletedAt" IS NULL
      ORDER BY id ASC
    `, [organization.id]);

    if (programsResult.rows.length === 0) {
      throw new Error(`No subscription programs found for organization "${organization.organizationName}" (ID: ${organization.id})`);
    }

    const programs = programsResult.rows;
    console.log(`   ✅ Found ${programs.length} subscription program(s) in organization:`);
    programs.forEach((p: any, index: number) => {
      console.log(`      ${index + 1}. ID: ${p.id}, Name: "${p.programName}", Cost: $${p.costUSD}`);
    });

    console.log(`\n   ℹ️  Note: A subscription grants access to ALL subscription programs in the organization.`);

    // Step 4: Find or create a subscription plan for the organization
    console.log(`\n💳 Step 4: Finding subscription plan for organization...`);
    
    // Find subscription plan (prefer yearly, fallback to any available)
    let planResult = await client.query(`
      SELECT id, "billingInterval", "priceUSD", "trialDays", active
      FROM subscription_plan
      WHERE "organizationId" = $1
        AND "billingInterval" = 'year'
        AND active = true
        AND "deletedAt" IS NULL
      LIMIT 1
    `, [organization.id]);

    // If no yearly plan, try to find any active plan
    if (planResult.rows.length === 0) {
      console.log(`   ℹ️  No yearly plan found, looking for any available plan...`);
      planResult = await client.query(`
        SELECT id, "billingInterval", "priceUSD", "trialDays", active
        FROM subscription_plan
        WHERE "organizationId" = $1
          AND active = true
          AND "deletedAt" IS NULL
        ORDER BY CASE WHEN "billingInterval" = 'year' THEN 1 ELSE 2 END
        LIMIT 1
      `, [organization.id]);
    }

    // If no plan exists, create a test plan
    if (planResult.rows.length === 0) {
      console.log(`   ℹ️  No subscription plans found. Creating a test yearly plan...`);
      const createPlanResult = await client.query(`
        INSERT INTO subscription_plan (
          "organizationId",
          "billingInterval",
          "priceUSD",
          "trialDays",
          active,
          "createdAt",
          "updatedAt"
        ) VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING id, "billingInterval", "priceUSD", "trialDays", active
      `, [
        organization.id,
        'year',
        299.99,
        7,
        true,
        new Date(),
        new Date(),
      ]);
      
      planResult = createPlanResult;
      console.log(`   ✅ Created test subscription plan`);
    }

    const plan = planResult.rows[0];
    console.log(`   ✅ Found subscription plan:`);
    console.log(`      Plan ID: ${plan.id}`);
    console.log(`      Billing Interval: ${plan.billingInterval}`);
    console.log(`      Price: $${plan.priceUSD}`);
    console.log(`      Trial Days: ${plan.trialDays}`);

    // Step 5: Check if user already has a subscription for this organization
    console.log(`\n🔍 Step 5: Checking for existing subscription...`);
    const existingSubResult = await client.query(`
      SELECT id, status, "currentPeriodStart", "currentPeriodEnd"
      FROM user_subscription
      WHERE "userId" = $1
        AND "organizationId" = $2
        AND "deletedAt" IS NULL
      LIMIT 1
    `, [user.id, organization.id]);

    if (existingSubResult.rows.length > 0) {
      const existing = existingSubResult.rows[0];
      console.log(`   ⚠️  User already has a subscription for this organization:`);
      console.log(`      Subscription ID: ${existing.id}`);
      console.log(`      Status: ${existing.status}`);
      console.log(`      Period: ${existing.currentPeriodStart} to ${existing.currentPeriodEnd}`);
      console.log(`\n   ℹ️  To update the existing subscription, run the unsubscribe script first.`);
      throw new Error('User already has an active subscription. Please unsubscribe first.');
    }

    // Step 6: Create the subscription
    console.log(`\n✨ Step 6: Creating subscription...`);
    const now = new Date();
    const periodEnd = new Date(now);
    
    // Set period end based on billing interval
    if (plan.billingInterval === 'year') {
      periodEnd.setFullYear(periodEnd.getFullYear() + 1);
    } else if (plan.billingInterval === 'month') {
      periodEnd.setMonth(periodEnd.getMonth() + 1);
    } else {
      // Default to 1 year if unknown interval
      periodEnd.setFullYear(periodEnd.getFullYear() + 1);
    }

    const insertResult = await client.query(`
      INSERT INTO user_subscription (
        "userId",
        "organizationId",
        "subscriptionPlanId",
        "stripeSubscriptionId",
        status,
        "currentPeriodStart",
        "currentPeriodEnd",
        "createdAt",
        "updatedAt"
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING id, status, "currentPeriodStart", "currentPeriodEnd"
    `, [
      user.id,
      organization.id,
      plan.id,
      null, // No Stripe subscription ID for test subscription
      'active',
      now,
      periodEnd,
      now,
      now,
    ]);

    const subscription = insertResult.rows[0];
    console.log(`   ✅ Subscription created successfully:`);
    console.log(`      Subscription ID: ${subscription.id}`);
    console.log(`      Status: ${subscription.status}`);
    console.log(`      Period Start: ${subscription.currentPeriodStart}`);
    console.log(`      Period End: ${subscription.currentPeriodEnd}`);

    // Step 7: Verification
    console.log(`\n🔍 Step 7: Verifying subscription...`);
    const verifyResult = await client.query(`
      SELECT 
        us.id,
        us.status,
        us."currentPeriodStart",
        us."currentPeriodEnd",
        o."organizationName",
        sp."billingInterval",
        sp."priceUSD"
      FROM user_subscription us
      JOIN organization o ON us."organizationId" = o.id
      JOIN subscription_plan sp ON us."subscriptionPlanId" = sp.id
      WHERE us.id = $1
        AND us."deletedAt" IS NULL
    `, [subscription.id]);

    if (verifyResult.rows.length > 0) {
      const verified = verifyResult.rows[0];
      console.log(`   ✅ Verification successful:`);
      console.log(`      Organization: ${verified.organizationName}`);
      console.log(`      Billing: ${verified.billingInterval}ly ($${verified.priceUSD})`);
      console.log(`      Status: ${verified.status}`);
      console.log(`      Access: User now has access to ALL ${programs.length} subscription program(s) in this organization`);
    }

    console.log('\n' + '='.repeat(60));
    console.log(`✅ User subscription created successfully!`);
    console.log(`   User now has access to all subscription content in organization "${organization.organizationName}"`);
    console.log('='.repeat(60));
  } catch (error) {
    console.error('\n❌ Error subscribing user:', error.message);
    throw error;
  } finally {
    await client.end();
    console.log('\n🔌 Database connection closed');
  }
}

// Run the script
if (require.main === module) {
  subscribeUser()
    .then(() => {
      console.log('\n✨ Script execution completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n💥 Script execution failed:', error);
      process.exit(1);
    });
}

export { subscribeUser };
