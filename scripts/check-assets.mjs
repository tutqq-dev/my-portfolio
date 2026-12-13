// Verifies the 11 binary assets exist with their recorded byte sizes.
import { statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const EXPECTED = {
  "src/assets/about.png": 107468,
  "src/assets/avatar.svg": 13047,
  "src/assets/home-bg.jpg": 32178,
  "src/assets/home-main.svg": 110099,
  "src/assets/pre.svg": 1977,
  "src/assets/Certificate/CloudApplicationDevelopmentFoundations.png": 666890,
  "src/assets/Certificate/IBMDevOpsandSoftwareEngineering.png": 608194,
  "src/assets/Certificate/IBMFullStackSoftwareDeveloper.png": 676995,
  "src/assets/Projects/portfolio.png": 300495,
  "public/favicon.png": 2984,
  "public/og-image.png": 510072,
};

const problems = [];
for (const [file, expected] of Object.entries(EXPECTED)) {
  let size;
  try {
    size = statSync(resolve(root, file)).size;
  } catch {
    problems.push(`${file}: missing`);
    continue;
  }
  if (size !== expected) {
    problems.push(`${file}: expected ${expected} bytes, found ${size}`);
  }
}

if (problems.length > 0) {
  console.error("Asset check failed:");
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`Asset check passed: ${Object.keys(EXPECTED).length} files.`);
