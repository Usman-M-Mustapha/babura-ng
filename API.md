# Babura-NG API Documentation

## Base URL

```
http://localhost:5000/api
```

## Authentication

All endpoints except `/auth/register` and `/auth/login` require JWT authentication.

**Header Format**:
```
Authorization: Bearer <token>
```

## Response Format

### Success Response
```json
{
  "data": { ... },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "message": "Error description",
  "error": "Error details"
}
```

## HTTP Status Codes

- `200` - OK (Request successful)
- `201` - Created (Resource created)
- `400` - Bad Request (Invalid input)
- `401` - Unauthorized (No/invalid token)
- `403` - Forbidden (Insufficient permissions)
- `404` - Not Found (Resource not found)
- `500` - Internal Server Error

---

## Authentication Endpoints

### Register User

**Endpoint**: `POST /auth/register`

**Description**: Register a new user account

**Required Fields**:
- `name` (string) - Full name
- `email` (string) - Valid email address
- `password` (string) - Minimum 6 characters

**Optional Fields**:
- `role` (string) - "admin" or "user" (defaults to "user")

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@babura.ng",
  "password": "password123",
  "role": "user"
}
```

**Success Response** (201):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@babura.ng",
    "role": "user"
  }
}
```

**Error Response** (400):
```json
{
  "message": "User already exists"
}
```

---

### Login User

**Endpoint**: `POST /auth/login`

**Description**: Login and receive authentication token

**Required Fields**:
- `email` (string) - User email
- `password` (string) - User password

**Request Body**:
```json
{
  "email": "john@babura.ng",
  "password": "password123"
}
```

**Success Response** (200):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@babura.ng",
    "role": "user"
  }
}
```

**Error Response** (400):
```json
{
  "message": "Invalid password"
}
```

---

## Transaction Endpoints

### Get All Transactions

**Endpoint**: `GET /transactions`

**Description**: Get all transactions (filtered by user if regular user)

**Auth Required**: Yes

**Query Parameters**:
- `status` (optional) - Filter by status (Pending/Completed/Failed)
- `type` (optional) - Filter by type (Sale/Service/Refund)

**Success Response** (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "amount": 5000,
    "type": "Sale",
    "status": "Completed",
    "description": "Product sale",
    "terminalId": "507f1f77bcf86cd799439013",
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

---

### Get Single Transaction

**Endpoint**: `GET /transactions/:id`

**Description**: Get details of a specific transaction

**Auth Required**: Yes

**URL Parameters**:
- `id` (required) - Transaction ID

**Success Response** (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439012",
  "amount": 5000,
  "type": "Sale",
  "status": "Completed",
  "description": "Product sale",
  "terminalId": "507f1f77bcf86cd799439013",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

---

### Create Transaction

**Endpoint**: `POST /transactions`

**Description**: Create a new transaction

**Auth Required**: Yes

**Required Fields**:
- `amount` (number) - Transaction amount
- `type` (string) - Sale/Service/Refund

**Optional Fields**:
- `description` (string) - Transaction description
- `terminalId` (string) - Associated terminal ID

**Request Body**:
```json
{
  "amount": 5000,
  "type": "Sale",
  "description": "Product sale",
  "terminalId": "507f1f77bcf86cd799439013"
}
```

**Success Response** (201):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439012",
  "amount": 5000,
  "type": "Sale",
  "status": "Pending",
  "description": "Product sale",
  "terminalId": "507f1f77bcf86cd799439013",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

---

### Update Transaction

**Endpoint**: `PUT /transactions/:id`

**Description**: Update a transaction

**Auth Required**: Yes

**URL Parameters**:
- `id` (required) - Transaction ID

**Updatable Fields**:
- `amount`
- `type`
- `status`
- `description`

**Request Body**:
```json
{
  "status": "Completed"
}
```

**Success Response** (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439012",
  "amount": 5000,
  "type": "Sale",
  "status": "Completed",
  "description": "Product sale",
  "terminalId": "507f1f77bcf86cd799439013",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

---

### Delete Transaction

**Endpoint**: `DELETE /transactions/:id`

**Description**: Delete a transaction (moves to trash)

**Auth Required**: Yes

**URL Parameters**:
- `id` (required) - Transaction ID

**Success Response** (200):
```json
{
  "message": "Transaction deleted"
}
```

---

## Loan Endpoints

### Get All Loans

**Endpoint**: `GET /loans`

**Description**: Get all loans (filtered by user if regular user)

**Auth Required**: Yes

**Success Response** (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "amount": 50000,
    "status": "Active",
    "dueDate": "2024-02-10T00:00:00Z",
    "loanOfficer": "507f1f77bcf86cd799439013",
    "createdAt": "2024-01-10T10:30:00Z"
  }
]
```

