# Babura.ng Backend API

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Create Environment File
Create `.env` file and configure:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=babura_ng
JWT_SECRET=your_secret_key
NODE_ENV=development
```

### 3. Database Setup
Create MySQL database and run schema:
```bash
mysql -u root -p
CREATE DATABASE babura_ng;
USE babura_ng;
source ../database/schema.sql;
```

### 4. Run Server
```bash
npm run dev  # Development with nodemon
npm start   # Production
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `POST /api/auth/register` - Register (Admin only)

### Transactions
- `GET /api/transactions` - Get all transactions
- `POST /api/transactions` - Add transaction
- `GET /api/transactions/:id` - Get transaction details
- `DELETE /api/transactions/:id` - Delete transaction

### Cash Loans
- `GET /api/loans` - Get all loans
- `POST /api/loans` - Add loan
- `POST /api/loans/settle` - Settle loan
- `GET /api/loans/history` - Get settlement history

### Terminals
- `GET /api/terminals` - Get all terminals
- `POST /api/terminals` - Add terminal
- `PUT /api/terminals/:id/reassign` - Reassign terminal
- `DELETE /api/terminals/:id` - Delete terminal

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Add service
- `DELETE /api/services/:id` - Delete service

### Users/Admins
- `GET /api/users` - Get all users
- `POST /api/users` - Add user
- `PUT /api/users/:id` - Edit user
- `PUT /api/users/:id/password` - Change password
- `DELETE /api/users/:id` - Delete user