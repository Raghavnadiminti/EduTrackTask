# EduTrack — Student Management Web Application

A modern, responsive SaaS-style Student Management Web Application built with React, Tailwind CSS, Node.js, Express, and MongoDB (Mongoose).

## Features

- **Modern SaaS Dashboard**: Clean, minimal UI inspired by Linear, Vercel, and Notion with Indigo/Deep Violet accents.
- **Dashboard Overview**: Live statistics for Total Students, Class XI, Class XII, and Active Streams.
- **Student Directory**: Desktop data table and responsive mobile cards with initials avatars, pill badges, and career interest tags.
- **Full CRUD Operations**: Add, view, edit, and delete students with slide-over drawer forms, inline validation, and confirmation dialogs.
- **Search & Filtering**: Instant search by student name combined with Class (`XI`, `XII`) and Stream (`Science PCM`, `Science PCB`, `Commerce`, `Arts/Humanities`) filters.
- **REST API**: Modular Express.js backend with Mongoose schema validation, ObjectId validation, and centralized error handling.

## Project Structure

```text
student-management/
├── client/                 # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── services/       # API service layer (api.js)
│   │   ├── utils/          # Constants & helpers
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/                 # Node.js + Express + Mongoose backend
│   ├── config/             # MongoDB connection
│   ├── controllers/        # Route handlers
│   ├── middleware/         # Error & ObjectId validation middleware
│   ├── models/             # Mongoose Student schema
│   ├── routes/             # Express API routes
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Prerequisites

- **Node.js** (v18+ recommended)
- **MongoDB** (local instance or MongoDB Atlas connection string)

## Environment Variables

### Backend (`server/.env`)

Copy `server/.env.example` to `server/.env` and configure:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/edutrack
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Frontend (`client/.env`)

Optional (Vite proxies `/api` to `http://localhost:5000` in development):

```env
VITE_API_URL=http://localhost:5000/api
```

## Installation & Running

### 1. Start the Backend

```bash
cd server
npm install
npm run dev
```

The API server will start on `http://localhost:5000`.

### 2. Start the Frontend

```bash
cd client
npm install
npm run dev
```

The React application will start on `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/students` | Add a new student |
| `GET` | `/api/students` | Retrieve all students |
| `GET` | `/api/students/:id` | Retrieve a single student |
| `PUT` | `/api/students/:id` | Update a student |
| `DELETE` | `/api/students/:id` | Delete a student |
