---
name: supply-chain-domain
description: Understand automotive supply chains, OEMs, supplier tiers, supplier relationships, disruption propagation, inventory and mitigation. Use when implementing SupplyGuard AI business logic or analysing supplier data.
---

# Automotive Supply Chain Domain

## Core concepts

- OEM: Original Equipment Manufacturer.
- Tier 1: Direct supplier to an OEM.
- Tier 2: Supplier to a Tier 1 company.
- Tier 3: Supplier to a Tier 2 company.

Supplier tiers are relative to the OEM.

## Relationship direction

Always represent supply relationships as:

Provider -> Customer

Example:

Supplier C -> Supplier B -> Supplier A -> Volkswagen

## Disruption investigation

When a supplier disruption occurs:

1. Identify the disrupted supplier.
2. Validate the disruption information.
3. Trace downstream customer dependencies.
4. Identify potentially affected companies.
5. Retrieve inventory and consumption information.
6. Assess potential shortage exposure.
7. Identify alternative supply options.
8. Prepare an evidence-based report.

## Business rules

- A disruption does not automatically mean production stops.
- Inventory can delay the impact of a disruption.
- Alternative suppliers must be qualified and have available capacity.
- Delivery time and component compatibility matter.
- Distinguish direct from indirect exposure.
- Never invent supplier relationships or inventory data.
- Mark unknown information as unknown.
- Clearly distinguish estimates from verified facts.
