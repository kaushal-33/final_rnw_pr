# Clean Slate — SaaS Subscription Manager

A full-stack MERN application for managing SaaS subscriptions with role-based access control.

## Tech Stack

- **Backend**: Node.js, Express, MongoDB/Mongoose, JWT, Zod
- **Frontend**: React (Vite), React Router

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### Backend Setup
```bash
cd server
npm install
cp .env.example .env    # Edit with your values
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

The frontend dev server proxies `/api` requests to the backend at `http://localhost:5000`.

## Project Structure

```
server/     # Express API (Controller → Service → Repository)
client/     # React SPA (Vite)
```

## Default Roles
- `user` — Can view dashboard, subscribe to plans
- `admin` — Full access: plan CRUD, global stats
- `moderator` — Defined, extensible for future permissions
