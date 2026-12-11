# HelpDesk – Customer Support Ticketing System
HelpDesk is a customer support ticketing system that simplifies support operations by providing a centralized platform for managing customer requests. Customers can create and track support tickets, agents can manage and resolve assigned issues, and administrators can oversee users, assign tickets, and monitor support activities. Built with Node.js, Express, and MongoDB, the project implements JWT authentication, role-based access control, and RESTful API architecture.

## Tech Stack

- Node.js & Express.js
- MongoDB & Mongoose
- JWT Authentication
- bcryptjs
- express-validator
- Helmet & Morgan

## Features

- User registration and login
- Role-based access control
- Ticket creation and management
- Agent assignment
- Ticket comments
- Filtering and pagination
- Admin dashboard analytics
- User activation and deactivation

## Installation

```bash
git clone YOUR_REPOSITORY_URL
cd helpdesk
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

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| GET | `/api/tickets` | Get tickets |
| POST | `/api/tickets` | Create ticket |
| GET | `/api/tickets/:id` | Get ticket |
| PUT | `/api/tickets/:id` | Update ticket |
| PATCH | `/api/tickets/:id/assign` | Assign ticket |
| POST | `/api/tickets/:id/comments` | Add comment |
| GET | `/api/tickets/analytics` | Dashboard analytics |
