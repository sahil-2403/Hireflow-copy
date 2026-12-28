# HireFlow Frontend Simplification Plan

## Purpose

This document is the implementation contract for simplifying the HireFlow portfolio project in this repository. Follow it before making code changes and keep it updated if an explicitly approved scope decision changes.

The goal is to make the existing React application easier for a junior React developer to understand, maintain, demonstrate, and explain in interviews, while preserving the useful candidate and company hiring workflows.

This is a focused cleanup and simplification of the existing application—not a rewrite, redesign, migration, or feature-development project.

## 1. Repository and Git rules

- This repository, `sahil-2403/Hireflow-copy`, is the only repository in which implementation changes are allowed.
- Work directly on the `main` branch and commit directly to `main`, as explicitly requested.
- Do not modify, push to, or otherwise change the original `sahil-2403/Hireflow` repository.
- Do not create a separate branch or pull request for this work.
- Keep changes scoped to the agreed simplification plan. Do not introduce unrelated improvements.

## 2. Non-negotiable constraints

Do not:
- Add TypeScript or convert existing JavaScript files to TypeScript.
- Add RTK Query. Keep the existing Redux Toolkit approach and current API/service architecture.
- Add tests, test frameworks, test scripts, GitHub Actions, CI/CD, or testing infrastructure.
- Add demo accounts, demo login, demo access, or special demo-only behavior.
- Add new product features or expand the application's scope.
- Do not change backend API contracts, authentication semantics, database behavior, or authorization rules for retained workflows merely to simplify frontend code. Exception: when a feature is explicitly removed in this plan, remove its exclusively used backend endpoints and implementation together after tracing dependencies. Preserve shared services and all contracts needed by retained workflows.
- Replace working architecture with a new state-management, routing, form, or data-fetching library.
- Perform broad mechanical refactors just to reduce line counts.
- Delete code based only on a filename or assumption that it is unused.

Use the existing JavaScript, React, Redux Toolkit, React Router, Axios, React Hook Form, and Zod setup. Prefer straightforward code that a junior React developer can explain confidently.

## 3. Preserve the existing product workflows

All workflows below are in scope to preserve. Simplification must not silently remove, weaken, or break them.

### Candidate workflows
- Candidate registration and login, including Google authentication where currently supported.
- Email verification and password recovery.
- Job browsing, search, filters, and pagination.
- Job details and job applications.
- Candidate dashboard and profile management.
- Resume upload and existing resume management behavior.
- Application tracking and status visibility.
- Recommended jobs.
- Candidate resume insights (the retained AI capability).

### Company workflows
- Company registration and authentication.
- Company profile and dashboard.
- Job creation and editing.
- Applicant listing and applicant management.
- Application details and application status updates.
- Company job-post AI assistant (the retained AI capability).

### Existing technical behavior to preserve
- Redux Toolkit state management and existing slices where still needed.
- Protected, guest-only, and role-based routing.
- Cookie-based authentication, refresh behavior, CSRF handling, and Axios interceptors.
- Existing API service boundaries and backend request/response contracts for retained workflows.
- React Hook Form and Zod validation where already used.
- Lazy-loaded routes/pages.
- Loading, error, empty, retry, and other meaningful UI states.
- URL-driven job search/filter state.
- Existing stale-request protections and other correctness safeguards.
- Accessibility behavior that is already implemented.

Do not remove an existing capability from these lists without asking for explicit product approval.

## 4. Phase 1 — Remove unnecessary code and UI

### 4.1 Verify before deleting
Before removing any component, asset, hook, API module, utility, route, Redux state, or dependency:
1. Search for all imports and references.
2. Check route registration and nested route configuration.
3. Check lazy/dynamic imports and string-based references.
4. Check whether it is used by a candidate or company workflow.
5. Check whether it is used by another component indirectly.
6. Remove it only when it is demonstrably unused or belongs to a feature explicitly listed for removal below.

Remove dead imports and obsolete references as part of the same change. Do not leave broken imports or dangling navigation links.

### 4.2 Remove recruiter functionality completely
Remove the recruiter concept from the application, not just recruiter administration. This includes the `RECRUITER` role, recruiter model/account support, company-member self-profile endpoints and services, recruiter-specific authorization and route handling, frontend recruiter/profile APIs and UI, related schemas/constants/helpers, and all documentation or OpenAPI references. Company owners remain the sole company-side account type and must retain their existing ability to manage company profiles, jobs, and applicants. Do not add migration, compatibility, fallback, legacy-role, historical-data preservation, or data-cleanup code for recruiters. There is no existing production data to preserve and no migration is required.

