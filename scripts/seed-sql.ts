// Prints the seed SQL; `pnpm db:seed` writes it to supabase/seed.sql and runs it.
import { cvData } from "../packages/shared/src/seed/index.ts";
import { seedSql } from "../packages/shared/src/db/index.ts";

process.stdout.write(seedSql(cvData));
