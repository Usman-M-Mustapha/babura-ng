# Complete Setup & Run Guide - Babura-NG

## 📥 Download

### Get the Complete Project

1. **GitHub Download:**
   - Go to: https://github.com/Usman-M-Mustapha/babura-ng
   - Click **Code** → **Download ZIP**
   - Extract to your computer

2. **Or Git Clone:**
   ```bash
   git clone https://github.com/Usman-M-Mustapha/babura-ng.git
   ```

---

## 📂 Installation

### Step 1: Move to htdocs

**Windows:**
```
C:\xampp\htdocs\babura-ng\  ← Put entire folder here
```

**Mac:**
```
/Applications/XAMPP/htdocs/babura-ng/
```

**Linux:**
```
/opt/lampp/htdocs/babura-ng/
```

### Step 2: Run Setup Script

**Windows:**
- Double-click `setup-xampp.bat`
- OR open Command Prompt and run: `setup-xampp.bat`

**Mac/Linux:**
```bash
chmod +x setup-xampp.sh
./setup-xampp.sh
```

This will:
- ✅ Check Node.js
- ✅ Install backend packages
- ✅ Create .env file

---

## 🔧 Configure MongoDB

### Edit backend/.env

```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/babura-ng
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

**Get MongoDB:**
- Free Cloud: https://www.mongodb.com/cloud/atlas
- Or Local: https://www.mongodb.com/try/download/community

---

## ▶️ Run the Application

### 1. Start XAMPP

**Windows:**
- Open XAMPP Control Panel
- Click **Start** next to Apache

**Mac/Linux:**
```bash
/Applications/XAMPP/xamppfiles/bin/lampp start
```

### 2. Start Backend Server

**Open Command Prompt/Terminal:**

```bash
cd babura-ng/backend
npm run dev
```

Keep this window open! ✅

### 3. Open Browser

```
http://localhost/babura-ng
```

You'll see:
- Welcome page with status checker
- Click "Launch App" button
- App loads on http://localhost:3000

---

## 🎯 Access Points

| What | URL |
|------|-----|
| Welcome Page | http://localhost/babura-ng |
| Application | http://localhost/babura-ng/app |
| Documentation | http://localhost/babura-ng/docs |
| Backend API | http://localhost:5000/api |

---

## 📋 Files Included

- `COMPLETE_SETUP_GUIDE.md` - Full detailed guide
- `setup-xampp.bat` - Windows setup script
- `setup-xampp.sh` - Mac/Linux setup script
- `index.html` - Welcome page
- `config.json` - Configuration
- `backend/` - Node.js API
- `frontend/` - React source
- Documentation files

---

## ✅ Checklist

- [ ] Downloaded project
- [ ] Moved to htdocs
- [ ] Node.js installed
- [ ] Ran setup script
- [ ] Configured MongoDB in .env
- [ ] XAMPP Apache running
- [ ] Backend server running (`npm run dev`)
- [ ] Opened http://localhost/babura-ng
- [ ] Clicked "Launch App"

---

## 🚀 Ready to Go!

Your app is now running!

Read `COMPLETE_SETUP_GUIDE.md` for detailed instructions.
