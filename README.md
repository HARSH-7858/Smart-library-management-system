# Smart Library Management System (MERN + AI Search)

A full-stack MERN application that demonstrates CRUD, authentication, admin panel, real-time availability, and AI-powered search/recommendations.

## Features
- User login + JWT authentication
- Book issue/return with dashboard
- AI-based recommendations (TF-IDF by default; optional LLM)
- Overdue fine calculation
- Admin panel (add/update/delete books)
- Real-time availability updates via Socket.IO
- Activity logs and summary dashboard

## Tech
- Server: Node.js, Express, MongoDB (Mongoose), JWT, Socket.IO, express-validator
- Client: React (Vite), React Router, Axios, Zustand, Socket.IO client
- AI: Local TF-IDF (natural) with optional LLM via OpenAI-compatible API

## Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Windows PowerShell (for provided commands)

## Quick Start (Windows PowerShell)

### Step 1: Set Up MongoDB
Choose one:

**Option A: MongoDB Atlas (Cloud – Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account and cluster
3. Get connection string: `mongodb+srv://user:password@cluster0.mongodb.net/smartlib`

**Option B: Local MongoDB**
1. Download: https://www.mongodb.com/try/download/community
2. Install with MongoDB as a Service
3. Verify: `Get-Service MongoDB`

### Step 2: Configure
```powershell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

Edit `server/.env`: set `MONGO_URI` to your MongoDB connection string.

### Step 3: Install & Seed
```powershell
npm run install:all
npm --prefix server run seed
```

### Step 4: Run Dev
```powershell
npm run dev
```

- Server: http://localhost:5000
- Client: http://localhost:5173
- Login: `admin@smartlib.local` / `Admin@123`

### Health Check
```powershell
Invoke-WebRequest http://localhost:5000/health | Select-Object -ExpandProperty Content
```

## API Endpoints

### Auth
- `POST /api/auth/register` – Register new user
- `POST /api/auth/login` – Login (returns token)
- `GET /api/auth/me` – Get current user
- `POST /api/auth/logout` – Logout

### Books
- `GET /api/books` – List all books (supports `?q=query`)
- `GET /api/books/:id` – Get book detail
- `POST /api/books` – Create (admin only)
- `PUT /api/books/:id` – Update (admin only)
- `DELETE /api/books/:id` – Delete (admin only)

### Issues (Issue/Return Books)
- `POST /api/issues/issue` – Issue a book (requires `bookId, days`)
- `POST /api/issues/return` – Return book (requires `issueId`)
- `GET /api/issues/mine` – My issued books
- `GET /api/issues` – All issues (admin only)

### Dashboard
- `GET /api/dashboard/summary` – Stats (total books, issued, overdue, popular)

### Recommendations
- `GET /api/recommend/search?q=...` – Search by title/author/genre
- `GET /api/recommend/book/:id` – Similar books

## AI LLM Mode (Optional)
To enable LLM-based search, set in `server/.env`:
```
AI_MODE=llm
AI_BASE_URL=https://api.openai.com/v1
AI_API_KEY=sk-...
AI_MODEL=gpt-5.1-codex-max
```
Falls back to local TF-IDF if not configured.

## Scripts

### Root
- `npm run dev` – Run server + client concurrently
- `npm run server` – Run server only (dev mode)
- `npm run client` – Run client only (dev mode)
- `npm run install:all` – Install all deps

### Server
- `npm --prefix server run dev` – Dev with nodemon
- `npm --prefix server start` – Production start
- `npm --prefix server run seed` – Seed admin + books

### Client
- `npm --prefix client run dev` – Dev server (Vite)
- `npm --prefix client run build` – Build for production
- `npm --prefix client run preview` – Preview build

## Admin Credentials
- Email: `admin@smartlib.local`
- Password: `Admin@123`

## Configuration

### Fine Per Day
Set `FINE_PER_DAY` in `server/.env` (default: 2)

### JWT Secret
Change `JWT_SECRET` in `server/.env` for production

### CORS
Update `CORS_ORIGIN` to match client URL

## Project Structure
```
.
├── server/              # Node/Express backend
│   ├── src/
│   │   ├── models/      # Mongoose schemas
│   │   ├── routes/      # API endpoints
│   │   ├── middleware/  # Auth, admin, error handlers
│   │   ├── services/    # AI recommender, index
│   │   ├── sockets/     # WebSocket handlers
│   │   ├── utils/       # JWT, fines, validators
│   │   ├── config/      # DB, env
│   │   └── app.js       # Express app
│   ├── scripts/
│   │   └── seed.js      # Database seeding
│   └── package.json
├── client/              # React/Vite frontend
│   ├── src/
│   │   ├── pages/       # Route components
│   │   ├── components/  # Reusable UI
│   │   ├── api/         # HTTP clients
│   │   └── store/       # Zustand auth store
│   └── package.json
├── shared/              # Shared constants
│   └── constants.js
└── package.json         # Root concurrently setup
```

## Troubleshooting

### MongoDB Connection Refused
- Ensure MongoDB is running locally or provide Atlas URI
- Update `MONGO_URI` in `server/.env`

### Port 5000/5173 Already in Use
- Change `PORT` in `server/.env`
- Change `port` in `client/vite.config.js`

### Modules Not Found
- Run `npm run install:all` to install all dependencies
- Check node_modules exists in both server/ and client/

## Notes
- Fine per day is configurable via `FINE_PER_DAY` in server `.env` (default 2).
- Shared constants in `shared/constants.js`.
- Socket.IO emits `availabilityUpdated` on book availability changes.
- Real-time UI updates on issue/return via WebSocket.

