# 🚀 BABURA-NG - Complete Project for XAMPP (localhost)

## ✅ What's Included

### 1. **Complete Enterprise Management System**
   - ✅ User Dashboard (6 pages)
   - ✅ Admin Dashboard (8 pages)
   - ✅ React Frontend (modern UI)
   - ✅ Node.js Backend (Express API)
   - ✅ MongoDB Database

### 2. **Ready for XAMPP**
   - ✅ index.html welcome page
   - ✅ Configured for http://localhost/babura-ng
   - ✅ Backend runs on http://localhost:5000
   - ✅ All setup scripts included

### 3. **Bonus Features**
   - ✅ Digital Clock (multiple time zones)
   - ✅ Complete documentation
   - ✅ API reference guide
   - ✅ System architecture docs

---

## 🎯 3-STEP INSTALLATION

### STEP 1: Download & Extract

1. Download ZIP from GitHub: https://github.com/Usman-M-Mustapha/babura-ng
2. Extract to: `C:\xampp\htdocs\babura-ng`

### STEP 2: Run Setup

Double-click: **`setup-xampp.bat`** (Windows)

Or run in Command Prompt:
```bash
setup-xampp.bat
```

This will:
- ✅ Check Node.js
- ✅ Install all backend packages
- ✅ Create .env file
- ✅ Ready to go!

### STEP 3: Start Everything

**Terminal 1 - Start Backend:**
```bash
cd backend
npm run dev
```

You'll see:
```
Server running on port 5000
MongoDB connected
```

**Browser:**
```
http://localhost/babura-ng
```

---

## 🌐 Access Your App

| Component | URL | Status |
|-----------|-----|--------|
| **Main App** | http://localhost/babura-ng | ✅ Ready |
| **Backend API** | http://localhost:5000/api | ✅ Running |
| **Welcome Page** | http://localhost/babura-ng/index.html | ✅ Ready |
| **Digital Clock** | http://localhost/babura-ng/tools/digital-clock.html | ✅ Bonus |

---

## 📋 First-Time Setup

### 1. Configure MongoDB

Edit: `backend/.env`

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/babura-ng
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

**Get Free MongoDB:**
- https://www.mongodb.com/cloud/atlas (free tier)

### 2. Start XAMPP

- Open XAMPP Control Panel
- Click **Start** next to Apache

### 3. Start Backend

```bash
cd backend
npm run dev
```

### 4. Open App

```
http://localhost/babura-ng
```

---

## 📁 Project Structure

```
babura-ng/
├── 📄 index.html                    ← Welcome page (first page you see)
├── 📄 setup-xampp.bat              ← Run this to install (Windows)
├── 📄 setup-xampp.sh               ← Run this to install (Mac/Linux)
├── 📄 DOWNLOAD_AND_RUN.md          ← Quick start guide
├── 📄 COMPLETE_SETUP_GUIDE.md      ← Detailed guide
├── 📄 README.md                    ← Full documentation
├── 📄 API.md                       ← API endpoints
├── 📄 ARCHITECTURE.md              ← System design
│
├── 📂 backend/                     ← Node.js API (runs on port 5000)
│   ├── server.js                   ← Main server file
│   ├── models/                     ← Database schemas
│   ├── routes/                     ← API endpoints
│   ├── middleware/                 ← Auth, validation
│   ├── .env.example               ← Environment template
│   └── package.json               ← Dependencies
│
├── 📂 frontend/                    ← React source code
│   ├── src/
│   │   ├── pages/
│   │   │   ├── admin/             ← Admin dashboard pages
│   │   │   └── user/              ← User dashboard pages
│   │   ├── components/
│   │   └── App.js
│   ├── public/
│   └── package.json
│
└── 📂 tools/                       ← Bonus tools
    ├── digital-clock.html         ← Time zone clock
    └── DIGITAL_CLOCK_README.md    ← How to use it
```

---

## 🔧 How It Works

### Frontend (http://localhost/babura-ng)
- Served by XAMPP Apache
- React application
- Runs in your browser
- Communicates with backend API

### Backend (http://localhost:5000)
- Node.js Express server
- Runs separately (NOT by Apache)
- Provides all API endpoints
- Connects to MongoDB

### Database (MongoDB)
- Cloud: MongoDB Atlas (recommended)
- Local: MongoDB Community Edition
- Stores all data

---

## ✨ Features

### User Features
- ✅ Create account & login
- ✅ Dashboard with statistics
- ✅ Record transactions
- ✅ Request loans
- ✅ Subscribe to services
- ✅ Manage terminals
- ✅ Update profile

### Admin Features
- ✅ View all users
- ✅ View all transactions
- ✅ Manage loans
- ✅ Manage terminals
- ✅ Manage services
- ✅ View reports
- ✅ Trash/recycle bin

---

## 🎯 Quick Commands

```bash
# Install backend
cd backend
npm install

# Start backend
cd backend
npm run dev

# Install frontend
cd frontend
npm install

# Start frontend (for development)
cd frontend
npm start

# Access app
http://localhost/babura-ng
```

---

## 🐛 Troubleshooting

### "Cannot access http://localhost/babura-ng"
- Check XAMPP Apache is running
- Make sure folder is in C:\xampp\htdocs\babura-ng
- Refresh browser

### "Cannot connect to backend"
- Make sure backend is running (`npm run dev`)
- Check MongoDB URI in .env
- Keep backend terminal open

### "MongoDB connection error"
- Check .env file has correct URI
- Verify MongoDB is running or Atlas connected
- Check username/password

### "Port 5000 already in use"
```bash
netstat -ano | findstr :5000
taskkill /PID <number> /F
```

---

## 📚 Documentation

All guides included:
- **README.md** - Project overview
- **DOWNLOAD_AND_RUN.md** - Quick start (5 min)
- **COMPLETE_SETUP_GUIDE.md** - Detailed instructions
- **API.md** - All endpoints with examples
- **ARCHITECTURE.md** - How system works
- **CONTRIBUTING.md** - Development guide

---

## 🎓 Test Accounts

Create your own in the app, or use:
```
Email: test@babura.ng
Password: test123
```

---

## 💡 Pro Tips

1. **Keep backend running** - Don't close the backend terminal
2. **Check status page** - http://localhost/babura-ng shows backend status
3. **Save MongoDB URI** - Keep it safe for reference
4. **Use digital clock** - Great for international teams
5. **Read docs** - All in markdown files included

---

## ✅ Checklist

- [ ] Downloaded project
- [ ] Extracted to C:\xampp\htdocs\babura-ng
- [ ] Ran setup-xampp.bat
- [ ] Installed Node.js (if needed)
- [ ] Configured MongoDB in .env
- [ ] Started XAMPP Apache
- [ ] Started backend (npm run dev)
- [ ] Opened http://localhost/babura-ng
- [ ] Created account or logged in
- [ ] Explored admin/user dashboards

---

## 🚀 You're Ready!

Your complete enterprise management system is ready to use!

**Main URL:** http://localhost/babura-ng

**Backend API:** http://localhost:5000/api

**Documentation:** Check README.md and other .md files

Enjoy! 🎉
