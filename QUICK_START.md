# 🚀 Quick Start Guide - Babura-NG

Get your Babura-NG Enterprise Management System up and running in minutes!

## Prerequisites

- **Node.js 14+** - [Download here](https://nodejs.org/)
- **MongoDB** - [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (cloud) or local installation
- **Git** - [Download here](https://git-scm.com/)

## Installation (Windows)

### Step 1: Clone the Repository
```bash
git clone https://github.com/Usman-M-Mustapha/babura-ng.git
cd babura-ng
```

### Step 2: Run Setup Script
Double-click `setup.bat` or run in Command Prompt:
```bash
setup.bat
```

This will:
- ✅ Check Node.js installation
- ✅ Install backend dependencies
- ✅ Install frontend dependencies
- ✅ Create `.env` file

### Step 3: Configure MongoDB

1. Open `backend/.env` in a text editor
2. Update the MongoDB URI:

**Option A: MongoDB Atlas (Cloud - Recommended)**
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/babura-ng
JWT_SECRET=your_super_secret_key_here
PORT=5000
NODE_ENV=development
```

**Option B: Local MongoDB**
```
MONGO_URI=mongodb://localhost:27017/babura-ng
JWT_SECRET=your_super_secret_key_here
PORT=5000
NODE_ENV=development
```

### Step 4: Start Development Servers

**Option A: Using batch file (Easiest)**
```bash
start-dev.bat
```

**Option B: Manual (Two terminals required)**

Terminal 1 - Start Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Start Frontend:
```bash
cd frontend
npm start
```

### Step 5: Open in Browser

- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000/api](http://localhost:5000/api)

---

## Installation (Mac/Linux)

### Step 1: Clone the Repository
```bash
git clone https://github.com/Usman-M-Mustapha/babura-ng.git
cd babura-ng
```

### Step 2: Run Setup Script
```bash
chmod +x setup.sh
./setup.sh
```

This will:
- ✅ Check Node.js installation
- ✅ Install backend dependencies
- ✅ Install frontend dependencies
- ✅ Create `.env` file

### Step 3: Configure MongoDB

1. Open `backend/.env`:
```bash
nano backend/.env
```

2. Update the MongoDB URI (see Windows section above)

### Step 4: Start Development Servers

**Option A: Using shell script**
```bash
chmod +x start-dev.sh
./start-dev.sh
```

**Option B: Manual (Two terminals required)**

Terminal 1:
```bash
cd backend && npm run dev
```

Terminal 2:
```bash
cd frontend && npm start
```

### Step 5: Open in Browser

- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000/api](http://localhost:5000/api)

---

## Test Login Credentials

After first run, you can create an account or use:

**Admin Account** (create one first):
- Email: `admin@babura.ng`
- Password: `admin123`

**User Account** (create one first):
- Email: `user@babura.ng`
- Password: `user123`

---

## MongoDB Setup

### Using MongoDB Atlas (Cloud - Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a new cluster
4. Create a database user (username/password)
5. Get connection string (looks like: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`)
6. Update in `backend/.env`

### Using Local MongoDB

**Windows:**
```bash
# Download from https://www.mongodb.com/try/download/community
# Run installer and follow setup wizard
# MongoDB will run as a service
```

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

---

## Troubleshooting

### "Node.js not found"
- Install Node.js from [nodejs.org](https://nodejs.org/)
- Restart your terminal/command prompt

### "Cannot connect to MongoDB"
- Check MongoDB URI in `backend/.env`
- Make sure MongoDB is running
- For Atlas, whitelist your IP address

### "Port 3000 already in use"
```bash
# Find and kill process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :3000
kill -9 <PID>
```

### "Port 5000 already in use"
```bash
# Same as above but for port 5000
```

### npm packages not installing
```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install
```

---

## Project Structure

```
babura-ng/
├── frontend/                 # React application
│   ├── src/
│   │   ├── pages/
│   │   │   ├── admin/       # Admin dashboard pages
│   │   │   └── user/        # User dashboard pages
│   │   ├── components/      # Reusable components
│   │   └── App.js
│   └── package.json
│
├── backend/                  # Express.js API
│   ├── models/              # Database schemas
│   ├── routes/              # API endpoints
│   ├── middleware/          # Custom middleware
│   ├── server.js            # Main server file
│   └── package.json
│
├── README.md                # Full documentation
├── API.md                   # API documentation
├── ARCHITECTURE.md          # System design
├── CONTRIBUTING.md          # Development guidelines
├── setup.sh / setup.bat     # Setup scripts
└── start-dev.sh / start-dev.bat  # Start development servers
```

---

## Next Steps

1. ✅ Read [README.md](README.md) for full documentation
2. ✅ Check [API.md](API.md) for API endpoints
3. ✅ Review [ARCHITECTURE.md](ARCHITECTURE.md) for system design
4. ✅ See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines

---

## Need Help?

- 📚 Check documentation files
- 🐛 Open an issue on GitHub
- 💬 Review the code comments
- 📧 Contact the development team

---

**Enjoy building with Babura-NG! 🚀**
