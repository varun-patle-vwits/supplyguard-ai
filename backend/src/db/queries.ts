
import { sql } from "drizzle-orm";
import { db } from "./index.js";

export async function findAffectedCompanies(
  supplierName: string
) {
  const result = await db.execute(sql`
    WITH RECURSIVE affected_companies AS (

      SELECT
        c.id,
        c.name,
        0 AS dependency_level

      FROM companies c
      WHERE c.name = ${supplierName}

      UNION ALL

      SELECT
        customer.id,
        customer.name,
        ac.dependency_level + 1

      FROM affected_companies ac

      JOIN supply_relationships sr
        ON sr.provider_company_id = ac.id

      JOIN companies customer
        ON customer.id = sr.customer_company_id
    )

    SELECT *
    FROM affected_companies
    ORDER BY dependency_level
  `);

  return result.rows;
}
