# EchoRoom — Anonymous Thoughts & Empathy Platform

> *A quieter corner of the internet to share what you're feeling, find understanding, and connect without putting your real-world identity on display.*

**EchoRoom** is a full-stack MERN application built around anonymous expression and peer empathy. Users can share thoughts under generated pseudonyms, discover experiences from others, respond with supportive reactions, and join temporary topic-based live discussion rooms.

The project focuses on meaningful interaction rather than likes, follower counts, or popularity.

- **Live application:** [EchoRoom](https://echoroom-community.vercel.app)
- **Source code:** [GitHub repository](https://github.com/LuciferAKJ/EchoRoom)

---

## What you can do

- **Share a thought:** Post an experience or feeling under a generated anonymous persona.
- **Explore the feed:** Read thoughts shared by the community and discover random posts.
- **Respond with empathy:** Use supportive reactions instead of conventional popularity metrics.
- **Join live rooms:** Participate in real-time, topic-based discussions using Socket.IO.
- **Choose a thought's lifespan:** Select an available expiration period, including permanent posts.
- **Save thoughts:** Bookmark posts to revisit later.
- **View community insights:** Explore aggregated emotion and activity trends.
- **Manage your account:** Update available profile settings and avatar color.
- **Moderation tools:** Report content and provide administrators with a moderation queue.
- **Safety and information:** Read the [Safety Guidelines](/safety), [Privacy Policy](/privacy), and [FAQ](/faq).

> **Important:** EchoRoom is a peer-to-peer expression and support platform. It is not a mental-health service, crisis line, or substitute for professional care. If you are in immediate danger, contact local emergency services or a verified crisis-support service.

## Product experience

The interface includes responsive desktop and mobile layouts, mobile navigation, accessible toast feedback, loading and retryable error states, branded navigation and footer, and dedicated informational pages.

The experience upgrade also introduced:
- Original EchoRoom logo and favicon.
- Responsive footer with internal links and dynamic copyright year.
- Privacy Policy, Safety Guidelines, and FAQ routes.
- Route-level page titles and descriptions, canonical/robots metadata handling, Open Graph and Twitter metadata, and a social sharing image.
- `robots.txt` and `sitemap.xml`.
- Reduced-motion support and improved semantic labels/keyboard accessibility.
- Author controls for editing and deleting a thought, where permitted by the application.

See the [Experience Upgrade Report](./docs/EXPERIENCE_UPGRADE_REPORT.md) for the implementation record and test results.

---

## Technology

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, React Router, Axios, Lucide React, Recharts, Socket.IO Client |
| Backend | Node.js, Express 5, Socket.IO, Mongoose, JWT, bcrypt, Helmet, CORS, Express Rate Limit |
| Database | MongoDB Atlas |
| Testing | Node.js Native Test Runner, Vitest, JSDOM, Supertest, Testing Library, Socket.IO test client |
| Deployment | Vercel (frontend), Render (backend), MongoDB Atlas (database) |

## How it works

The React application communicates with the Express API over HTTP for account, thought, reaction, moderation, and analytics operations. Socket.IO provides real-time communication for live discussion rooms. Mongoose models and MongoDB store application data.

```
React + Vite frontend
        |                 |
   REST / JSON         Socket.IO
        |                 |
        +------ Express + Socket.IO backend
                         |
                      Mongoose
                         |
                    MongoDB Atlas
```

The application uses JWT-based authentication. Public interactions are presented using generated personas; **anonymous does not mean that the service has no account data**. Review the [Privacy Policy](/privacy) for the actual data handling, infrastructure, and current limitations.

---

## Repository structure

```
EchoRoom/
├── backend/
│   ├── server.js
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── socket/
│   │   └── utils/
│   ├── tests/
│   └── .env.example
├── frontend/
│   ├── public/                 # favicon, Open Graph image, robots.txt, sitemap.xml
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── test/
│   ├── .env.example
│   └── package.json
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── DATABASE_DOCUMENTATION.md
│   ├── DEPLOYMENT_GUIDE.md
│   ├── EXPERIENCE_UPGRADE_REPORT.md
│   ├── FINAL_SUBMISSION_CHECKLIST.md
│   └── TESTING_GUIDE.md
├── render.yaml
└── README.md
```

---

## Run locally

### Requirements

- Node.js 18 or newer (Node.js 20+ recommended).
- npm.
- A MongoDB database (MongoDB Atlas or a local MongoDB instance).
- Git.

### 1. Clone the repository

```bash
git clone https://github.com/LuciferAKJ/EchoRoom.git
cd EchoRoom
```

### 2. Configure and start the backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and set the values for your environment:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
```

Use a strong, randomly generated JWT secret. Never commit `.env` files or paste secrets into public issue reports.

Start the backend:

```bash
npm run dev
```

The API will use `http://localhost:5000`. Health and readiness endpoints are available at:

- `http://localhost:5000/api/health`
- `http://localhost:5000/api/ready`

### 3. Configure and start the frontend

Open a second terminal from the repository root:

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env` and configure the backend URLs:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

These `VITE_*` values are included in the browser bundle. They should contain public service URLs only, never passwords, tokens, or private keys.

Start Vite:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Tests and quality checks

Run commands from the indicated directory.

| Area | Command | Recorded result in the experience upgrade report |
|---|---|---|
| Backend API + Socket.IO | `cd backend && npm test` | Not re-verified during the experience upgrade: Atlas connection was blocked by the workstation IP allowlist. Earlier backend test runs reported 27 API tests and 7 Socket.IO checks passing. |
| Frontend native tests | `cd frontend && npm test` | 9 passed |
| React component tests | `cd frontend && npm run test:vitest` | 8 passed |
| ESLint | `cd frontend && npm run lint` | 0 errors (22 warnings in the upgrade report) |
| Production build | `cd frontend && npm run build` | Passed |

These are the results recorded in the project reports, not a guarantee that tests have been rerun on every machine or after every future change. For detailed instructions, see [Testing Guide](./docs/TESTING_GUIDE.md).

---

## Deployment

The deployed application uses:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

Deployment configuration and environment-variable instructions are documented in [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md). The backend uses Render's assigned port and readiness endpoint. Configure the frontend's `VITE_API_URL` and `VITE_SOCKET_URL` as public URL values, and configure the backend CORS origin to match the deployed frontend domain.

Do not put secrets in Vite environment variables. Keep `MONGODB_URI` and `JWT_SECRET` on the backend hosting service only.

---

## Project documentation

- [API Documentation](./docs/API_DOCUMENTATION.md) — REST endpoints and Socket.IO events.
- [Database Documentation](./docs/DATABASE_DOCUMENTATION.md) — Mongoose data models and database behavior.
- [Testing Guide](./docs/TESTING_GUIDE.md) — automated tests and manual test steps.
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md) — Vercel, Render, and MongoDB Atlas deployment.
- [Experience Upgrade Report](./docs/EXPERIENCE_UPGRADE_REPORT.md) — UX, accessibility, privacy, SEO, and QA changes.
- [Final Submission Checklist](./docs/FINAL_SUBMISSION_CHECKLIST.md) — project audit and submission notes.

## Privacy and safety

EchoRoom uses generated public personas to reduce the exposure of real-world identity in community interactions. The application still processes account and operational data required to provide the service. Read the in-app [Privacy Policy](/privacy) for details; do not interpret pseudonymity as complete anonymity.

Please read and follow the [Safety Guidelines](/safety). The platform is intended for supportive conversation, not diagnosis, treatment, emergency response, or professional counselling.

---

## Contributing

This is a learning and portfolio project. If you find a bug or have a practical improvement, open an issue with clear reproduction steps. Do not include personal data, credentials, access tokens, or private user content in issues.

## License

No open-source license has been specified in this repository yet. Unless a license is added, the code is not automatically granted permission for reuse, redistribution, or modification.
