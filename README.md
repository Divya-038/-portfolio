# Personal Portfolio Website (MERN Stack)

A full-stack personal portfolio website with a public site and a JWT-protected
admin dashboard for managing all content dynamically from MongoDB.

## Features

- Responsive, modern public portfolio: Hero, About, Skills, Projects, Education,
  Experience, Certifications, and Contact sections
- Dark / light mode with persisted preference
- Project search, technology filtering, and a featured-only filter
- Individual project detail pages
- Contact form that stores submissions in MongoDB
- Admin dashboard (`/admin/login`, `/admin/dashboard`) with full CRUD for:
  Projects, Skills, Education, Experience, Certifications, Messages, and Profile
- JWT authentication with bcrypt password hashing and protected routes
- Centralized API error handling with consistent `{ success, message, data }`
  responses
- SEO basics: meta tags, Open Graph tags, `robots.txt`, `sitemap.xml`
- Loading skeletons, empty states, and toast notifications throughout

## Tech Stack

**Frontend:** React (Vite), Tailwind CSS, React Router, Axios, Framer Motion,
Lucide Icons, react-hot-toast

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs

## Architecture / Folder Structure

```
portfolio/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── components/     # Reusable UI components (Navbar, Footer, cards, etc.)
│   │   ├── pages/          # Public pages + pages/admin for the dashboard
│   │   ├── layouts/         # PublicLayout, AdminLayout
│   │   ├── hooks/           # useResource - generic CRUD data hook
│   │   ├── services/        # Axios API instance
│   │   ├── context/          # AuthContext, ThemeContext
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── server/                  # Express backend
│   ├── config/db.js         # MongoDB connection
│   ├── models/              # Mongoose schemas
│   ├── controllers/         # Route handlers (CRUD factory-based)
│   ├── routes/               # Express routers
│   ├── middleware/            # JWT auth guard + centralized error handler
│   ├── seed/seed.js           # Creates admin user + sample data
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## Requirements

- Node.js 18+
- npm
- A MongoDB database — either a local MongoDB instance or a free
  [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

## 1. MongoDB Setup

**Option A — MongoDB Atlas (recommended):**
1. Create a free cluster at mongodb.com/cloud/atlas.
2. Create a database user and note the username/password.
3. Under Network Access, allow your IP (or `0.0.0.0/0` for development).
4. Copy the connection string — it looks like
   `mongodb+srv://<username>:<password>@<cluster-url>/portfolio?retryWrites=true&w=majority`

**Option B — Local MongoDB:**
Use `mongodb://127.0.0.1:27017/portfolio` if you have MongoDB running locally.

## 2. Backend Setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env`:

```
MONGO_URI=<your MongoDB connection string>
PORT=5000
JWT_SECRET=<a long random string>
JWT_EXPIRES_IN=7d
ADMIN_NAME=Your Name
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=<a strong password>
CLIENT_URL=http://localhost:5173
```

Seed the database with an admin user and sample data:

```bash
npm run seed
```

Start the API:

```bash
npm run dev
```

The API runs at `http://localhost:5000/api` by default. Check
`http://localhost:5000/api/health` to confirm it's running.

## 3. Frontend Setup

```bash
cd client
npm install
cp .env.example .env
```

Edit `client/.env` if your API isn't on the default URL:

```
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Visit `http://localhost:5173`.

## 4. Admin Login

Go to `http://localhost:5173/admin/login` and sign in with the
`ADMIN_EMAIL` / `ADMIN_PASSWORD` you set in `server/.env` (used by the seed
script). From the dashboard you can manage every section of the site —
Projects, Skills, Education, Experience, Certifications, Messages, and your
Profile (name, tagline, about text, resume link, social links, and stats).

**Replace the sample data:** the seed script fills in realistic placeholder
content marked `REPLACE THIS` for projects, education, experience, and
certifications, plus placeholder name/email/social links in Profile Settings.
Update all of it with your real information before deploying.

## 5. API Documentation

All responses follow: `{ "success": boolean, "message": string, "data": ... }`

| Method | Endpoint                     | Auth  | Description                  |
|--------|------------------------------|-------|-------------------------------|
| POST   | /api/auth/login              | No    | Admin login, returns JWT      |
| GET    | /api/auth/me                 | Yes   | Get current admin user        |
| GET    | /api/projects                | No    | List all projects             |
| GET    | /api/projects/:id            | No    | Get one project                |
| POST   | /api/projects                | Yes   | Create a project                |
| PUT    | /api/projects/:id            | Yes   | Update a project                |
| DELETE | /api/projects/:id            | Yes   | Delete a project                |
| GET/POST/PUT/DELETE | /api/skills          | mixed | Same pattern as projects        |
| GET/POST/PUT/DELETE | /api/education       | mixed | Same pattern as projects        |
| GET/POST/PUT/DELETE | /api/experience      | mixed | Same pattern as projects        |
| GET/POST/PUT/DELETE | /api/certifications  | mixed | Same pattern as projects        |
| POST   | /api/messages                 | No    | Submit contact form              |
| GET    | /api/messages                 | Yes   | List all messages                |
| PUT    | /api/messages/:id              | Yes   | Mark message read/unread          |
| DELETE | /api/messages/:id               | Yes   | Delete a message                    |
| GET    | /api/profile                     | No    | Get profile/site info                |
| PUT    | /api/profile                       | Yes   | Update profile/site info               |

For all `GET` list/detail routes, no auth is required so the public site can
render data. All mutating routes (`POST`/`PUT`/`DELETE`, except the public
contact form) require `Authorization: Bearer <token>`.

## 6. Deployment

**Database — MongoDB Atlas:** already covered above; use the same connection
string in your production backend's environment variables.

**Backend — Render / Railway (or similar Node host):**
1. Push this repo to GitHub.
2. Create a new Web Service pointing at the `server/` directory.
3. Build command: `npm install`. Start command: `npm start`.
4. Add the environment variables from `server/.env` (use a fresh strong
   `JWT_SECRET` in production, and set `CLIENT_URL` to your deployed
   frontend URL).
5. Deploy, then run the seed script once (via the host's shell/console or a
   one-off job) to create your admin user and sample data.

**Frontend — Vercel / Netlify:**
1. Create a new project pointing at the `client/` directory.
2. Build command: `npm run build`. Output directory: `dist`.
3. Set the environment variable `VITE_API_URL` to your deployed backend's
   `/api` URL (e.g. `https://your-api.onrender.com/api`).
4. Deploy.

**After both are deployed:**
1. Update `CLIENT_URL` on the backend to match your live frontend URL exactly
   (CORS will reject requests otherwise).
2. Re-deploy the backend if you changed `CLIENT_URL`.
3. Visit your live frontend and confirm data loads and the contact form and
   admin login both work end-to-end.

## Troubleshooting

- **"MongoDB connection error"** — double-check `MONGO_URI`, and that your
  Atlas cluster's Network Access allows your current IP.
- **CORS errors in the browser console** — make sure `CLIENT_URL` in the
  backend `.env` exactly matches the URL the frontend is served from
  (including protocol, and no trailing slash).
- **401 errors on admin actions** — your token may have expired; log out and
  log back in. Confirm `JWT_SECRET` hasn't changed between when the token was
  issued and now.
- **Empty sections on the public site** — run `npm run seed` in `server/` to
  populate sample data, or add content from the admin dashboard.
- **Admin login fails** — confirm you ran the seed script, and that you're
  using the exact `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `server/.env` at seed
  time (changing `.env` afterward doesn't retroactively change the seeded
  user's password).