### 4.3 Simplify company dashboard
Remove unnecessary company dashboard analytics cards and decorative metrics that do not materially support the core job-posting and applicant-management workflow. Remove backend analytics endpoints that exclusively served removed panels and are not used by retained frontend workflows. Keep the company overview endpoint and useful dashboard information.

### 4.4 Simplify homepage
Remove decorative/promotional homepage sections and visual components that add little product or portfolio value. Keep a clear explanation of HireFlow and direct paths into the candidate and company workflows. Do not remove essential navigation, authentication entry points, or useful job discovery.

### 4.5 Assets and documentation
Remove assets and documentation only when they are no longer referenced or describe features that are being removed. Update links and references when content is moved or deleted.

## 5. Phase 2 — Simplify AI functionality

Keep exactly these two AI product capabilities:

### Candidate: Resume insights
- Preserve the existing candidate resume insights experience and its current supported behavior.
- Preserve the relevant UI states, API integration, and error handling.
- Keep the implementation understandable and avoid adding new AI analysis modes.

### Company: Job-post assistant
- Preserve the existing company job-post assistant and its current supported behavior.
- Preserve the relevant UI states, API integration, and error handling.
- Keep the implementation understandable and avoid adding new assistant capabilities.

Remove the following AI features and all associated UI, routes, state, API calls, and supporting code only after tracing dependencies:
- Candidate job/resume fit analysis.
- Company application resume review.
- Interview kit generation.
- Candidate comparison.
- Suggested candidate shortlisting.
- Other AI enhancements beyond candidate resume insights and the company job-post assistant.

Check shared AI services, persistence, and Redux state carefully. Retain shared infrastructure required by the two capabilities that remain. Remove backend endpoints, validation, persistence fields, prompts, and service logic that exist exclusively for the removed AI features. Preserve candidate resume insights, the company job-post assistant, deterministic job matching, and their required contracts.

## 6. Phase 3 — Simplify authentication presentation and homepage

### 6.1 Reusable authentication side panel
- Replace duplicated or overly elaborate authentication visual panels with one small reusable `AuthSidePanel` component.
- Use it on relevant authentication pages where the same visual purpose is served.
- Keep it presentational and straightforward; do not turn it into a configurable design system.
- Preserve the existing forms, validation, auth flows, redirects, and responsive behavior.
- Avoid changing authentication logic as part of a visual cleanup.

### 6.2 Homepage
- Keep the homepage focused and concise.
- Remove unnecessary promotional and decorative sections.
- Preserve clear candidate/company entry points and any essential public job discovery.
- Reuse existing components where sensible; do not add a new homepage feature.

## 7. Phase 4 — Improve component and page structure

Review these larger files first:

- `CompanyApplicationDetailsPage.jsx`
- `HomePage.jsx`
- `PublicNavbar.jsx`
- `CompanyJobApplicationsPage.jsx`
- `JobsPage.jsx`
- `CandidateResumeInsightsCard.jsx`
- `CompanyJobPostAssistantCard.jsx`
- `CandidateDashboardOverview.jsx`
- `CompanyProfilePage.jsx`
- `JobDetailsPage.jsx`

Refactor only where it makes responsibilities and behavior easier to understand.

Preferred responsibilities:
- **Pages:** coordinate route-level data, hooks, and page composition.
- **Components:** render focused pieces of UI and handle local presentation concerns.
- **Hooks:** contain reusable stateful logic and effects when genuinely shared or when extraction clarifies a page.
- **Utilities:** contain plain reusable functions without React component responsibilities.

Guidelines:
- Extract repeated UI or logic when there is a real reuse or clarity benefit.
- Keep one-off, simple logic close to where it is used; however, split very large files by cohesive responsibility even when the extracted component is used once. A one-use component is justified when it meaningfully separates page composition, stateful orchestration, navigation behavior, or a substantial presentation section.
- For files approaching or exceeding 500 lines, actively review whether distinct responsibilities should move into a small number of focused modules. Do not keep an oversized file intact merely to avoid one-use components.
- Avoid excessive tiny components, abstraction layers, generic frameworks, and prop-heavy components.
- Avoid changing behavior during structural refactors.
- A page being fewer than 250 lines is a loose guideline, not a requirement. Readability and cohesion matter more than line count.
- Do not refactor every file just for consistency; prioritize the listed files and any directly related code.