---

### Get Single Loan

**Endpoint**: `GET /loans/:id`

**Description**: Get details of a specific loan

**Auth Required**: Yes

**URL Parameters**:
- `id` (required) - Loan ID

**Success Response** (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439012",
  "amount": 50000,
  "status": "Active",
  "dueDate": "2024-02-10T00:00:00Z",
  "loanOfficer": "507f1f77bcf86cd799439013",
  "createdAt": "2024-01-10T10:30:00Z"
}
```

---

### Create Loan (Admin Only)

**Endpoint**: `POST /loans`

**Description**: Create a new loan for a user

**Auth Required**: Yes (Admin only)

**Required Fields**:
- `userId` (string) - Target user ID
- `amount` (number) - Loan amount
- `dueDate` (string) - ISO 8601 date

**Request Body**:
```json
{
  "userId": "507f1f77bcf86cd799439012",
  "amount": 50000,
  "dueDate": "2024-02-10T00:00:00Z"
}
```

**Success Response** (201):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439012",
  "amount": 50000,
  "status": "Active",
  "dueDate": "2024-02-10T00:00:00Z",
  "loanOfficer": "507f1f77bcf86cd799439013",
  "createdAt": "2024-01-10T10:30:00Z"
}
```

---

### Update Loan

**Endpoint**: `PUT /loans/:id`

**Description**: Update a loan

**Auth Required**: Yes

**URL Parameters**:
- `id` (required) - Loan ID

**Updatable Fields**:
- `amount`
- `status`
- `dueDate`

**Request Body**:
```json
{
  "status": "Settled"
}
```

**Success Response** (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439012",
  "amount": 50000,
  "status": "Settled",
  "dueDate": "2024-02-10T00:00:00Z",
  "loanOfficer": "507f1f77bcf86cd799439013",
  "createdAt": "2024-01-10T10:30:00Z"
}
```

---

## Terminal Endpoints

### Get All Terminals

**Endpoint**: `GET /terminals`

**Description**: Get all terminals

**Auth Required**: Yes

**Success Response** (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "serialNo": "T001",
    "operator": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "John Doe",
      "email": "john@babura.ng"
    },
    "status": "Active",
    "location": "Lagos",
    "lastTransaction": "2024-01-15T10:30:00Z",
    "createdAt": "2024-01-01T00:00:00Z"
  }
]
```

---

### Get Single Terminal

**Endpoint**: `GET /terminals/:id`

**Description**: Get details of a specific terminal

**Auth Required**: Yes

**URL Parameters**:
- `id` (required) - Terminal ID

**Success Response** (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "serialNo": "T001",
  "operator": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "John Doe",
    "email": "john@babura.ng"
  },
  "status": "Active",
  "location": "Lagos",
  "lastTransaction": "2024-01-15T10:30:00Z",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

---

### Create Terminal (Admin Only)

**Endpoint**: `POST /terminals`

**Description**: Create a new terminal

**Auth Required**: Yes (Admin only)

**Required Fields**:
- `serialNo` (string) - Unique serial number
- `location` (string) - Terminal location

**Request Body**:
```json
{
  "serialNo": "T001",
  "location": "Lagos"
}
```

**Success Response** (201):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "serialNo": "T001",
  "status": "Active",
  "location": "Lagos",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

---

