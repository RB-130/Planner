import { spawnSync } from "node:child_process";

// Preview-builds delen de productiedatabase; alleen de productie-deploy (of een
// lokale build, waar VERCEL_ENV ontbreekt) mag migraties uitvoeren.
if (process.env.VERCEL_ENV === "preview") {
  console.log("Preview-build: prisma migrate deploy overgeslagen.");
  process.exit(0);
}

// Het advisory lock bleef op de gepoolde Neon-verbinding hangen en liet builds
// steeds met P1002 vastlopen. Omdat alleen productie nog migreert, lopen er geen
// gelijktijdige migraties meer en is het lock overbodig.
const result = spawnSync("npx", ["prisma", "migrate", "deploy"], {
  stdio: "inherit",
  env: { ...process.env, PRISMA_SCHEMA_DISABLE_ADVISORY_LOCK: "1" },
});

process.exit(result.status ?? 1);