## 8. Phase 5 — Small quality improvements

Make only small, directly relevant improvements:

### 8.1 Lint cleanup
- Fix existing ESLint errors and warnings where the fix is clear and safe.
- Do not disable rules globally or add broad lint suppressions to hide issues.
- Do not add tests or CI as a way to address lint findings.

### 8.2 Job-related error handling
- Standardize duplicated job-related API error handling where practical.
- Reuse the existing `utils/getApiError.js` helper instead of creating additional competing error helpers.
- Preserve useful server messages and existing user-facing behavior.
- Avoid a large global error-handling rewrite.

### 8.3 Confirmation dialogs
- Replace `window.confirm` only where the project already has a suitable dialog/modal pattern that can be reused without disproportionate work.
- Do not add a new dialog library or build a generic modal framework solely for this cleanup.
- If no suitable existing pattern exists, leave the current confirmation in place and report it.

### 8.4 Error boundary
- Add a small React error boundary only if it fits the current application structure cleanly.
- Keep its fallback UI simple and useful.
- Do not add a third-party error-monitoring service or unrelated recovery features.

### 8.5 Backend wake-up messaging
- Improve existing first-visit/backend-wake-up or cold-start messaging where the current UI already handles API availability.
- Keep the change limited to clearer user feedback; do not add new backend infrastructure or alter retry/auth behavior.

## 9. Phase 6 — Documentation and final review

### 9.1 README
Create or revise the root README to be frontend/React portfolio focused and accurate. It should explain:
- What HireFlow does.
- The candidate and company workflows that remain.
- The main frontend technologies actually used.
- The high-level React application structure and state-management approach.
- Authentication and routing at a useful high level.
- How to install and run the frontend and backend using the actual project scripts and environment requirements.
- Any required environment-variable setup without exposing real secrets.
- The retained AI capabilities and any required configuration.
- Known limitations or manual setup requirements.

Do not claim that the project has features, integrations, deployment, or verification that have not been confirmed. Avoid presenting the project primarily as a full-stack/MERN showcase; emphasize the React frontend while accurately acknowledging the backend.

### 9.2 Documentation cleanup
- Remove or update docs that describe deleted features.
- Update architecture/setup instructions when the implementation changes.
- Keep documentation concise and consistent with the actual repository.

### 9.3 Final review
Manually inspect the affected routes and code paths where practical. Review candidate and company workflows against the preservation lists in Section 3. Check imports, route references, navigation, environment setup, and build/lint commands where available.

There is intentionally no test-suite requirement. Do not add tests, and do not claim that tests were run or passed. Report exactly what was and was not verified. Do not claim a build or lint check passed unless it was actually run and its result observed.

## 10. Implementation workflow

For each phase:
1. Inspect the relevant existing code and its dependencies before editing.
2. Identify the smallest safe set of changes that satisfies the plan.
3. Make changes only in this repository on `main`.
4. Keep commits focused and use clear messages.
5. Review the resulting diff for accidental behavior changes, unrelated formatting, broken references, or changes to backend contracts.
6. Update this document if a scope detail is explicitly approved to change.
7. Report completed work, files/areas changed, verification performed, unresolved issues, and the next phase.

Do not begin a later phase by assuming an earlier phase is complete. Track progress explicitly in the implementation updates.

## Implementation progress

### Phase 9 — Complete recruiter removal (complete)

User-approved scope update:
- HireFlow supports only candidate and company-owner accounts. Recruiters are not a supported account type.
- No existing data needs to be preserved. Do not add migration scripts, compatibility layers, legacy-role handling, fallback behavior, historical recruiter-data preservation, or data-cleanup code.
- Company owners retain their existing company profile, job, and applicant workflows, including their own company-admin profile.

