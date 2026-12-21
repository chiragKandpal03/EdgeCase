# Project: EdgeCase (Interactive DSA & Mock Interview Coach)

## Tech Stack
- Backend: Java 21, Spring Boot, Maven, Spring Data JPA, PostgreSQL, Spring AI (Gemini)
- Frontend: React, TypeScript, Vite, Tailwind CSS, Monaco Editor
- Deployment: Vercel Services (`vercel.json` with `backend/Dockerfile` + `frontend/` Vite)

## Coding Rules
- Backend: Use constructor injection, Java records for DTOs, and Jakarta `@Valid` on all request bodies.
- Frontend: Strict TypeScript (no `any`). Always call backend endpoints via relative `/api/...` paths.
- Security: Never hardcode API keys or database URLs; always read from environment variables.