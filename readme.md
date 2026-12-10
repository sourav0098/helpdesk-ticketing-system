# HelpDesk – Customer Support Ticketing System

A full-stack customer support ticketing platform designed to help customers submit support requests and allow support agents to manage, assign, and resolve tickets.

## 🚀 Project Overview

HelpDesk is a learning project focused on building a real-world REST API and full-stack application using modern web technologies.

The platform will support customer registration, ticket management, agent assignment, ticket conversations, and dashboard analytics.

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs

### Frontend
- React
- JavaScript
- CSS

### Tools
- Git & GitHub
- Postman
- MongoDB Atlas

## ✨ Features

- [x] User registration
- [x] Password hashing with bcrypt
- [x] Duplicate email protection
- [x] MongoDB database integration
- [x] User, Ticket, and Comment models
- [x] Ticket creation API implementation
- [ ] User login and JWT authentication
- [ ] Role-based access control (Customer, Agent, Admin)
- [ ] Create, view, update, and delete tickets
- [ ] Assign tickets to support agents
- [ ] Ticket comments and conversations
- [ ] Ticket status and priority management
- [ ] Dashboard and analytics
- [ ] React frontend
- [ ] Deployment

## 📁 Project Structure

```text
helpdesk/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── ticketController.js
├── middleware/
├── models/
│   ├── User.js
│   ├── Ticket.js
│   └── Comment.js
├── routes/
│   ├── authRoutes.js
│   └── ticketRoutes.js
├── .env
├── .gitignore
├── index.js
└── package.json
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/helpdesk-ticketing-system.git
```

### 2. Navigate to the project directory

```bash
cd helpdesk-ticketing-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

### 5. Start the development server

```bash
npm run dev
```

The API will run at:

`http://localhost:3000`

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/tickets` | Create a support ticket |

## 📌 Project Status

Currently under development. Backend authentication, ticket management, and frontend functionality are being implemented incrementally.