Completed in this follow-up on `main`:
- Removed `RECRUITER` from backend and frontend role constants and role display handling.
- Removed recruiter dashboard redirection and restricted company frontend routes to `OWNER`.
- Removed the recruiter model.
- Replaced recruiter-aware company access with owner-only company access.
- Restricted company, job, application, analytics, and AI company-side routes to `OWNER`.
- Simplified company-admin profile service and presentation; removed recruiter-specific display behavior and response fields.
- Updated README and Redux architecture documentation to describe company-owner-only workflows.
- Removed the recruiter model import and recruiter fixture creator from the shared test helper.
- Removed recruiter-only authorization, job, company-profile, company-member-profile, and analytics integration tests and their recruiter fixture setup. Retained owner workflow coverage and changed company-side application tests to authenticate as the owner.
- Updated auth validation tests to use a generic unsupported role rather than the removed recruiter role.
- Removed the remaining recruiter profile lookup from authentication middleware, recruiter navigation branch, login redirection, job-details company-role check, and stale recruiter OpenAPI role/path definitions.
- Updated candidate profile and company setup copy so it no longer describes recruiter-specific workflows.

Final static audit:
- Reviewed all 108 backend JavaScript/MJS files and all 165 frontend JavaScript/JSX files for recruiter-role, recruiter-model, recruiter-fixture, and recruiter-route references.
- Removed the stale recruiter lookup in backend authentication middleware, the recruiter navigation branch, login redirection, job-details role check, and recruiter OpenAPI schema/path definitions discovered during the audit.
- Reviewed repository documentation and setup files; the README now describes the two supported account types, while this plan retains recruiter terminology only where needed to document the removal decision and implementation history.
- Confirmed the recursive repository tree contains no recruiter-named paths.
- No tests, lint, or build have been run; do not claim runtime verification.

### Phase 8 — Cross-repository stale-code audit (complete for the original simplification scope; recruiter removal completed in Phase 9)

Static reference audit performed against the current repository tree:
- Reviewed all 109 backend JavaScript/MJS source and test files for references to retired AI features, application snapshots, deleted model names, removed analytics endpoints, recruiter-management APIs, and removed environment keys.
- Reviewed all 164 frontend JavaScript/JSX source files for deleted AI components, thunks, API methods, state fields, route names, and obsolete feature copy.
- Removed the stale candidate dashboard job-fit promotion and the unused homepage AI showcase that still described retired shortlist, interview-kit, comparison, and job-fit capabilities.
- Updated the job-recommendation enhancement label to describe its actual behavior: deterministic job matching can use stored resume insights without generating another AI result.
- Updated old test setup/configuration references and removed tests that exclusively targeted deleted endpoints/features. Existing tests were not run and no new tests were added.
- The later recruiter-removal audit found and removed active application-code references from role routing, company access, company/job/application/analytics/AI route authorization, and company-admin profile presentation. The final recruiter-specific reference audit and test cleanup were completed in Phase 9.

Audit limitations:
- This was a source/reference audit, not runtime verification. It does not prove that the application builds or that the retained workflows work at runtime.
- No tests, lint, or build commands were run, as instructed / unavailable in the current environment.

### Phase 7 — Backend removal of retired features (complete)

Removed backend implementation that existed only for explicitly retired frontend capabilities:
- Candidate job-specific AI resume-fit generation and its cached JobResumeFit model.
- Company application resume-review and interview-kit eligibility/generation integrations, including application snapshot schema fields.
- Candidate comparison and suggested-shortlist services and their persistence models.
- Related AI controller methods, API routes, validation schemas, prompt builders, usage feature keys/limits, environment validation, and OpenAPI documentation.
- Application list/detail response fields and application-service dependencies that exposed the retired shortlist, comparison, resume-review, and interview-kit features.
- The retired AI resume-fit integration from recommendations. Candidate recommended jobs and the deterministic match breakdown remain; stored resume insights can still contribute to deterministic matching.
- All recruiter functionality is being removed: recruiter role, recruiter model, recruiter company access, recruiter profile handling, and recruiter authorization on company/job/application/analytics/AI routes. Company-owner profile editing remains company-admin-only.
- Unused analytics endpoints for hiring funnel, top jobs, top applicants, and candidate overview. The company overview endpoint used by the current dashboard remains.

Data compatibility:
- No database migration or destructive data cleanup was performed.
- Existing stored application fields from the retired features are not migrated or deleted from MongoDB; they are no longer part of the active application schema or application-service behavior.
- The legacy APPLICATION_RESUME resume-analysis source enum remains to avoid invalidating historical records, but no new application-resume analysis is generated by the retained backend.
- Recruiter accounts and data are not preserved. No recruiter migration, compatibility layer, legacy-role support, or data-preservation code is required or permitted.

### Phase 6 — Documentation and frontend review (complete)

