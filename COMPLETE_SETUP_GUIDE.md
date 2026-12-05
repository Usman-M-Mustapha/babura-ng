# 🚀 COMPLETE DEPLOYMENT GUIDE - Download & Run

## 📥 STEP 1: Download Everything

### Option A: Download as ZIP (Easiest)

1. Go to: https://github.com/Usman-M-Mustapha/babura-ng
2. Click **"Code"** button (green button)
3. Click **"Download ZIP"**
4. Extract to your computer

### Option B: Clone with Git

```bash
git clone https://github.com/Usman-M-Mustapha/babura-ng.git
```

---

## 📂 STEP 2: Move to XAMPP htdocs

### Windows:

1. Open File Explorer
2. Go to: `C:\xampp\htdocs` (or wherever XAMPP is installed)
3. Paste the `babura-ng` folder there

**Result:**
```
C:\xampp\htdocs\babura-ng\  ← Entire project here
```

### Mac:

1. Open Finder
2. Go to: `/Applications/XAMPP/htdocs`
3. Paste the `babura-ng` folder

### Linux:

```bash
cp -r babura-ng /opt/lampp/htdocs/
```

---

## ⚙️ STEP 3: Install Node.js (If Not Already Installed)

### Check if installed:

```bash
node -v
npm -v
```

### If not installed:

Download from: https://nodejs.org/ (LTS version)

---

## 📦 STEP 4: Install Backend Dependencies

### Windows (Command Prompt):

```bash
cd C:\xampp\htdocs\babura-ng\backend
npm install
```

### Mac/Linux:

```bash
cd /Applications/XAMPP/htdocs/babura-ng/backend
npm install
```

**Wait for installation to complete** (2-5 minutes)...

---

## 🗄️ STEP 5: Setup MongoDB

### Option A: MongoDB Atlas (Cloud - Recommended)

1. Go to: https://www.mongodb.com/cloud/atlas
2. Sign up (free)
3. Create a cluster
4. Create a database user
5. Get connection string
6. Copy it

### Option B: Local MongoDB

Download from: https://www.mongodb.com/try/download/community

---

## 🔧 STEP 6: Configure .env File

1. Open `babura-ng/backend` folder
2. Find `.env` file (or `.env.example`)
3. Open with Notepad
4. Update:

```env
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/babura-ng
JWT_SECRET=your_secret_key_make_it_long_and_random_12345
PORT=5000
NODE_ENV=development
```

5. Save the file

---

## 🔌 STEP 7: Start XAMPP

### Windows:

1. Open XAMPP Control Panel
2. Click **Start** next to "Apache"
3. Click **Start** next to "MySQL" (if needed)

### Mac/Linux:

```bash
/Applications/XAMPP/xamppfiles/bin/lampp start
```

---

## 🚀 STEP 8: Start Backend Server

**Open Command Prompt/Terminal:**

```bash
cd C:\xampp\htdocs\babura-ng\backend
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB connected
```

**Keep this window open!** ✅

---

## 🌐 STEP 9: Open in Browser

### Welcome Page:
```
http://localhost/babura-ng
```

### The app has a status checker:
- ✅ Shows if backend is running
- ✅ Shows if database is connected
- ✅ Click "Launch App" button

---

## 🎯 Access Points

| Component | URL |
|-----------|-----|
| **Welcome/Home** | http://localhost/babura-ng |
| **Application** | http://localhost/babura-ng/app/index.html |
| **Documentation** | http://localhost/babura-ng/docs/index.html |
| **Backend API** | http://localhost:5000/api |

---

## 🔐 First Time Login

1. Click "Launch App" button
2. Click "Sign Up" to create account
3. Create your first account
4. Login with your credentials

OR use test account:
- Email: `test@babura.ng`
- Password: `test123`

---

## 📋 File Structure in htdocs

```
C:\xampp\htdocs\babura-ng\
├── index.html              ← Welcome page
├── config.json             ← Configuration
├── DEPLOYMENT.md           ← Deployment guide
├── README.md               ← Full docs
├── API.md                  ← API documentation
├── ARCHITECTURE.md         ← System design
├── backend/                ← Node.js API (run separately)
│   ├── server.js
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── .env                ← MongoDB URI config
│   └── package.json
├── frontend/               ← React source code
│   ├── src/
│   ├── public/
│   └── package.json
└── app/                    ← Built React app (served by Apache)
    └── (generated after npm run build)
```

---

## 🔄 Daily Usage

### Every time you want to use the app:

1. **Start XAMPP Apache** (Windows: XAMPP Control Panel)
2. **Start Backend Server:**
   ```bash
   cd C:\xampp\htdocs\babura-ng\backend
   npm run dev
   ```
3. **Open browser:**
   ```
   http://localhost/babura-ng
   ```
4. **Click "Launch App"**

---

## ⚠️ Important Notes

### Backend Must Run Separately

The backend API runs on **port 5000**, NOT served by Apache:

```bash
cd backend
npm run dev
```

Keep this terminal open!

### Don't Close Backend Terminal

If you close the backend terminal, the app will stop working.

### XAMPP Must Be Running

Apache must be running for frontend to load.

---

## 🐛 Troubleshooting

### "Cannot connect to backend"
```
✅ Make sure backend is running
✅ Check terminal for errors
✅ Verify MongoDB URI in .env
✅ Check if port 5000 is free
```

### "Port 5000 already in use"

**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <number> /F
```

**Mac/Linux:**
```bash
lsof -i :5000
kill -9 <PID>
```

### "MongoDB connection error"

```
✅ Check MongoDB URI in backend/.env
✅ Make sure MongoDB is running
✅ Verify username and password
✅ Check if cluster is whitelisted (for Atlas)
```

### "Node modules not found"

```bash
cd backend
npm install
```

---

## 📚 Documentation Files

All included in the folder:

- **README.md** - Project overview
- **API.md** - All API endpoints
- **ARCHITECTURE.md** - System design
- **CONTRIBUTING.md** - Development guidelines
- **DEPLOYMENT.md** - Deployment info
- **QUICK_START.md** - Quick setup
- **RUN_LOCALLY.md** - Local setup

---

## ✅ Checklist Before First Run

- [ ] Downloaded and extracted project
- [ ] Moved to `C:\xampp\htdocs\babura-ng`
- [ ] Installed Node.js
- [ ] Ran `npm install` in backend folder
- [ ] Configured MongoDB URI in `.env`
- [ ] XAMPP Apache is running
- [ ] Backend server started (`npm run dev`)
- [ ] Opened http://localhost/babura-ng in browser

---

## 🎉 You're Ready!

Your Babura-NG application is now running locally!

**Frontend:** http://localhost/babura-ng
**Backend:** http://localhost:5000/api

Enjoy! 🚀

---

## 📞 Need Help?

Check these files:
- `README.md` - Full documentation
- `API.md` - API reference
- `ARCHITECTURE.md` - System design
- `DEPLOYMENT.md` - Deployment guide

Or open an issue on GitHub! 🐛