### Assign Operator to Terminal

**Endpoint**: `PUT /terminals/:id/assign`

**Description**: Assign an operator to a terminal

**Auth Required**: Yes (Admin only)

**URL Parameters**:
- `id` (required) - Terminal ID

**Required Fields**:
- `operatorId` (string) - User ID of operator

**Request Body**:
```json
{
  "operatorId": "507f1f77bcf86cd799439012"
}
```

**Success Response** (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "serialNo": "T001",
  "operator": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "John Doe",
    "email": "john@babura.ng"
  },
  "status": "Active",
  "location": "Lagos",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

---

## Service Endpoints

### Get All Services

**Endpoint**: `GET /services`

**Description**: Get all available services

**Auth Required**: Yes

**Success Response** (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Terminal Setup",
    "description": "Initial setup of terminals",
    "price": 5000,
    "createdAt": "2024-01-01T00:00:00Z"
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "24/7 Support",
    "description": "Round the clock customer support",
    "price": 2000,
    "createdAt": "2024-01-01T00:00:00Z"
  }
]
```

---

### Create Service (Admin Only)

**Endpoint**: `POST /services`

**Description**: Create a new service

**Auth Required**: Yes (Admin only)

**Required Fields**:
- `name` (string) - Service name
- `price` (number) - Service price

**Optional Fields**:
- `description` (string) - Service description

**Request Body**:
```json
{
  "name": "Terminal Setup",
  "description": "Initial setup of terminals",
  "price": 5000
}
```

**Success Response** (201):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Terminal Setup",
  "description": "Initial setup of terminals",
  "price": 5000,
  "createdAt": "2024-01-01T00:00:00Z"
}
```

---

## User Endpoints

### Get All Users (Admin Only)

**Endpoint**: `GET /users`

**Description**: Get all users (admin only)

**Auth Required**: Yes (Admin only)

**Success Response** (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@babura.ng",
    "role": "user",
    "businessName": "John's Business",
    "phone": "+234 810 XXX XXXX",
    "location": "Lagos",
    "createdAt": "2024-01-01T00:00:00Z"
  }
]
```

---

### Get Current User Profile

**Endpoint**: `GET /users/profile`

**Description**: Get current authenticated user's profile

**Auth Required**: Yes

**Success Response** (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@babura.ng",
  "role": "user",
  "businessName": "John's Business",
  "phone": "+234 810 XXX XXXX",
  "location": "Lagos",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

---

### Update User Profile

**Endpoint**: `PUT /users/:id`

**Description**: Update user profile

**Auth Required**: Yes

**URL Parameters**:
- `id` (required) - User ID

**Updatable Fields**:
- `name`
- `businessName`
- `phone`
- `location`

**Request Body**:
```json
{
  "name": "John Doe Updated",
  "businessName": "Updated Business Name",
  "phone": "+234 811 XXX XXXX",
  "location": "Abuja"
}
```

**Success Response** (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe Updated",
  "email": "john@babura.ng",
  "role": "user",
  "businessName": "Updated Business Name",
  "phone": "+234 811 XXX XXXX",
  "location": "Abuja",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

---

### Delete User (Admin Only)

**Endpoint**: `DELETE /users/:id`

**Description**: Delete a user account

**Auth Required**: Yes (Admin only)

**URL Parameters**:
- `id` (required) - User ID

**Success Response** (200):
```json
{
  "message": "User deleted"
}
```

---

## Error Codes

| Code | Message | Solution |
|------|---------|----------|
| 400 | Bad Request | Check your request body and parameters |
| 401 | Unauthorized | Provide a valid JWT token |
| 403 | Forbidden | You don't have permission for this action |
| 404 | Not Found | The requested resource doesn't exist |
| 500 | Server Error | Try again later or contact support |

---

## Rate Limiting

Currently, no rate limiting is implemented. This will be added in future updates for production deployment.

## Testing

You can test these endpoints using:
- Postman
- curl
- Insomnia
- REST Client VS Code extension

## Support

For API support, please open an issue on GitHub.
