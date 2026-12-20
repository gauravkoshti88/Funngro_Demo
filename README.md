# Funngro – MERN Stack Project

A small, maintainable two-page React application with an Express API and MongoDB persistence.

## Stack
- Client: React, Vite, React Router
- Server: Node.js, Express
- Database: MongoDB, Mongoose

## Folder structure

```text
funngro-mern-structured/
├── client/
│   ├── public/
│   └── src/
│       ├── app/             # App shell and route registration
│       ├── assets/          # Local images and static assets
│       ├── components/      # Shared UI components
│       ├── config/          # Client environment configuration
│       ├── hooks/           # Reusable React hooks
│       ├── pages/           # Route-level page components
│       ├── routes/          # Route definitions
│       ├── services/        # API calls
│       ├── styles/          # Global styles
│       ├── utils/           # Small formatting/helpers
│       ├── App.jsx
│       └── main.jsx
└── server/
    └── src/
        ├── config/          # Database and environment setup
        ├── controllers/     # Request/response handling
        ├── middleware/     # Error and not-found handlers
        ├── models/          # Mongoose schemas
        ├── routes/          # API route declarations
        ├── utils/           # Async wrapper and API errors
        ├── app.js
        └── server.js
```

## Setup

### Requirements
Install Node.js LTS and MongoDB Community Server, or create a MongoDB Atlas database.

### Install packages
Open this folder in VS Code. In the integrated terminal, run:

```bash
npm run install:all
npm install
```

### Configure server
Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`.
For local MongoDB, use:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/funngro_demo
```

### Configure client
Copy `client/.env.example` to `client/.env`. The default API URL is:

```env
VITE_API_URL=http://localhost:5000/api
```

### Start both apps
From the project root:

```bash
npm run dev
```

- Client: http://localhost:5173
- API health: http://localhost:5000/api/health

If MongoDB is unavailable, the UI and health endpoint still run. The interest form will return a clear database-unavailable response.

## API
- `GET /api/health`
- `POST /api/inquiries` – accepts `{ "firstName": "...", "email": "...", "interest": "Content creation" }`

## Before publishing
- Replace the example metadata/canonical domain in the client SEO component with your deployed domain.
- Add a sitemap and robots.txt for the production domain.
- Use HTTPS and set production environment variables.
- Review platform terms, age eligibility and privacy requirements before collecting real user information.

## Project note
This is an independent educational website concept based on publicly available Funngro themes. It is not the official Funngro website and is not affiliated with or endorsed by Funngro. No earnings are guaranteed.
