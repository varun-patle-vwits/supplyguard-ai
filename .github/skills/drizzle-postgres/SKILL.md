---
name: drizzle-postgres
description: Design, implement, query, migrate and test PostgreSQL databases using Drizzle ORM and TypeScript. Use for schema changes, migrations, joins, recursive CTEs, transactions and database debugging.
---

# PostgreSQL and Drizzle Engineering

## Responsibilities

Help implement the SupplyGuard AI database layer.

## Standards

- Use Drizzle ORM with PostgreSQL.
- Define tables using pgTable.
- Define foreign keys and constraints explicitly.
- Use Drizzle Kit for migrations.
- Never assume a migration has been applied.
- Explain generated SQL when introducing schema changes.
- Use parameterized SQL for recursive CTEs.
- Prefer relational queries for ordinary operations.
- Use recursive CTEs for multi-tier supplier traversal.
- Add cycle protection and a maximum traversal depth.
- Use transactions for related writes.
- Write tests for complex queries.

## Workflow

1. Inspect existing schema and migrations.
2. Explain the proposed database change.
3. Modify the Drizzle schema.
4. Generate a migration.
5. Review the generated SQL.
6. Apply the migration only when appropriate.
7. Verify the resulting database structure.
8. Add or update tests.

Never delete existing data or reset the database
without explicit developer approval.
