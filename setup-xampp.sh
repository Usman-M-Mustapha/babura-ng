#!/bin/bash
# Complete Setup for XAMPP Deployment
# Run this in the babura-ng folder

echo ""
echo "================================================"
echo "  BABURA-NG COMPLETE SETUP"
echo "  XAMPP htdocs Deployment"
echo "================================================"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo ""
    echo "ERROR: Node.js not installed!"
    echo "Please install from: https://nodejs.org/"
    echo ""
    exit 1
fi

echo "[OK] Node.js is installed"
echo ""

# Install Backend
echo "================================================"
echo "  Installing Backend..."
echo "================================================"
echo ""

cd backend
echo "Installing dependencies (this may take a few minutes)..."
npm install

if [ $? -ne 0 ]; then
    echo ""
    echo "[ERROR] Failed to install backend!"
    echo ""
    cd ..
    exit 1
fi

echo ""
echo "[OK] Backend dependencies installed!"
echo ""

cd ..

# Create .env if it doesn't exist
if [ ! -f backend/.env ]; then
    echo ""
    echo "Creating .env file..."
    cp backend/.env.example backend/.env
    echo "[OK] .env created"
    echo ""
    echo "IMPORTANT: Edit backend/.env and add your MongoDB URI!"
    echo ""
fi

echo ""
echo "================================================"
echo "  SETUP COMPLETE!"
echo "================================================"
echo ""
echo ""
echo "NEXT STEPS:"
echo ""
echo "1. CONFIGURE MONGODB:"
echo "   - Edit backend/.env"
echo "   - Add your MongoDB connection string"
echo ""
echo "2. START XAMPP:"
echo "   - Open XAMPP Control Panel"
echo "   - Click START next to Apache"
echo ""
echo "3. START BACKEND SERVER:"
echo "   - Open Terminal"
echo "   - Type: cd backend"
echo "   - Type: npm run dev"
echo "   - Keep this window open!"
echo ""
echo "4. OPEN IN BROWSER:"
echo "   - Go to: http://localhost/babura-ng"
echo ""
echo "5. CLICK \"LAUNCH APP\" BUTTON"
echo ""
echo ""
echo "FOLDER LOCATION:"
echo "This should be in: /opt/lampp/htdocs/babura-ng/"
echo ""
echo "API WILL RUN ON: http://localhost:5000/api"
echo ""
