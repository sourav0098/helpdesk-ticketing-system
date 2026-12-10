# HelpDesk – Customer Support Ticketing System

A full-stack customer support ticketing platform built with Node.js, Express, MongoDB, and React.

## Tech Stack

- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Authentication:** JWT, bcryptjs
- **Frontend:** React, JavaScript, CSS
- **Tools:** Git, GitHub, Postman, MongoDB Atlas

## Features

- [x] User registration and login
- [x] Password hashing with bcrypt
- [x] JWT authentication
- [x] Authentication middleware
- [x] Protected API routes
- [x] MongoDB integration
- [x] Ticket creation API
- [ ] Role-based access control
- [ ] Ticket assignment and management
- [ ] Comments and conversations
- [ ] Dashboard and analytics
- [ ] React frontend
- [ ] Deployment

## Installation

```bash
git clone https://github.com/YOUR_USERNAME/helpdesk-ticketing-system.git
cd helpdesk-ticketing-system
npm install
```

Create a `.env` file:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
```

Start the development server:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/tickets` | Create ticket (protected) |

Protected routes require:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Project Status

Currently under development. Authentication and basic ticket creation are implemented.