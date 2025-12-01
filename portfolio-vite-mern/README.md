# MERN Portfolio (Vite + React + Express + MongoDB)

## Overview
This is a full-stack portfolio app:
- Frontend: Vite + React (client/)
- Backend: Express + MongoDB (server/)
- Admin can log in and upload resume (PDF) and certificates (images or PDFs).
- Uploaded files are served from `/uploads` and visible to any visitor.

## Quick start

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or Atlas)
- Ports: client 5173, server 5000

### Server
```bash
cd server
cp .env.example .env
# edit .env if needed
npm install
npm run seed   # creates admin user from .env values
npm run dev
```

### Client
```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

Default admin credentials are in `server/.env.example` (use `npm run seed` to create admin).

Enjoy!
