# Frontend Redux Toolkit architecture

HireFlow uses Redux Toolkit for shared server data and asynchronous feature operations. RTK Query is intentionally not used.

## Store

The central store is configured in `src/app/store.js`. The Redux Provider is mounted in `src/main.jsx`.

Shared hooks are exported from `src/app/hooks.js`:

- `useAppDispatch`
- `useAppSelector`

## Feature state

| Feature | Responsibility |
| --- | --- |
| `auth` | Current user, authentication status, session bootstrap, login/logout, password recovery, email verification, and profile-photo operations |
| `jobs` | Homepage latest jobs, public/recommended listings, job details, job-match data, and company-managed jobs |
| `applications` | Candidate applications, application submission, company application groups, applicant pipelines, and application details |
| `candidates` | Candidate profile data and profile updates |
| `companies` | Company profile, company member profile, and company-logo operations |
| `analytics` | Company overview summary displayed on the company dashboard |
| `ai` | Candidate resume-insights requests and company job-post-assistant suggestions |

Each feature keeps asynchronous operations in its `*Thunks.js` module and state transitions in its `*Slice.js` module. Selectors are exported alongside the relevant slice when needed.

## API communication

Existing Axios API modules remain the HTTP layer. Async thunks call those modules; components dispatch thunks and select state rather than making page-level requests for shared feature data.

The Axios configuration remains responsible for:

- Cookie-based authentication and `withCredentials`
- CSRF-token handling for state-changing requests
- Request and response interceptors
- Existing session-refresh behavior
- Upload and binary-response handling

Authentication tokens are not persisted in localStorage.

## State ownership

Use Redux for shared server data and application-wide state, including the authenticated user, jobs, applications, and candidate/company profiles.

Keep transient presentation state local to React components, including:

- Modal and mobile-navigation visibility
- Temporary search input and form values
- Selected files and upload progress
- Page-specific sorting and filtering state
- AI panel presentation state and form-derived job drafts

Keep URL-driven filters in React Router search parameters where appropriate.

File objects, Blob values, and other non-serializable browser objects should not be stored in Redux. File upload and PDF/blob viewing flows continue to use the existing Axios API modules directly where passing browser objects through Redux actions would be inappropriate.

## Retained AI operations

The frontend exposes two AI workflows:

- Candidate resume insights: fetch the current analysis and request a new analysis.
- Company job-post assistant: generate suggestions from the current job form draft.

The AI slice tracks request lifecycle state for candidate resume insights and a dedicated suggestion state for the job-post assistant. Other AI interfaces and their frontend thunks/API methods are not part of the current frontend scope.

## Explicit exclusions

- RTK Query / `createApi`
- Redux Saga
- A separate redux-thunk package (Redux Toolkit includes thunk middleware)
- New automated test infrastructure
- New GitHub Actions or CI/CD workflows

This document describes the current frontend implementation. It does not change backend endpoints or contracts.
