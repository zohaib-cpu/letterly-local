#!/bin/bash

# Set your user pool ID (you can get this from AWS Console or CloudFormation outputs)
USER_POOL_ID="your-user-pool-id"

# Get all users and extract emails
aws cognito-idp list-users \
  --user-pool-id $USER_POOL_ID \
  --query 'Users[?Attributes[?Name==`email`]].Attributes[?Name==`email`].Value' \
  --output table

# Alternative: Get as JSON
aws cognito-idp list-users \
  --user-pool-id $USER_POOL_ID \
  --query 'Users[].Attributes[?Name==`email`].Value | []' \
  --output json

# Get with pagination (for large user pools)
aws cognito-idp list-users \
  --user-pool-id $USER_POOL_ID \
  --max-items 60 \
  --query 'Users[].Attributes[?Name==`email`].Value | []' \
  --output json
