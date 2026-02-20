#!/bin/bash

# Script to update Stripe webhook secret in database
# Usage: ./scripts/update-stripe-webhook-secret.sh <webhook_secret>
# Example: ./scripts/update-stripe-webhook-secret.sh whsec_xxxxxxxxxxxxx
#
# Environment variables (loaded from .env file):
#   DATABASE_NAME - Database name (default: letterly-subscription)
#   DATABASE_HOST - Database host (default: localhost)
#   DATABASE_PORT - Database port (default: 5432)
#   DATABASE_USER - Database user (default: postgres)
#   DATABASE_PASSWORD - Database password (optional, uses PGPASSWORD)
#   STRIPE_WEBHOOK_ORG_IDS - Comma-separated organization IDs (default: 1,85)

if [ -z "$1" ]; then
  echo "Usage: $0 <webhook_secret>"
  echo "Example: $0 whsec_xxxxxxxxxxxxx"
  exit 1
fi

WEBHOOK_SECRET=$1

# Get the directory of this script
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
BACKEND_DIR="$(dirname "$SCRIPT_DIR")"

cd "$BACKEND_DIR"

# Load environment variables from .env file if it exists
if [ -f ".env" ]; then
  echo "📄 Loading environment variables from .env file..."
  export $(grep -v '^#' .env | grep -v '^$' | xargs)
fi

# Set database connection parameters with defaults
DB_NAME="${DATABASE_NAME:-letterly-subscription}"
DB_HOST="${DATABASE_HOST:-localhost}"
DB_PORT="${DATABASE_PORT:-5432}"
DB_USER="${DATABASE_USER:-postgres}"

# Set organization IDs (comma-separated, will be converted to SQL IN clause)
ORG_IDS="${STRIPE_WEBHOOK_ORG_IDS:-1,85}"

# Convert comma-separated org IDs to SQL format: "1, 85"
ORG_IDS_SQL=$(echo "$ORG_IDS" | sed 's/,/, /g')

echo "🔧 Using database: $DB_NAME on $DB_HOST:$DB_PORT"
echo "🔧 Updating organizations: $ORG_IDS"

# Set PGPASSWORD if DATABASE_PASSWORD is provided
if [ -n "$DATABASE_PASSWORD" ]; then
  export PGPASSWORD="$DATABASE_PASSWORD"
fi

# Encrypt the webhook secret
ENCRYPTED_SECRET=$(node -r ts-node/register -r dotenv/config -e "
const { encrypt } = require('./src/util/encryption.util.ts');
console.log(encrypt('$WEBHOOK_SECRET'));
")

if [ -z "$ENCRYPTED_SECRET" ]; then
  echo "Error: Failed to encrypt webhook secret"
  exit 1
fi

# Build psql connection string
PSQL_CMD="psql"
PSQL_ARGS=()

# Add connection parameters if not using defaults
if [ "$DB_HOST" != "localhost" ] || [ "$DB_PORT" != "5432" ] || [ "$DB_USER" != "postgres" ]; then
  PSQL_ARGS+=(-h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER")
fi

PSQL_ARGS+=(-d "$DB_NAME")

# Update database for specified organizations
"$PSQL_CMD" "${PSQL_ARGS[@]}" -c "
UPDATE payment_processor 
SET \"webhookSecret\" = '$ENCRYPTED_SECRET' 
WHERE \"organizationId\" IN ($ORG_IDS_SQL);
"

if [ $? -eq 0 ]; then
  echo "✅ Webhook secret updated successfully for organizations: $ORG_IDS"
else
  echo "❌ Error updating webhook secret"
  echo "💡 Make sure:"
  echo "   - Database '$DB_NAME' exists"
  echo "   - Connection parameters are correct (host: $DB_HOST, port: $DB_PORT, user: $DB_USER)"
  echo "   - Organizations $ORG_IDS exist in the payment_processor table"
  exit 1
fi

