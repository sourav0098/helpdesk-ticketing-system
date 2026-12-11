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
- [x] Role-based authorization (Customer, Agent, Admin)
- [x] MongoDB integration
- [x] Ticket creation and retrieval
- [x] Retrieve individual tickets by ID
- [x] Ticket filtering by status and priority
- [x] Ticket pagination
- [x] Ticket update and deletion APIs
- [x] Add and retrieve ticket comments
- [x] Agent listing API
- [x] Ticket assignment API
- [x] Agent account creation controller
- [ ] Complete admin user management
- [ ] Dashboard and analytics
- [ ] React frontend
- [ ] API validation and security improvements
- [ ] Testing and deployment

## Installation

```bash
git clone https://github.com/YOUR_USERNAME/helpdesk-ticketing-system.git
cd helpdesk-ticketing-system
npm install
```

Create a `.env` file in the project root:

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

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a customer | Public |
| POST | `/api/auth/login` | Login | Public |
| GET | `/api/auth/agents` | Retrieve all agents | Admin |

### Tickets

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/tickets` | Create a ticket | Customer |
| GET | `/api/tickets` | Retrieve tickets with filters and pagination | Authenticated |
| GET | `/api/tickets/:id` | Retrieve a single ticket | Authenticated |
| PUT | `/api/tickets/:id` | Update a ticket | Authenticated |
| DELETE | `/api/tickets/:id` | Delete a ticket | Admin |
| PATCH | `/api/tickets/:id/assign` | Assign a ticket to an agent | Admin |

### Comments

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/tickets/:id/comments` | Add a comment | Authenticated |
| GET | `/api/tickets/:id/comments` | Retrieve ticket comments | Authenticated |

## Authentication

Protected routes require a JWT:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Project Status

Currently under development. The core backend functionality is being built, including authentication, role-based access, ticket management, comments, and agent assignment. The next phase will focus on completing user management, improving API security, testing, and building the React frontend.
