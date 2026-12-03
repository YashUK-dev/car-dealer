# CLAUDE.md

Project guidelines and architecture reference for AI coding agents working in this repository.

## Tech Stack

- **Backend**: Node.js (ES Modules), Express 5, MongoDB with Mongoose, Cloudinary + Multer (image uploads), JWT stored in HTTP-only cookies (`cookie-parser`), `bcryptjs`, `express-rate-limit`, `cors`, `dotenv`
- **Frontend**: React 19, Vite 8 (`@vitejs/plugin-react` + `babel-plugin-react-compiler`), React Router (`react-router-dom` v7), Axios (`withCredentials: true`), Motion, Oxlint

## Folder Structure

```text
.
├── backend/
│   ├── src/
│   │   ├── config/          # Database (db.js) and Cloudinary (cloudinary.js) setup
│   │   ├── controllers/     # Route handlers (authController.js, carController.js)
│   │   ├── middleware/      # Auth, error, rate-limit, and upload middleware
│   │   ├── models/          # Mongoose schemas (Admin.js, Car.js)
│   │   ├── routes/          # Express routers (authRoutes.js, carRoutes.js)
│   │   ├── scripts/         # CLI scripts (createAdmin.js, seedCars.js)
│   │   ├── services/        # Business/external services (uploadService.js)
│   │   ├── utils/           # Helpers (asyncHandler, passwordUtils, tokenUtils)
│   │   ├── validators/      # Request and query validators
│   │   ├── app.js           # Express app, middleware, and API route mounting
│   │   └── server.js        # Entry point (loads .env, connects DB, starts server)
│   ├── .env.example         # Backend environment variable keys
│   └── package.json
├── frontend/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── assets/          # Images and SVGs
│   │   ├── components/      # UI components (cars/, common/, layout/)
│   │   ├── context/         # React context providers
│   │   ├── hooks/           # Custom React hooks
│   │   ├── pages/           # Route pages (Home, Cars, CarDetails, AdminLogin, AdminDashboard)
│   │   ├── services/        # Axios client (api.js) and API helpers (carService.js)
│   │   ├── App.jsx          # Router and top-level routes
│   │   ├── index.css        # Light-theme design tokens and global styles
│   │   └── main.jsx         # React root mount
│   ├── .env.example         # Frontend environment variable keys
│   ├── vite.config.js
│   └── package.json
└── CLAUDE.md
```

## How to Run

### Backend (`backend/`)

1. Configure `backend/.env` using `backend/.env.example` as reference.
2. Install dependencies and run:
   ```bash
   cd backend
   npm install
   npm run dev        # Development server with nodemon (src/server.js)
   npm start          # Production server (node src/server.js)
   npm run create-admin  # Create an admin user via src/scripts/createAdmin.js
   ```
   The API defaults to `PORT=5000` and expects `CLIENT_URL` (default `http://localhost:3000`) for CORS with credentials.

### Frontend (`frontend/`)

1. Configure `frontend/.env` using `frontend/.env.example` if needed.
2. Install dependencies and run:
   ```bash
   cd frontend
   npm install
   npm run dev        # Vite dev server
   npm run build      # Production build (dist/)
   npm run lint       # Run oxlint
   npm run preview    # Preview production build
   ```

## Working Rules

- **Scope**: Work only on the task in the prompt; no unrelated refactoring.
- **Context & Style**: Read only the files relevant to the task; follow existing code style and the light-theme design system defined in `frontend/src/index.css` (`#f7f6f2` background, `#ffffff` surface, `#171717` primary/text, `#777771` muted text, `#deddd7` border, `DM Sans` body, `Playfair Display` headings).
- **Secrets**: Never commit `.env` files or secrets.
- **Git Workflow**:
  - Use one branch per task (`feature/<name>`).
  - Make a small commit per phase with conventional commit messages (`feat:`, `fix:`, `chore:`).
  - Do not push or merge unless explicitly asked.
- **Pre-commit Checks**: Before every commit, verify that the frontend build passes (`npm run build` in `frontend/`) and the backend starts (`npm start` in `backend/`).
- **Task Summary**: After each task, summarize:
  1. Files changed
  2. How to test
  3. Anything unfinished
