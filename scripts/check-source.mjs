// Source check (R1.3, R11.2, R20.7, R20.8, R24.1, R24.2). Plain Node.js, no dependency.
// Fails when:
//  1. a Site_Config value appears in a source file other than src/config/site.ts,
//  2. a route literal appears in a source file other than src/routes.ts,
//  3. a class selector in src/styles is used by no source file and is not a library class,
//  4. a component file does not export a component named after the file, or declares another one.
// Test files and test helpers are excepted from checks 1 and 2.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const src = join(root, "src");

/** Class names that come from Bootstrap, react-bootstrap, or other libraries. */
const LIBRARY_CLASSES = new Set([
  "active",
  "btn",
  "btn-primary",
  "card",
  "card-body",
  "card-img-top",
  "card-text",
  "card-title",
  "collapse",
  "collapsed",
  "container",
  "container-fluid",
  "d-flex",
  "dropdown-menu",
  "fixed-top",
  "img-fluid",
  "nav-link",
  "nav-item",
  "navbar",
  "Typewriter__cursor",
  "navbar-brand",
  "navbar-collapse",
  "navbar-nav",
  "navbar-toggler",
  "navbar-toggler-icon",
  "row",
  "show",
  "sticky",
  "tsparticles-canvas-el",
]);

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const rel = (file) => relative(root, file).split(sep).join("/");
const isTest = (file) => {
  const r = rel(file);
  return (
    /\.(test|property\.test)\.[tj]sx?$/.test(r) ||
    /\.test\.[tj]sx?$/.test(r) ||
    r.startsWith("src/test/") ||
    r.includes("/__fixtures__/")
  );
};

const all = walk(src);
const sourceFiles = all.filter((f) => /\.(ts|tsx)$/.test(f) && !isTest(f));
const failures = [];

/** String literal contents of a source text, with the line of each. */
function stringLiterals(text) {
  const found = [];
  const re = /"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g;
  let m;
  while ((m = re.exec(text))) {
    const value = m[1] ?? m[2] ?? m[3];
    const line = text.slice(0, m.index).split("\n").length;
    found.push({ value, line });
  }
  return found;
}

const stripComments = (text) =>
  text
    .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "))
    .replace(/^\s*\/\/.*$/gm, "");

// 1 and 2: values of the two single-source files.
const siteFile = join(src, "config", "site.ts");
const routesFile = join(src, "routes.ts");
const siteValues = [
  ...new Set(
    stringLiterals(stripComments(readFileSync(siteFile, "utf8")))
      .map((s) => s.value)
      .filter((v) => v.length >= 4),
  ),
];
const routeValues = [
  ...new Set(
    stringLiterals(stripComments(readFileSync(routesFile, "utf8"))).map(
      (s) => s.value,
    ),
  ),
];

for (const file of sourceFiles) {
  if (file === siteFile || file === routesFile) continue;
  const text = stripComments(readFileSync(file, "utf8"));
  const isImport = (line) => /^\s*(import|export)\b.*\bfrom\b/.test(line);
  const lines = text.split("\n");
  for (const { value, line } of stringLiterals(text)) {
    if (isImport(lines[line - 1])) continue;
    const site = siteValues.find((v) => value.includes(v));
    if (site)
      failures.push(
        `${rel(file)}:${line}: Site_Config value "${site}" outside config/site.ts`,
      );
    if (routeValues.includes(value))
      failures.push(
        `${rel(file)}:${line}: route literal "${value}" outside routes.ts`,
      );
  }
}

// 3: unused class selectors.
const cssFiles = all.filter(
  (f) => f.startsWith(join(src, "styles") + sep) && f.endsWith(".css"),
);
const sourceText = all
  .filter((f) => /\.(ts|tsx)$/.test(f) && !isTest(f))
  .map((f) => readFileSync(f, "utf8"))
  .join("\n");
const usedTokens = new Set(sourceText.match(/[A-Za-z_][\w-]*/g));
for (const file of cssFiles) {
  const css = readFileSync(file, "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/url\([^)]*\)/g, "")
    .replace(/"[^"]*"|'[^']*'/g, "")
    .replace(/\{[^{}]*\}/g, "{}"); // drop declaration blocks, keep selectors and at-rule heads
  const selectors = css.replace(/\{\}?/g, " ").replace(/\}/g, " ");
  const names = new Set();
  for (const m of selectors.matchAll(/\.(-?[A-Za-z_][\w-]*)/g)) names.add(m[1]);
  for (const name of names) {
    if (!usedTokens.has(name) && !LIBRARY_CLASSES.has(name)) {
      failures.push(
        `${rel(file)}: class selector ".${name}" is used by no source file`,
      );
    }
  }
}

// 4: one component per file, named after the file.
const componentFiles = sourceFiles.filter(
  (f) =>
    f.endsWith(".tsx") &&
    (rel(f).startsWith("src/components/") || rel(f).startsWith("src/pages/")) &&
    /^[A-Z]/.test(basename(f)),
);
for (const file of componentFiles) {
  const name = basename(file, ".tsx");
  const text = stripComments(readFileSync(file, "utf8"));
  const declared = new Set();
  for (const m of text.matchAll(
    /^(?:export\s+)?(?:default\s+)?(?:function|class)\s+([A-Z]\w*)/gm,
  ))
    declared.add(m[1]);
  for (const m of text.matchAll(
    /^(?:export\s+)?const\s+([A-Z]\w*)\s*(?::[^=]+)?=\s*(?:\(|memo|forwardRef|lazy|function|[\w]*\s*=>)/gm,
  ))
    declared.add(m[1]);
  const exported = new RegExp(
    `^export\\s+(?:default\\s+)?(?:function|class|const)\\s+${name}\\b|^export\\s*\\{[^}]*\\b${name}\\b`,
    "m",
  ).test(text);
  if (!exported)
    failures.push(`${rel(file)}: does not export a component named "${name}"`);
  for (const other of declared) {
    if (other !== name)
      failures.push(`${rel(file)}: declares a second component "${other}"`);
  }
}

if (failures.length > 0) {
  console.error(`check-source: ${failures.length} finding(s)`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
console.log("check-source: ok");
