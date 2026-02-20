# Development Guide

## Development Scripts

### Starting the Development Server

#### `yarn dev` (Recommended)

Waits for the backend server on port 3001 to be ready, then starts the frontend development server.

This command:

1. ⏳ Waits for `localhost:3001` to respond (up to 60 seconds)
2. 🔧 Generates the API client from the backend Swagger docs
3. 🚀 Starts the Next.js development server on port 3000

```bash
yarn dev
```

#### `yarn dev:no-wait` (Skip Server Check)

Starts the development server immediately without waiting for the backend.

Use this when:

- The backend is already running
- You want to start the frontend independently
- You're working on frontend-only features

```bash
yarn dev:no-wait
```

## Backend Server Requirements

The frontend expects the backend to be running on `localhost:3001`. Make sure your backend is started before running `yarn dev`.

If the backend is not ready within 60 seconds, the frontend will show an error message with helpful tips:

- ✅ Make sure your backend server is running on port 3001
- 💡 You can use `yarn dev:no-wait` to skip the server check

## Development Workflow

1. Start your backend server (usually on port 3001)
2. Run `yarn dev` in the frontend directory
3. The frontend will automatically wait for the backend and then start
4. Both servers will be ready for development

## Troubleshooting

### Backend Not Ready

If you see "Server not ready" errors:

- Check that your backend is running on port 3001
- Verify the backend is accessible at `http://localhost:3001`
- Use `yarn dev:no-wait` if you want to proceed without the backend

### Timeout Issues

The default timeout is 60 seconds. If your backend takes longer to start:

- Consider optimizing your backend startup time
- Or use `yarn dev:no-wait` and start the frontend manually after the backend is ready
