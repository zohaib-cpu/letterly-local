# Running Letterly Locally

## Quick start (after first-time setup)

1. **Start PostgreSQL** (if not running):
   ```bash
   cd letterly-backend-main && docker compose up -d
   ```

2. **Start backend** (terminal 1):
   ```bash
   cd letterly-backend-main
   npm run start:dev
   ```
   Backend runs at **http://localhost:3001**

   **Important:** Use **`npm run start:dev`** for local development. Do **not** use `npm start` (that runs PM2 in cluster mode and can cause "port already in use" errors).

3. **Start frontend** (terminal 2):
   ```bash
   cd letterly-frontend-master
   yarn dev
   ```
   Frontend runs at **http://localhost:3000**

   - The first time you run `yarn dev`, it will detect the backend and generate the API client, then start Next.js.
   - Or use `yarn dev:no-wait` to skip waiting for the backend (only if backend is already up).

## First-time setup

### Backend (`letterly-backend-main`)

- **Node**: >= 20.17.0
- **Database**: PostgreSQL (e.g. via `docker compose up -d` in backend folder).
- **`.env`**: Must exist with at least:
  - `NODE_ENV=local`
  - `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, `DATABASE_PASSWORD`, `DATABASE_NAME` (match `docker-compose.yml`: postgres/postgres/letterly).
  - **For signup and login**: `AWS_REGION` (e.g. `us-east-1`), `AWS_COGNITO_USER_POOL_ID`, `AWS_COGNITO_CLIENT_ID`. Without these, administrator signup returns 500 ("Region is missing" or Cognito errors). The backend defaults `AWS_REGION` to `us-east-1` if unset, but you still need valid Cognito credentials to complete signup.
- **Migrations** (required for backend to work fully): After DB is up, run:
  ```bash
  npm run build && npm run migration:run
  ```
  If you skip this, the app may start but requests can fail until tables (e.g. `color_band`, `language`) exist. The backend is defensive so it will not crash when those tables are missing.
- **Install & build**: `npm install && npm run build`

### Frontend (`letterly-frontend-master`)

- **Node**: >= 20.16.0 | **Yarn**: >= 1.22
- **`.env.local`**: Created with:
  - `API_URL=http://localhost:3001`
  - `SWAGGER_USER=letterly`, `SWAGGER_PASSWORD=letterly-password`
  - `NEXTAUTH_URL=http://localhost:3000`, `NEXTAUTH_SECRET=...`, `NEXT_BASE_URL=http://localhost:3000`
  - For **login** to work: copy `AMAZON_COGNITO_USER_POOL_ID` and `AMAZON_COGNITO_CLIENT_ID` (and optional Cognito domain/issuer) from backend `.env` into `.env.local`. If these are not set, the app still loads and you can open the site; only Cognito login will be disabled.
- **Default organization**: After migrations, the backend has an organization with slug **`test`**. The frontend redirects `/login` to `/{org}/login`; it uses `NEXT_PUBLIC_DEFAULT_ORG` if set, otherwise **`test`**. So opening http://localhost:3000/ or http://localhost:3000/login will send you to `/test/login`. If you create an org with slug `letterly` (e.g. via letterly-administrator), set `NEXT_PUBLIC_DEFAULT_ORG=letterly` in `.env.local` to use it as default.
- **Install**: `yarn install`
- **API client**: Generated automatically when you run `yarn dev` (backend must be up). Or manually: `API_URL=http://localhost:3001 SWAGGER_USER=letterly SWAGGER_PASSWORD=letterly-password yarn generate-api-client`

## Troubleshooting

### "Error: bind EADDRINUSE null:3001" (port 3001 already in use)

1. Stop any backend: `cd letterly-backend-main && npm run pm2:delete` (if you ran `npm start` by mistake), then `lsof -ti:3001 | xargs kill -9`
2. Start again with: `npm run start:dev` only (do not use `npm start` for local dev).

### Docker / PostgreSQL not running

Start Docker Desktop, then: `cd letterly-backend-main && docker compose up -d`

### Migration fails with "constraint ... does not exist"

Some migrations drop constraints by name; if your DB was created in a different order or with different tooling, the name may not exist. The **StatisticTrends1735815245483** migration has been updated to use `DROP CONSTRAINT IF EXISTS` so it no longer fails in that case. If another migration fails with a similar error, edit that migration’s `.ts` file under `letterly-backend-main/migrations/`, change `DROP CONSTRAINT "..."` to `DROP CONSTRAINT IF EXISTS "..."`, then run `npm run build && npm run migration:run` again (the build updates `dist/migrations/`).

## Sign up and login

- **Student / administrator / parent / coach signup**: The backend needs **AWS Cognito** and **AWS credentials** in `.env`. If these are missing:
  - You used to get a **500** ("Region is missing" or "Could not load credentials"). The backend now returns a **400** with a clear message instead of 500 when Cognito is not configured.
  - To enable signup, set: `AWS_REGION` (e.g. `us-east-1`), `AWS_COGNITO_USER_POOL_ID`, `AWS_COGNITO_CLIENT_ID`, `AWS_ACCESS_KEY_ID`, and `AWS_SECRET_ACCESS_KEY`. Without them, the signup form will show the error message from the API (400).
- **Test users**: Migrations do not create a ready-to-use login; they seed org "test" and some test data. To log in you must either complete signup (with Cognito configured) or create a user via your Cognito User Pool and link it in the DB. There are no built-in default credentials for login.

## Notes

- Backend Swagger: http://localhost:3001/documentation-json (basic auth: letterly / letterly-password).
- If Docker isn’t running, start Docker Desktop first, then `docker compose up -d` in the backend folder.
- The frontend dev script looks for the backend in a sibling folder named `letterly-backend-main` or `letterly-backend`.
