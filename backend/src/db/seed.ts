
import { eq } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";

import { db, pool } from "./index.js";
import {
  companies,
  supplyRelationships,
} from "./schema.js";

async function seedDatabase() {
  // 1. Insert companies
  await db
    .insert(companies)
    .values([
      {
        name: "Volkswagen",
        companyType: "OEM",
        location: "Germany",
      },
      {
        name: "Supplier A",
        companyType: "SUPPLIER",
        location: "Germany",
      },
      {
        name: "Supplier B",
        companyType: "SUPPLIER",
        location: "Poland",
      },
      {
        name: "Supplier C",
        companyType: "SUPPLIER",
        location: "Taiwan",
      },
    ])
    .onConflictDoNothing();

  // 2. Retrieve companies and their IDs
  const allCompanies = await db
    .select()
    .from(companies);

  const companyIds = new Map(
    allCompanies.map((company) => [
      company.name,
      company.id,
    ])
  );

  const volkswagenId = companyIds.get("Volkswagen");
  const supplierAId = companyIds.get("Supplier A");
  const supplierBId = companyIds.get("Supplier B");
  const supplierCId = companyIds.get("Supplier C");

  if (
    !volkswagenId ||
    !supplierAId ||
    !supplierBId ||
    !supplierCId
  ) {
    throw new Error("Unable to find seeded companies");
  }

  // 3. Insert supply relationships
  await db
    .insert(supplyRelationships)
    .values([
      {
        providerCompanyId: supplierAId,
        customerCompanyId: volkswagenId,
        componentName: "Vehicle Electronic Modules",
      },
      {
        providerCompanyId: supplierBId,
        customerCompanyId: supplierAId,
        componentName: "Electronic Control Modules",
      },
      {
        providerCompanyId: supplierCId,
        customerCompanyId: supplierBId,
        componentName: "Semiconductor Materials",
      },
    ])
    .onConflictDoNothing();

  console.log("SupplyGuard database seeded successfully!");
}

async function main() {
  try {
    await seedDatabase();
  } catch (error) {
    console.error("Database seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

main();
