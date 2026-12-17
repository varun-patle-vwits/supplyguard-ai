# SupplyGuard AI Architecture

> **Scope:** This document describes the implementation currently present on `main`. The repository is an early backend proof of concept; capabilities described as future intent are not treated as implemented architecture.

## Overview

SupplyGuard AI currently contains a TypeScript backend prototype for tracing downstream companies affected by a supplier disruption. The runnable application entry point queries PostgreSQL for companies connected through provider-to-customer supply relationships and prints the results. A separate smoke-test entry point exercises the Microsoft Copilot SDK, but it is not connected to the supply-chain query flow.

The repository currently has no frontend, HTTP/API server, disruption or inventory model, or integrated investigation agent implementation. Those should be considered future scope rather than existing components.

## Current component view

:::mermaid
flowchart LR
    Operator[Developer / operator] --> Entry[backend/src/index.ts]
    Entry --> Query[backend/src/db/queries.ts]
    Query --> ORM[Drizzle ORM]
    ORM --> PG[(PostgreSQL)]
    Seed[backend/src/db/seed.ts] --> ORM
    Smoke[backend/src/copilot-smoke.ts] --> SDK[Microsoft Copilot SDK]
:::

The main entry point invokes `findAffectedCompanies("Supplier C")`, prints the returned rows, and closes the PostgreSQL connection pool. The seed entry point creates example companies and supplier relationships. The Copilot smoke script is a standalone connectivity experiment and does not call the database query module.

## Repository structure

| Path | Responsibility |
| --- | --- |
| `backend/src/index.ts` | Current runnable supply-chain query entry point. |
| `backend/src/db/index.ts` | Loads environment configuration and constructs the PostgreSQL pool and Drizzle client. |
| `backend/src/db/schema.ts` | Drizzle table definitions for companies and supply relationships. |
| `backend/src/db/queries.ts` | Recursive query for finding downstream companies from a supplier. |
| `backend/src/db/seed.ts` | Inserts fictional company and relationship data for local development. |
| `backend/src/copilot-smoke.ts` | Standalone Copilot SDK smoke test. |
| `backend/drizzle/` | Generated PostgreSQL migration and Drizzle metadata. |
| `backend/drizzle.config.ts` | Drizzle Kit schema, output, dialect, and database connection configuration. |

## Data model and query flow

The database currently models two entities:

- **Company** (`companies`): unique name, company type, location, creation timestamp.
- **Supply relationship** (`supply_relationships`): provider company, customer company, and component name. Foreign keys reference `companies`; a uniqueness constraint prevents duplicate provider/customer/component triples, and a check constraint prevents a company from supplying itself.

Relationship direction is **provider → customer**. For example, the seed data represents `Supplier C → Supplier B → Supplier A → Volkswagen`. `findAffectedCompanies` starts from the named supplier and uses a PostgreSQL recursive CTE to follow relationships in that direction, returning each reachable company with a dependency level.

:::mermaid
flowchart LR
    C[Supplier C] -->|Semiconductor Materials| B[Supplier B]
    B -->|Electronic Control Modules| A[Supplier A]
    A -->|Vehicle Electronic Modules| VW[Volkswagen]
:::

The current query uses `UNION ALL` and has no explicit cycle-detection or maximum-depth condition. If relationship data can contain cycles, traversal should be bounded before this query is used with untrusted or production data.

## Runtime and configuration

The backend is an ES module TypeScript project using Node.js, `tsx`, `pg`, Drizzle ORM, and Drizzle Kit. Its package scripts expose a development entry point, Copilot smoke test, migration generation/application, Drizzle Studio, and database seeding. The package declares pnpm as its package manager.

`DATABASE_URL` is required by the database module and Drizzle Kit configuration. The application loads `.env` through `dotenv/config`; credentials should be supplied through environment configuration and not committed. The PostgreSQL pool is configured with a maximum of 10 connections and is explicitly closed by the current command-line entry points.

## AI integration boundary

The Copilot SDK is currently only exercised by `backend/src/copilot-smoke.ts`. That script creates a client in coding-agent mode, starts a session without available tools, sends a prompt, logs the response, and stops the client. No agent orchestration, domain tools, evidence retrieval, or AI-backed response path is currently wired into the main supply-chain query.

## Current limitations and next architectural seams

- The only current user-facing flow is a command-line query; no HTTP API or frontend is present in the repository snapshot inspected.
- The schema contains no disruption events, inventory, risk assessments, or recommendations yet.
- Supply-chain traversal has no explicit cycle or depth protection.
- The Copilot smoke test is separate from application behavior and has no database or domain tools.
- No automated test files or CI workflows were present in the repository structure inspected.

These are observations about the current code, not requirements to add those components. When extending the prototype, keep database access behind the existing database/query modules, use deterministic code for graph traversal and calculations, and expose any AI behavior through narrowly scoped, validated tools rather than unrestricted database access.
