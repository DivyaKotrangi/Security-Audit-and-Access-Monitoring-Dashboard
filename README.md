
# SecureWatch – Security Audit & Access Monitoring Dashboard

## Project Overview

SecureWatch is a MERN stack web application designed to monitor user activities, track login attempts, and identify suspicious login behavior.

It provides administrators with a dashboard to monitor security events, review audit logs, and manage security alerts.

## Key Features

- User registration and authentication.
- Role-based access control (Admin and User).
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Tracking successful and failed login attempts.
- Detection of repeated failed login attempts.
- Automatic security alerts for suspicious login activity.
- User activity and audit logs.
- Admin dashboard with security statistics.
- Logout activity tracking.

## Technology Stack

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Project Structure

```text
Security-audit-dashboard/
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── .env.example
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Security-audit-dashboard
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ADMIN_NAME=your_admin_name
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Create the admin account:

```bash
node scripts/createAdmin.js
```

Start the backend:

```bash
node server.js
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example` as a reference.

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Login |
| POST | /api/auth/logout | Logout |
| GET | /api/admin/stats | Dashboard statistics |
| GET | /api/admin/audit-logs | View audit logs |
| GET | /api/admin/security-alerts | View security alerts |

Admin endpoints require authentication and admin authorization.

## Security Measures

- Password hashing with bcrypt.
- JWT authentication.
- Role-based authorization.
- Failed login tracking.
- Repeated failed login detection.
- Security alert generation.
- Audit logging.

## Testing

The project includes test scripts for authentication, admin access, and repeated failed login detection.

## Environment Variables

Never upload actual `.env` files, passwords, database credentials, or JWT secrets to GitHub.

Use `.env.example` files as configuration templates.

## Deployment

The application is intended to be deployed with:
- Frontend: Vercel or Netlify.
- Backend: Render or another Node.js hosting provider.
- Database: MongoDB Atlas.

Live application URL: To be added after deployment.

## Author

Divya Kotrangi

