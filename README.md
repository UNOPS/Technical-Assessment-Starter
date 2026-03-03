# Technical Assessment – Starter Project

A barebone starter project for AI-assisted technical assessments. It provides a working .NET Core backend and Angular frontend with authentication pre-built, so you can focus on the business problem.

Clone this repository, follow the Quick Start below to verify your environment, and wait for your assessment email with the scenario and user credentials.

---

## Quick Start

### Prerequisites

- [.NET SDK 9.0+](https://dotnet.microsoft.com/download)
- [Node.js 20.19+ or 22.12+](https://nodejs.org/)
- Git

### 1. Start the Backend

```bash
cd backend
dotnet restore
dotnet run
```

The API will be available at `http://localhost:5000`.

### 2. Start the Frontend

In a separate terminal:

```bash
cd frontend
npm install
ng serve
```

The application will be available at `http://localhost:4200`.

### 3. Verify

Open `http://localhost:4200` in your browser. You should see:

- **"Backend connected"** (green) — the stack is working
- **"Awaiting configuration"** (orange) — this is expected

This means your environment is ready. The user credentials will be provided in your assessment email. Once you receive them, populate `backend/appsettings.json`, restart the backend, and the login form will appear.

---

## What's Included

### Backend (.NET Core Web API)

- EF Core SQLite database — file-based, data persists across restarts
- `User` entity (`Models/User.cs`) with `Id`, `Username`, `DisplayName`, and a foreign key to `Role` — seeded on first startup from `appsettings.json`
- `Role` entity (`Models/Role.cs`) with `Id` and `Name` — seeded from roles defined in `appsettings.json`
- JWT authentication — fully configured in `Program.cs`
- Login endpoint at `POST /api/auth/login` — validates credentials and returns a signed JWT with user ID
- Current user endpoint at `GET /api/auth/me` — returns the authenticated user's info
- User credentials configured via `appsettings.json` (will be provided in your assessment email)
- A health-check endpoint at `/api/health`
- CORS configured for the Angular dev server
- Swagger UI at `/swagger`
- Empty `Services/` folder for your code

### Frontend (Angular)

- Angular Material installed and themed
- Login page with backend health check
- App shell with toolbar (displays current user and role) and logout
- HTTP interceptor that attaches the JWT to all API requests
- Route guard that redirects unauthenticated users to the login page
- A base `ApiService` with the backend URL configured (`services/api.service.ts`)
- Pre-built `components/` with login page and app shell

---

## Authentication

Authentication is fully implemented. You do not need to build the login flow.

User and role information will be provided in your assessment email and configured via `appsettings.json`. The backend handles login and JWT token generation. The frontend includes a login page, an HTTP interceptor that attaches the token to requests, and a route guard. The current user is available via `AuthService`.

---

## What You Need to Build

The business requirements will be provided in your assessment email.

---

## Notes

- The SQLite database is stored in `app.db` in the backend folder — data persists across restarts
- If you change your data model and need a fresh database, simply delete the `.db` file and restart the backend
- Angular Material components are available — no additional UI library needed
- You are expected to use AI-assisted development tools
