# HireFlow

HireFlow is a MERN job-search and hiring application. Candidates can discover jobs, manage their profiles, apply, and track applications. Company teams can publish jobs and manage applicants through a shared hiring workspace.

This repository contains a simplified React frontend intended to be understandable, maintainable, and straightforward to explain in a junior frontend developer interview. The existing backend and its API contracts are kept separate from the frontend cleanup.

## Current application scope

### Candidate workflow

- Register and sign in with email or Google.
- Verify an email address and recover a forgotten password.
- Create and update a candidate profile.
- Upload and manage a resume.
- Search jobs by keyword, location, employment type, workplace type, and other filters.
- View job details and apply with an optional cover letter.
- View profile-based job recommendations and job-match information.
- Track submitted applications.
- Generate and review AI resume insights.

### Company workflow

- Register and sign in as a company administrator.
- Create and update a company profile.
- Create, edit, publish, and close job posts.
- Search and filter job applicants.
- Review applicant profiles and resumes.
- Update application statuses and review application history.
- Use the AI job-post assistant while creating or editing a job.

HireFlow supports candidate and company-owner accounts only. Company owners manage their company's jobs and applications directly; there is no recruiter role or recruiter-management functionality.

### AI features exposed in the frontend

Only these two AI features are part of the current frontend scope:

1. **Candidate resume insights** — analyse an uploaded resume and review structured feedback.
2. **Company job-post assistant** — generate suggestions for a job draft and choose which suggestions to apply.

The candidate's job-match breakdown is a separate profile/job matching experience and remains available. Other AI feature interfaces were removed from the frontend. Backend routes and contracts were not changed as part of this cleanup.

## Technology

### Frontend

- React and Vite
- JavaScript (ES modules)
- React Router
- Redux Toolkit and React Redux
- Axios
- React Hook Form and Zod
- Tailwind CSS
- Lucide React
- Sonner notifications

### Backend

- Node.js and Express
- MongoDB and Mongoose
- JWT authentication with secure cookies
- Zod request validation
- Cloudinary for media
- Brevo for transactional email
- Google OAuth
- Google Gemini for the retained AI workflows

## Frontend structure

```text
frontend/
├── public/
├── src/
│   ├── api/          # Axios API modules
│   ├── app/          # Redux store and shared Redux hooks
│   ├── components/   # Shared and feature-specific UI
│   ├── config/       # Environment configuration
│   ├── features/     # Redux slices, thunks, and feature constants
│   ├── hooks/        # Reusable React hooks
│   ├── layouts/      # Application layouts
│   ├── pages/        # Route-level pages
│   ├── routes/       # Route guards and lazy loading
│   └── utils/        # Shared utility functions
├── .env.example
└── package.json
```

Pages coordinate route-level data loading and page composition. Components render focused UI. Shared server state is managed by Redux Toolkit; temporary form values, filters before submission, selected files, and presentation state remain local to the relevant component.

## Redux Toolkit state

The store is configured in `frontend/src/app/store.js`.

| Slice | Responsibility |
| --- | --- |
| `auth` | Current user, session state, and authentication operations |
| `jobs` | Public/recommended jobs, job details, and company-managed jobs |
| `applications` | Candidate applications and company applicant workflows |
| `candidates` | Candidate profile data |
| `companies` | Company profile and company member profile data |
| `analytics` | Company overview summary used by the dashboard |
| `ai` | Candidate resume-insights and company job-post-assistant request state |

Components dispatch async thunks. Thunks call the existing Axios API modules, and slices track request status, results, and errors. RTK Query is not used.

For more detail, see [Frontend Redux Toolkit Architecture](./frontend/REDUX_ARCHITECTURE.md).

## Authentication and API communication

- Authentication uses secure cookies rather than storing JWTs in browser local storage.
- Axios is configured with `withCredentials`.
- State-changing requests use the existing CSRF-token flow.
- Existing authentication interceptors handle the current session-refresh behavior.
- Protected routes continue to check authentication and user roles.
- The frontend communicates with the backend through the API modules in `frontend/src/api`.

The backend API documentation is available locally at:

```text
http://localhost:5000/api-docs
```

Health endpoint:

```text
GET /api/v1/health
```

## Run locally

### Prerequisites

- Node.js and npm
- MongoDB locally or a MongoDB Atlas database
- Git
- Service credentials for the integrations you want to use: Google OAuth, Brevo, Cloudinary, and Gemini

### 1. Clone the repository

```bash
git clone https://github.com/sahil-2403/Hireflow-copy.git
cd Hireflow-copy
```

### 2. Configure and start the backend

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and fill in the required values. The backend validates its environment at startup, so review the complete example file rather than copying only a subset of the settings.

At minimum, configure the database connection, API/client URLs, authentication secrets, email provider, Cloudinary credentials, and Google OAuth client ID. Configure Gemini credentials if you want to use the retained AI features.

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Configure and start the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Copy `frontend/.env.example` to `frontend/.env` and configure:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_GOOGLE_CLIENT_ID=
```

Use the same Google OAuth client ID in the frontend and backend configuration if Google sign-in is enabled. Do not commit real credentials or secret values.

Start the frontend:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173`.

## Frontend commands

Run the development server:

```bash
npm run dev
```

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

These commands are run from the `frontend` directory. The frontend package does not currently define an automated test script.

## Project notes

- The frontend simplification does not change backend API contracts, authentication behavior, database behavior, or authorization rules.
- The backend may still contain endpoints for AI features that are no longer exposed by this frontend.
- The first request to a hosted backend may take longer if the service has been idle. If a request times out or the service is starting, wait briefly and retry.
- AI features depend on the Gemini service, valid credentials, and the usage limits configured on the backend.
- Use non-sensitive sample data when exploring a portfolio deployment.

## Repository

- GitHub: [sahil-2403/Hireflow-copy](https://github.com/sahil-2403/Hireflow-copy)
