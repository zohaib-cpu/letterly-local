#!/bin/bash

echo "🚀 Starting Admin Assignments Filter Tests"
echo "=========================================="

# Function to cleanup background processes
cleanup() {
    echo "🧹 Cleaning up..."
    if [ ! -z "$DEV_PID" ]; then
        kill $DEV_PID 2>/dev/null
    fi
    exit
}

# Trap cleanup on script exit
trap cleanup EXIT INT TERM

# Check if development server is already running
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Development server is already running on http://localhost:3000"
    SERVER_RUNNING=true
else
    echo "🔄 Starting development server..."
    npm run dev &
    DEV_PID=$!
    SERVER_RUNNING=false
    
    # Wait for server to be ready (max 60 seconds)
    echo "⏳ Waiting for server to be ready..."
    for i in {1..60}; do
        if curl -s http://localhost:3000 > /dev/null; then
            echo "✅ Development server is ready!"
            SERVER_RUNNING=true
            break
        fi
        echo "   Waiting... (${i}/60)"
        sleep 1
    done
fi

if [ "$SERVER_RUNNING" = false ]; then
    echo "❌ Failed to start development server"
    exit 1
fi

echo ""
echo "🧪 Running Admin Assignments Filter Tests..."
echo "============================================"

# Run only the specific filter tests
npm run test:e2e -- tests/e2e/admin/assignments-filters.spec.ts --reporter=line

echo ""
echo "📊 Test Summary:"
echo "=================="
echo "✅ Tests completed"
echo "📈 View detailed report: npm run playwright:report"
echo ""

# If we started the server, kill it
if [ ! -z "$DEV_PID" ]; then
    echo "🛑 Stopping development server..."
    kill $DEV_PID
fi

echo "🎉 Done!"