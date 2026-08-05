# Babura-NG - Deployed on XAMPP htdocs

## 🚀 Quick Start

### Access Points:
- **Frontend**: http://localhost/babura-ng
- **Backend API**: http://localhost:5000/api
- **Welcome Page**: http://localhost/babura-ng/index.html

---

## ⚙️ Required Setup

### Step 1: Start Backend Server

```bash
cd backend
npm install  # (if not already installed)
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB connected
```

### Step 2: Access Frontend

Open browser and go to:
```
http://localhost/babura-ng
```

You'll see the welcome page with status checker.

---

## 📁 Folder Structure

```
babura-ng/  (in htdocs)
├── index.html              ← Welcome page
├── config.json             ← Configuration
├── app/                    ← React App (built)
│   ├── index.html
│   └── ...
├── docs/                   ← Documentation
│   ├── index.html
│   └── ...
├── backend/                ← Node.js API (run separately!)
│   ├── server.js
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── package.json
└── README.md
```

---

## 🔑 Important Notes

### Backend Must Run Separately!

The backend API is NOT served by Apache. It runs independently on port 5000:

```bash
cd backend
npm run dev
```

Keep this terminal open while using the app!

---
## 🗄️ Database Configuration

Edit `backend/.env`:

```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/babura-ng
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

---

## 🔌 API Endpoints

All available at: `http://localhost:5000/api`

### Auth
- `POST /auth/register` - Create account
- `POST /auth/login` - Login

### Transactions
- `GET /transactions` - List
- `POST /transactions` - Create
- `PUT /transactions/:id` - Update
- `DELETE /transactions/:id` - Delete

### Users
- `GET /users` - List (admin)
- `GET /users/profile` - Your profile
- `PUT /users/:id` - Update

### Loans
- `GET /loans` - List
- `POST /loans` - Create (admin)

### Terminals
- `GET /terminals` - List
- `POST /terminals` - Create (admin)

### Services
- `GET /services` - List
- `POST /services` - Create (admin)

---

## 🧪 Test Credentials

Create your own account in the app, or use:
- **Email**: `test@babura.ng`
- **Password**: `test123`

---

## 📚 Full Documentation

- See `docs/index.html` in the app
- Check `../README.md` for full project info
- See `../API.md` for API details
- See `../ARCHITECTURE.md` for system design

---

## 🐛 Troubleshooting

### "Cannot connect to backend"
- Make sure backend is running: `cd backend && npm run dev`
- Check `backend/.env` has correct MongoDB URI
- Verify backend is on port 5000

### "Port 5000 already in use"
```bash
netstat -ano | findstr :5000
taskkill /PID <number> /F
```

### "MongoDB connection error"
- Check MongoDB URI in `.env`
- Make sure MongoDB is running (local or Atlas)
- Verify username/password

---

## 🚀 Deployment

This setup is for **local development** using XAMPP.

For production deployment:
1. Build the React app: `cd frontend && npm run build`
2. Copy build folder to `public/`
3. Deploy backend separately (Heroku, Railway, etc.)
4. Update backend URL in frontend config

---

**Enjoy using Babura-NG!** 🎉
