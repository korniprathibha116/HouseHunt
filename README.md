# HouseHunt

Full-stack MERN application for house rental management.

> [!NOTE]
> **Detailed FSD Documentation**: A comprehensive functional and design specification document following the requested FSD structure is available in [DOCUMENTATION.md](file:///d:/HouseHunt/DOCUMENTATION.md).

Backend: `backend` (Node, Express, MongoDB)
Frontend: `frontend` (React, Vite)

Quick start (backend):

1. cd backend
2. copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`
3. npm install
4. npm run dev

Quick start (frontend):

1. cd frontend
2. npm install
3. set `VITE_API_URL` if backend not at default
4. npm run dev

---

## Quick start

Prerequisites: Node.js (18+), npm, MongoDB (local or Atlas)

1. Backend

```powershell
cd backend
copy .env.example .env
# edit .env to set MONGO_URI and JWT_SECRET
npm install
npm run seed:all   # optional: seed sample users, properties, bookings
npm run dev
```

2. Frontend

```powershell
cd frontend
npm install
# optionally set VITE_API_URL in .env (defaults to http://localhost:5000/api)
npm run dev
```

Open the frontend at the Vite URL (e.g. http://localhost:5174) and the backend at http://localhost:5000.

## Environment variables

- `backend/.env` (see `.env.example`)
	- `MONGO_URI` - MongoDB connection string
	- `JWT_SECRET` - secret string for signing JWTs
	- `PORT` - backend port (default 5000)

- `frontend/.env` (optional)
	- `VITE_API_URL` - base API URL, e.g. `http://localhost:5000/api`

## API Documentation

Base path: `/api`

Authentication
- `POST /api/auth/register` — register user
	- body: `{ name, email, password }`
	- returns: `{ token, user }`
- `POST /api/auth/login` — login
	- body: `{ email, password }`
	- returns: `{ token, user }`
- `GET /api/auth/profile` — get current user (requires `Authorization: Bearer <token>`)

Properties
- `GET /api/properties` — list approved properties
	- query: `page`, `limit`, `location`, `minPrice`, `maxPrice`, `propertyType`, `sort` (`price_asc`/`price_desc`)
- `GET /api/properties/:id` — get property details
- `POST /api/properties` — create property (auth required)
- `PUT /api/properties/:id` — update property (owner or admin)
- `DELETE /api/properties/:id` — delete property (owner or admin)
- `GET /api/properties/my` — get properties owned by current user (auth required)

Bookings
- `POST /api/bookings` — create booking (auth required)
	- body: `{ propertyId, bookingDate }`
- `GET /api/bookings` — admin: list all bookings (admin only)
- `GET /api/bookings/my` — list bookings for current user (auth required)
- `DELETE /api/bookings/:id` — cancel booking (owner or admin)

Admin
- `GET /api/admin/users` — list users (admin only)
- `DELETE /api/admin/users/:id` — delete user (admin only)
- `GET /api/admin/properties` — list all properties (admin only)
- `PUT /api/admin/properties/:id/approve` — approve property (admin only)
- `PUT /api/admin/properties/:id/reject` — reject property (admin only)
- `DELETE /api/admin/properties/:id` — delete property (admin only)

## Frontend overview

- `frontend/src/context/AuthContext.jsx` — authentication state and token persistence
- `frontend/src/services/api.js` — Axios instance (attaches `VITE_API_URL`)
- Pages: Home, Register, Login, Properties, PropertyDetails, AddProperty, Dashboard, MyBookings, MyProperties, AdminDashboard, AdminUsers, AdminBookings

## Seed data

Run `npm run seed:all` in the `backend` folder to create example users and properties:

- Admin: `admin@househunt.local` / `Password123!`
- Users: `alice@example.com` / `Password1`, `bob@example.com` / `Password1`

## Screenshots

Add screenshots of the app here (frontend pages, admin dashboard).

## Docker (optional)

A `docker-compose.yml` is included to run MongoDB, the backend API, and the built frontend.

Build and run (requires Docker and docker-compose):

```bash
docker-compose build
docker-compose up -d
```

The backend exposes `http://localhost:5000` and the frontend is served at `http://localhost:5174` (nginx on port 80 mapped to 5174).

Check service health:

```bash
# API health
curl http://localhost:5000/health

# Logs
docker-compose logs -f backend
```

Notes:
- The backend includes a `/health` endpoint that reports MongoDB connectivity (HTTP 200 when ready).
- Copy `backend/.env.example` to `backend/.env` before starting to set `MONGO_URI` and `JWT_SECRET`.
- If you prefer to run the frontend locally during development, you can skip the `frontend` service and run `npm run dev` in the `frontend` folder.

Helper: wait for backend

There's a helper PowerShell script at `scripts/wait-for-backend.ps1` that polls the backend `/health` endpoint and exits with success when ready. Example:

```powershell
# wait up to 60s for backend health
.\scripts\wait-for-backend.ps1 -Url http://localhost:5000/health -TimeoutSeconds 60
```

After the backend is ready you can run seeding (locally) or run other maintenance tasks.

## Notes & next steps

- Client-side form validation can be improved.
- Add image/file upload (S3 or similar) for property images.
- Harden security (rate limiting, sanitization, password policy) for production.