Completed in `main`:
- Rewrote the root README as a frontend-focused guide for the simplified repository.
- Updated the README's workflows, retained AI scope, Redux slices, local setup, environment configuration, and available frontend scripts.
- Updated `frontend/REDUX_ARCHITECTURE.md` to match the current slices and retained AI operations.
- Removed the old README claims and instructions for recruiter management, analytics panels, and the removed AI tools.
- Updated the clone instructions to use `sahil-2403/Hireflow-copy`.
- The README no longer embeds the old screenshots. Screenshot files were retained because their current visual accuracy was not inspected; no binary assets were deleted without verification.

Final repository review:
- Confirmed the default branch is `main` and the latest changes are in `sahil-2403/Hireflow-copy`.
- Confirmed the recruiter-management page/schema/skeleton, removed AI components, old authentication visual-panel components, and obsolete homepage AI showcase are absent from the current tree. Recruiter role/profile support was still present at that point and is now explicitly in scope for complete removal.
- Confirmed only the two retained AI feature cards remain in the AI component folder.
- Confirmed no TypeScript files or GitHub workflow files were added.
- Backend cleanup was subsequently completed in Phases 7 and 8; see the detailed backend change and audit records below.
- Confirmed the README and Redux architecture document describe the current frontend scope.
- All work was committed directly to the new repository's `main` branch, as requested. The original `sahil-2403/Hireflow` repository was not modified.

Outstanding validation:
- Phase 5 remains partially complete because the repository could not be cloned in the available environment: DNS/network access to GitHub failed. Therefore `npm run lint` and `npm run build` have not been run, and no successful build/lint result is claimed.
- No tests were added or run, as explicitly instructed.
- The next local verification step is to run `npm run lint` and `npm run build` from `frontend` in the user's local clone and share any output that needs correction.

### Phase 5 — Quality improvements (partially complete)

Completed in `main`:
- Added a small `AppErrorBoundary` around the application. It provides a reload fallback for rendering/lifecycle errors and logs the error for local debugging.
- Improved shared API error messages for request timeouts and connection failures so users are told the service may be starting up and can retry after a short wait.
- Confirmed the job-related pages already use the shared `utils/getApiError.js` helper; no competing error-normalization helper was introduced.

Intentionally not changed:
- Existing `window.confirm` calls remain where used for application-status and company-logo actions. The only existing dialog is the logout-specific `LogoutDialog`; reusing it for unrelated confirmations would couple unrelated behavior, and no suitable generic dialog pattern exists.
- No ESLint suppressions or broad formatting changes were added.

Verification limitations:
- The container could not reach GitHub to clone the repository, so frontend dependencies could not be installed and build/lint commands could not be run.
- No tests have been added or run, in accordance with the project instructions. Do not treat the error boundary or messaging changes as runtime-verified.

### Phase 4 — Component and page structure review (complete)

Reviewed the prioritized files and related code after the feature removals:
- `HomePage.jsx` is now a focused 398-line page with small local components for the latest-job cards/section and candidate/company entry points.
- `CompanyJobApplicationsPage.jsx` is now 621 lines after removing shortlist/comparison behavior. Its remaining local components separate the job header, pipeline summary, and pagination from route-level fetching and filters.
- `CompanyApplicationDetailsPage.jsx` retains focused local cards for candidate, job, stage, match, and submission information. Splitting each one-use card into another file would add indirection without a clear reuse or clarity benefit.
- `JobsPage.jsx` retains URL-driven filters, pagination, and request-state handling; those responsibilities belong together at the route level.
- `PublicNavbar.jsx` contains responsive navigation plus mobile-drawer focus and scroll handling. A broad split would risk accessibility behavior without a clear responsibility boundary.
- The two retained AI cards contain feature-specific form/result states and helper UI; they remain separate components rather than being moved into generic abstractions.
- `CandidateDashboardOverview.jsx` and `CompanyProfilePage.jsx` already separate their main UI sections into local components.

No additional structural extraction was made where it would only move one-use code or introduce more prop plumbing. The substantial page-size reductions from Phases 1 and 2 are retained. This follows the plan's preference for cohesion over line-count targets.

Verification so far:
- Reviewed component/function boundaries and the changed page composition for the prioritized files.
- No build or lint command has been run. No tests have been added or run, in accordance with the project instructions.

### Phase 3 — Authentication presentation and homepage (complete)

