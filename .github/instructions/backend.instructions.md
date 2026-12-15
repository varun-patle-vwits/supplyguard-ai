---
applyTo: "backend/**/*.ts"
---

# Backend Development Instructions

- Use TypeScript with strict mode.
- Follow the existing Node.js ESM configuration.
- Use Drizzle ORM for database access.
- Keep database queries separate from business logic.
- Validate API inputs using Zod when introduced.
- Never concatenate untrusted input into SQL.
- Use parameterized queries for raw SQL.
- Use transactions for related database writes.
- Handle database errors explicitly.
- Do not put business logic inside route handlers.
- Keep AI agent orchestration separate from database access.
- Write tests for business logic and database queries.
- Explain any new dependency before adding it.
