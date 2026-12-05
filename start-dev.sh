#!/bin/bash

# Start both backend and frontend in development mode

echo "================================================"
echo "   Babura-NG Development Server"
echo "================================================"
echo ""

# Start Backend
echo "🚀 Starting Backend Server..."
cd backend
npm run dev &
BACKEND_PID=$!

echo "Waiting 3 seconds before starting frontend..."
sleep 3

# Start Frontend
echo "🚀 Starting Frontend Server..."
cd ../frontend
npm start

# Kill backend when frontend exits
kill $BACKEND_PID
