
import {
  pgTable,
  serial,
  varchar,
  timestamp,
  integer,
  unique,
  check,
} from "drizzle-orm/pg-core";

import { sql } from "drizzle-orm";

// Stores OEMs and suppliers
export const companies = pgTable("companies", {
  id: serial("id").primaryKey(),

  name: varchar("name", { length: 100 })
    .notNull()
    .unique(),

  companyType: varchar("company_type", { length: 20 })
    .notNull(),

  location: varchar("location", { length: 100 })
    .notNull(),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),
});

// Stores supply relationships between companies
export const supplyRelationships = pgTable(
  "supply_relationships",
  {
    id: serial("id").primaryKey(),

    // Company providing the component/material
    providerCompanyId: integer("provider_company_id")
      .notNull()
      .references(() => companies.id),

    // Company receiving the component/material
    customerCompanyId: integer("customer_company_id")
      .notNull()
      .references(() => companies.id),

    componentName: varchar("component_name", {
      length: 100,
    }).notNull(),
  },
  (table) => [
    unique("unique_supply_relationship").on(
      table.providerCompanyId,
      table.customerCompanyId,
      table.componentName
    ),

    check(
      "different_provider_and_customer",
      sql`${table.providerCompanyId} <> ${table.customerCompanyId}`
    ),
  ]
);