Completed in `main`:
- Added one small reusable `AuthSidePanel` for login, candidate registration, company registration, password recovery, and email verification.
- Updated all six authentication pages to use the shared panel and removed the two previous large visual-panel components.
- Kept `AuthPageShell` and the existing page-specific form components. No authentication requests, validation, redirects, Google sign-in behavior, or form state logic were changed.
- The homepage simplification is recorded in Phase 1: job search, popular filters, latest jobs, and candidate/company entry points remain.

Verification so far:
- Confirmed all six authentication pages now import/use `AuthSidePanel`.
- Confirmed the old `AuthVisualPanel` and `AuthSupportVisualPanel` files are deleted and no old-panel references remain in those pages.
- No build or lint command has been run. No tests have been added or run, in accordance with the project instructions.

### Phase 2 — AI feature simplification (complete)

Completed in `main`:
- Retained only candidate resume insights and the company job-post assistant in the active frontend AI experience.
- Removed candidate job/resume fit UI, company application resume review, interview-kit generation, candidate comparison, and suggested shortlisting.
- Removed the related page integrations, applicant comparison selection controls, AI Redux thunks/state tracking, and frontend API methods.
- Preserved the candidate's existing deterministic job-match breakdown; it is not the removed AI resume-fit feature.
- Preserved shared AI provider/usage infrastructure and the two retained backend workflows. Removed the backend endpoints and feature-specific services, prompts, schemas, usage keys/limits, persistence fields, and cached-result models belonging only to the retired AI features.

Verification so far:
- Confirmed the five removed AI component files are absent from the frontend tree.
- Inspected the affected candidate job-details, company application-details, and company job-applications pages; no references to the removed AI components or thunks remain in those files.
- Confirmed the AI slice now tracks only the retained candidate resume-insights operations plus the existing job-post-suggestion state.
- No build or lint command has been run. No tests have been added or run, in accordance with the project instructions.

### Phase 1 — Primary UI simplification (complete)

Completed in `main`:
- Removed the owner-facing recruiter-management page, route, navigation link, page skeleton, form schema, recruiter-specific Redux state/thunks, and frontend recruiter API methods. The later user-approved scope update now requires removing the remaining recruiter role and company-member profile support as well.
- Simplified the company dashboard to the company workspace, four useful hiring metrics, and recent applications. Removed the dashboard's hiring-funnel, top-jobs, top-applicants panels and their frontend requests/state while retaining the company-overview request and request-ID protection.
- Simplified the homepage from 865 to 398 lines while preserving keyword/location search, popular job filters, latest jobs, and candidate/company registration entry points.

Cleanup decisions:
- The former homepage AI presentation module was deleted after the simplified homepage was inspected and no longer referenced it.
- SuggestedJobsEnhancementCard remains because it presents deterministic recommendations that use stored candidate resume insights; its label now describes resume-informed suggestions rather than presenting it as a separate AI feature.
- No screenshot or other binary asset was deleted because its visual accuracy and references were not verified.

Verification so far:
- Confirmed on GitHub that the recruiter route, navigation link, page files, recruiter Redux references, and recruiter API methods are removed from the active frontend code.
- The recruiter role was subsequently removed from role-based routing and account constants.
- Confirmed the homepage and dashboard imports have no obvious unused imports in the inspected files.
- No build or lint command has been run. No tests have been added or run, in accordance with the project instructions.

## 11. Definition of done

The simplification is complete when:
- The two retained AI capabilities work as before.
- All preserved candidate and company workflows remain represented and their affected paths have been reviewed.
- Explicitly removed features and their dead supporting code are gone without deleting shared dependencies.
- The authentication UI and homepage are simpler without changing auth behavior.
- The prioritized large files have been reviewed and refactored only where useful.
- Small quality improvements in Section 8 have been applied where safe and appropriate, with any skipped items explained.
- README and related docs accurately describe the simplified application.
- No TypeScript, RTK Query, tests/testing framework, CI/CD, demo access, or unrelated product features have been introduced.
- All changes exist only in `sahil-2403/Hireflow-copy` on `main`.
- Verification claims are accurate and limitations are documented.

---

**Source of truth:** This file governs the agreed simplification work. When implementation details are unclear, inspect the existing code first. If a decision would remove or materially change a preserved workflow, alter backend contracts, or expand product scope, pause and ask for approval rather than guessing.
