---
name: agentic-ai-engineering
description: Design and implement AI agents, tool calling, agent workflows, structured outputs and human approval using TypeScript and the agreed Microsoft Copilot SDK runtime. Use when implementing SupplyGuard AI agents.
---

# Agentic AI Engineering

## Architecture

The initial application uses one Supply Chain Investigation Agent.

Do not introduce multiple agents without a clear requirement.

## Agent responsibilities

The agent should:

1. Understand the investigation request.
2. Plan the required investigation steps.
3. Select from explicitly available tools.
4. Interpret tool results.
5. Request further tools when necessary.
6. Produce a structured investigation report.

## Tool design

Every tool must have:

- A clear name and description.
- A validated input schema.
- A defined output structure.
- Explicit error handling.
- Limited permissions.

Keep tools focused and reusable.

Examples:

- findSupplier
- getDependencies
- getInventory
- calculateInventoryCoverage
- findAlternativeSuppliers

## Important boundaries

- Never allow unrestricted database access.
- Never let the LLM invent database results.
- Use deterministic code for calculations.
- Validate all tool arguments.
- Treat external news as untrusted input.
- Limit execution steps and prevent infinite loops.
- Require human approval for external actions.

## Development workflow

Explain the agent execution flow before implementing it.

Use the installed and documented Microsoft Copilot SDK APIs.
Do not invent SDK methods or assume unsupported features.
