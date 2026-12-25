import { config } from "dotenv";
import { defineConfig } from "prisma/config";

config({ path: [".env.local", ".env"], quiet: true });

// Used by the Prisma CLI only (migrate, db pull, studio), so it takes the
// direct, non-pooled connection. The app connects with DATABASE_URL instead:
// see src/lib/db/prisma.ts.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // process.env rather than env(), so `prisma generate` works without it.
    url: process.env.DIRECT_URL,
  },
});
