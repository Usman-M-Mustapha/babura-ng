#!/bin/bash

# Babura-NG Setup Script
# This script installs all dependencies and sets up the project

echo "================================================"
echo "   Babura-NG Enterprise Management System"
echo "          Installation & Setup Script"
echo "================================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 14+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ npm version: $(npm -v)"
echo ""

# Setup Backend
echo "================================================"
echo "   Installing Backend Dependencies..."
echo "================================================"
cd backend

if [ ! -f .env ]; then
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
    echo "⚠️  Please edit backend/.env and add your MongoDB URI"
fi

echo "📦 Installing npm packages..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Backend dependencies installed successfully!"
else
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

cd ..
echo ""

# Setup Frontend
echo "================================================"
echo "   Installing Frontend Dependencies..."
echo "================================================"
cd frontend

echo "📦 Installing npm packages..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed successfully!"
else
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

cd ..
echo ""

echo "================================================"
echo "        ✅ Setup Complete!"
echo "================================================"
echo ""
echo "Next steps:"
echo ""
echo "1️⃣  Configure MongoDB:"
echo "   - Edit backend/.env"
echo "   - Add your MongoDB URI (e.g., mongodb+srv://user:pass@cluster.mongodb.net/babura-ng)"
echo ""
echo "2️⃣  Start Backend:"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "3️⃣  Start Frontend (in new terminal):"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "4️⃣  Open your browser:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:5000/api"
echo ""
echo "📚 Documentation:"
echo "   - README.md: Project overview"
echo "   - API.md: API documentation"
echo "   - ARCHITECTURE.md: System architecture"
echo "   - CONTRIBUTING.md: Development guidelines"
echo ""