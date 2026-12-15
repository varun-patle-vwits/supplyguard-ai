
import { pool } from "./db/index.js";
import { findAffectedCompanies } from "./db/queries.js";

async function main() {
  try {
    const affectedCompanies =
      await findAffectedCompanies("Supplier C");

    console.log("Companies potentially affected:");
    console.table(affectedCompanies);

  } catch (error) {
    console.error("Investigation failed:", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

main();
