# Babura-NG Enterprise Management System

A comprehensive enterprise management system built with the MERN stack (MongoDB, Express, React, Node.js) designed for Nigerian businesses to manage transactions, loans, terminals, and services efficiently.

## Features

- **User Authentication**: Secure login and registration for admins and users
- **Transaction Management**: Track and manage all business transactions
- **Loan Management**: Apply for, track, and settle loans
- **Terminal Management**: Manage payment terminals and operators
- **Service Management**: Offer and subscribe to premium services
- **User Profiles**: Maintain detailed business profiles
- **Admin Dashboard**: Comprehensive dashboard for administrators
- **User Dashboard**: Personal dashboard with key metrics
- **Trash/Recycle Bin**: Safely delete and restore items
- **Reports**: Generate monthly reports and transaction history

## Tech Stack

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- Axios
- React Hooks

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose ODM
- JWT Authentication
- bcryptjs for password hashing
- express-validator for input validation

### Tools & Services
- Git & GitHub
- npm/yarn
- MongoDB Atlas (cloud database)
- Nodemon (development)

## Project Structure

```
babura-ng/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   │   ├── Dashboard.js
│   │   │   │   ├── Transactions.js
│   │   │   │   ├── Loans.js
│   │   │   │   ├── Terminals.js
│   │   │   │   ├── Services.js
│   │   │   │   ├── Users.js
│   │   │   │   ├── Trash.js
│   │   │   │   └── Report.js
│   │   │   └── user/
│   │   │       ├── Dashboard.js
│   │   │       ├── Transactions.js
│   │   │       ├── Loans.js
│   │   │       ├── Services.js
│   │   │       ├── Terminals.js
│   │   │       └── Profile.js
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Transaction.js
│   │   ├── Loan.js
│   │   ├── Terminal.js
│   │   └── Service.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── transactions.js
│   │   ├── loans.js
│   │   ├── terminals.js
│   │   ├── services.js
│   │   └── users.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB URI and JWT secret

5. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Transactions
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/:id` - Get single transaction
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Loans
- `GET /api/loans` - Get all loans
- `GET /api/loans/:id` - Get single loan
- `POST /api/loans` - Create loan (admin only)
- `PUT /api/loans/:id` - Update loan

### Terminals
- `GET /api/terminals` - Get all terminals
- `GET /api/terminals/:id` - Get single terminal
- `POST /api/terminals` - Create terminal (admin only)
- `PUT /api/terminals/:id/assign` - Assign operator to terminal

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create service (admin only)

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/:id` - Update user profile
- `DELETE /api/users/:id` - Delete user (admin only)

## Usage

### For Admins
1. Login with admin credentials
2. Access the Admin Dashboard
3. Manage transactions, loans, terminals, services, and users
4. Generate reports and view trash/deleted items

### For Users
1. Register or login with your credentials
2. Access your personal User Dashboard
3. Record transactions and request loans
4. Subscribe to services and manage your terminals
5. Update your profile information

## Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Input validation with express-validator
- Role-based access control (Admin/User)
- Protected routes and endpoints
- CORS enabled for cross-origin requests

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines.

## Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for system architecture details.

## API Documentation

See [API.md](./API.md) for detailed API documentation.

## License

MIT License - see LICENSE file for details

## Author

Usman M. Mustapha

## Support

For issues and questions, please open an issue on GitHub.
