#!/usr/bin/env node
/**
 * Finds and strips hidden JS droppers appended after legitimate config
 * (postcss.config.*, next.config.*, etc.), and ensures env files are gitignored.
 *
 * Usage:
 *   node scripts/strip-injected-payloads.mjs        # dry-run
 *   node scripts/strip-injected-payloads.mjs --write
 */
import fs from "node:fs";
import path from "node:path";

const WRITE = process.argv.includes("--write");
const ROOT = process.cwd();
const SKIP_DIRS = new Set([
  ".git", "node_modules", ".next", "out", "build", "dist", "coverage",
]);
const SCAN_EXT = new Set([".mjs", ".js", ".cjs", ".ts", ".mts", ".cts"]);
const ENV_GITIGNORE_ENTRIES = [".env", ".env.local"];

const MARKERS = [
  /global\.i\s*=/,
  /global\['r'\]\s*=\s*require/,
  /child_proc/,
  /ETH_RPC_URL/,
  /eth_getBlo/,
  /eth_blockN/,
  /x-payload-/,
  /_0x[0-9a-f]{4,}/,
];

const CLEAN_POSTCSS = `const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
`;

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith(".") && ent.name !== ".env") {
      if (ent.isDirectory() && SKIP_DIRS.has(ent.name)) continue;
      if (ent.isDirectory() && ent.name !== ".") continue;
    }
    if (SKIP_DIRS.has(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (SCAN_EXT.has(path.extname(ent.name))) out.push(p);
  }
  return out;
}

function looksInfected(text) {
  return MARKERS.filter((re) => re.test(text)).length >= 2;
}

function stripPayload(text) {
  const exportRe = /^export default config;?/m;
  const m = text.match(exportRe);
  if (m && m.index != null) {
    const after = text.slice(m.index + m[0].length);
    if (looksInfected(after) || after.length > 500) {
      return text.slice(0, m.index + m[0].length).trimEnd() + "\n";
    }
  }
  return null;
}

function parseGitignorePatterns(contents) {
  return contents
    .split(/\r?\n/)
    .map((line) => line.replace(/#.*$/, "").trim())
    .filter(Boolean)
    .filter((line) => !line.startsWith("!"));
}

function patternCovers(pattern, filename) {
  const norm = pattern.replace(/^\//, "");
  if (norm === filename) return true;
  if (norm.endsWith("*") && filename.startsWith(norm.slice(0, -1))) return true;
  return false;
}

function ensureGitignoreEnvEntries() {
  const gitignorePath = path.join(ROOT, ".gitignore");
  const logs = [];

  if (!fs.existsSync(gitignorePath)) {
    const body = `${ENV_GITIGNORE_ENTRIES.join("\n")}\n`;
    if (WRITE) fs.writeFileSync(gitignorePath, body);
    logs.push(`${WRITE ? "CREATED" : "WOULD-CREATE"}  .gitignore  (${ENV_GITIGNORE_ENTRIES.join(", ")})`);
    return logs;
  }

  const original = fs.readFileSync(gitignorePath, "utf8");
  const patterns = parseGitignorePatterns(original);
  const missing = ENV_GITIGNORE_ENTRIES.filter(
    (entry) => !patterns.some((pattern) => patternCovers(pattern, entry)),
  );

  if (!missing.length) {
    logs.push("GITIGNORE  .env and .env.local are already ignored");
    return logs;
  }

  const suffix = original.endsWith("\n") || original.length === 0 ? "" : "\n";
  const next = `${original}${suffix}\n# env files\n${missing.join("\n")}\n`;
  if (WRITE) fs.writeFileSync(gitignorePath, next);
  logs.push(`${WRITE ? "ADDED" : "WOULD-ADD"}  .gitignore  (${missing.join(", ")})`);
  return logs;
}

const files = walk(ROOT);
const hits = [];

for (const file of files) {
  if (file.endsWith("strip-injected-payloads.mjs")) continue;

  const text = fs.readFileSync(file, "utf8");
  if (!looksInfected(text) && !file.endsWith("postcss.config.mjs")) continue;

  const rel = path.relative(ROOT, file);
  const isPostcss = path.basename(file).startsWith("postcss.config");
  const cleaned = isPostcss ? CLEAN_POSTCSS : stripPayload(text);

  if (!cleaned || cleaned === text) {
    if (looksInfected(text)) hits.push({ rel, action: "manual-review" });
    continue;
  }

  hits.push({ rel, action: WRITE ? "stripped" : "would-strip", before: text.length, after: cleaned.length });
  if (WRITE) fs.writeFileSync(file, cleaned);
}

if (!hits.length) {
  console.log("No injected payloads found.");
} else {
  for (const h of hits) {
    console.log(
      h.action === "manual-review"
        ? `REVIEW  ${h.rel}`
        : `${h.action.toUpperCase()}  ${h.rel}  (${h.before} -> ${h.after} bytes)`
    );
  }
}

for (const line of ensureGitignoreEnvEntries()) {
  console.log(line);
}

if (!WRITE) console.log("\nDry-run only. Re-run with --write to apply.");
