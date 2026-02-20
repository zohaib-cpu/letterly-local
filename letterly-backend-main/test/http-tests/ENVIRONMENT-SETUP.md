# HTTP Test Environment Setup

This guide explains how to safely store credentials and configuration for HTTP testing using environment variables.

## Environment Files

### 1. `http-client.env.json` (Public Configuration)
Contains non-sensitive configuration that can be committed to the repository:
- Base URLs
- Organization names
- Content types
- Public API endpoints

### 2. `http-client.private.env.json` (Private Credentials)
Contains sensitive information that should **NEVER** be committed:
- Usernames and passwords
- API keys and tokens
- Private configuration values

**⚠️ IMPORTANT**: The `http-client.private.env.json` file is already added to `.gitignore` to prevent accidental commits.

## Environment Structure

Each environment file supports multiple environments (dev, staging, production):

```json
{
  "dev": {
    "baseUrl": "http://localhost:3001",
    "username": "your-dev-username@letterly.io",
    "password": "your-dev-password"
  },
  "staging": {
    "baseUrl": "https://staging-api.letterly.io",
    "username": "your-staging-username@letterly.io", 
    "password": "your-staging-password"
  },
  "production": {
    "baseUrl": "https://api.letterly.io",
    "username": "your-production-username@letterly.io",
    "password": "your-production-password"
  }
}
```

## Using Environment Variables in HTTP Files

### Before (Hardcoded - Not Secure)
```http
@baseUrl = http://localhost:3001
@username = jane.chen+admin@letterly.io
@password = Admin12345!
```

### After (Environment Variables - Secure)
```http
@baseUrl = {{baseUrl}}
@username = {{username}}
@password = {{password}}
```

## VS Code REST Client Setup

### 1. Install REST Client Extension
- Extension ID: `humao.rest-client`
- Install from VS Code marketplace

### 2. Select Environment
1. Open any `.http` file
2. Look for environment selector in the bottom-right status bar
3. Click to select: `dev`, `staging`, or `production`
4. Variables will be automatically resolved from the selected environment

### 3. Environment Selection UI
```
Status Bar: [REST Client] Environment: dev ▼
```

## Security Best Practices

### ✅ DO:
- Store sensitive data in `http-client.private.env.json`
- Add private environment files to `.gitignore`
- Use different credentials for each environment
- Regularly rotate passwords and API keys
- Use environment-specific configurations

### ❌ DON'T:
- Commit `http-client.private.env.json` to version control
- Share private environment files via chat/email
- Use production credentials in development
- Hardcode sensitive values in `.http` files
- Use the same password across environments

## Setting Up Your Private Environment

1. **Copy the template**:
   ```bash
   cp http-client.private.env.json.template http-client.private.env.json
   ```

2. **Update with your credentials**:
   ```json
   {
     "dev": {
       "username": "your-actual-username@letterly.io",
       "password": "your-actual-password"
     }
   }
   ```

3. **Verify it's gitignored**:
   ```bash
   git status
   # Should NOT show http-client.private.env.json as untracked
   ```

## Alternative Methods

### Option 1: System Environment Variables
You can also use system environment variables with the `$dotenv` syntax:

```http
@username = {{$dotenv USERNAME}}
@password = {{$dotenv PASSWORD}}
```

### Option 2: VS Code Settings
Store variables in VS Code settings (less secure):

```json
{
  "rest-client.environmentVariables": {
    "dev": {
      "baseUrl": "http://localhost:3001"
    }
  }
}
```

## Troubleshooting

### Variables Not Resolving
1. Check environment is selected in status bar
2. Verify JSON syntax in environment files
3. Ensure variable names match exactly
4. Restart VS Code if needed

### Environment Not Available
1. Check file names are correct:
   - `http-client.env.json` (public)
   - `http-client.private.env.json` (private)
2. Verify files are in the same directory as `.http` files
3. Check JSON is valid (use JSON validator)

### Security Concerns
1. Verify private files are gitignored:
   ```bash
   git check-ignore test/http-tests/http-client.private.env.json
   # Should return the file path if properly ignored
   ```

2. Check for accidental commits:
   ```bash
   git log --all --full-history -- test/http-tests/http-client.private.env.json
   # Should return empty if never committed
   ```

## Team Setup

### For New Team Members:
1. Clone the repository
2. Copy `http-client.private.env.json.template` to `http-client.private.env.json`
3. Ask team lead for appropriate credentials for each environment
4. Update the private environment file with provided credentials
5. Select appropriate environment in VS Code REST Client

### For Team Leads:
1. Provide environment-specific credentials securely (not via chat/email)
2. Ensure team members understand security practices
3. Regularly audit and rotate credentials
4. Monitor for accidental commits of sensitive data

## Example Usage

After setup, your HTTP requests will automatically use the selected environment:

```http
### Login (automatically uses selected environment credentials)
POST {{baseUrl}}/{{organization}}/auth/login/username-password
Content-Type: {{contentType}}

{
  "username": "{{username}}",
  "password": "{{password}}"
}

### Protected endpoint (uses extracted JWT token)
GET {{baseUrl}}/{{organization}}/assignments
Authorization: Bearer {{login.response.body.AccessToken}}
```

This approach ensures:
- ✅ Credentials are never committed to version control
- ✅ Easy switching between environments
- ✅ Team members can use their own credentials
- ✅ Production credentials stay secure
- ✅ Consistent configuration across team
