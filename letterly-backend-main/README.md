# Letterly Development Environment

This workspace contains the Letterly application with frontend and backend components.

## Quick Start

### Prerequisites

- **Node.js** (>=20.16.0)
- **npm** (for backend)
- **yarn** (for frontend)

### Starting Development Servers

#### Option 1: Bash Script (macOS/Linux)
```bash
./start-dev.sh
```

#### Option 2: npm Scripts

**Start both frontend and backend:**
```bash
npm run dev
```

**For Windows users:**
```bash
npm run dev:win
```

**Start individual services:**
```bash
# Backend only (npm)
npm run backend

# Frontend only (yarn)
npm run frontend
```

#### Option 3: Manual Setup

**Backend:**
```bash
cd letterly-backend
npm install
npm run start:dev
```

**Frontend:**
```bash
cd letterly-frontend
yarn install
yarn dev
```

### Install All Dependencies

To install dependencies for both frontend and backend:
```bash
npm run install:all
```

## Project Structure

- `letterly-backend/` - NestJS backend API (uses npm)
- `letterly-frontend/` - Next.js frontend application (uses yarn)
- `letterly-infrastructure/` - AWS infrastructure configuration

## Package Managers

- **Backend**: Uses `npm` with `package-lock.json`
- **Frontend**: Uses `yarn` with `yarn.lock`

The development script handles both package managers automatically.

## Stopping Services 

When using the bash script, press `Ctrl+C` to stop all services. The script will automatically clean up background processes.
