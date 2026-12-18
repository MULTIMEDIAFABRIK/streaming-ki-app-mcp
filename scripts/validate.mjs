// Validates manifests, skills and text rules without dependencies.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const errors = [];
const fail = (msg) => errors.push(msg);
const readJson = (p) => {
  try { return JSON.parse(readFileSync(p, "utf8")); } catch (e) { fail(`${p}: invalid JSON (${e.message})`); return null; }
};

const stableTools = new Set([
  "list_libraries", "get_account_status", "search_content", "list_items", "get_item",
  "list_collections", "get_collection", "create_collection", "add_items_to_collection",
  "publish_asset", "get_brand", "check_asset_against_brand", "list_layout_templates",
  "check_layout", "render_layout", "list_newsletter_blocks", "render_newsletter", "submit_for_review",
]);

function checkTools(file, text) {
  for (const [, name] of text.matchAll(/`([a-z][a-z0-9]*(?:_[a-z0-9]+)+)`/g)) {
    if (!stableTools.has(name)) fail(`${file}: unknown tool '${name}'`);
  }
}

const market = readJson(".claude-plugin/marketplace.json");
if (market) {
  for (const k of ["name", "owner", "plugins"]) if (!market[k]) fail(`marketplace.json: missing ${k}`);
  for (const p of market.plugins ?? []) {
    if (!p.name || !p.source) fail("marketplace.json: plugin entry needs name and source");
    if (String(p.source).includes("..")) fail(`marketplace.json: source must not contain '..'`);
    const manifest = readJson(join(p.source, ".claude-plugin/plugin.json"));
    if (manifest && manifest.name !== p.name) fail(`plugin name mismatch: ${p.name} vs ${manifest.name}`);
    const ap = readJson(join(p.source, "plugin.json"));
    if (ap && ap.name !== p.name) fail(`Agent Plugins name mismatch: ${p.name} vs ${ap.name}`);
    readJson(join(p.source, "mcp.json"));
    readJson(join(p.source, ".mcp.json"));
    const skillsDir = join(p.source, "skills");
    for (const s of readdirSync(skillsDir)) {
      const f = join(skillsDir, s, "SKILL.md");
      if (!existsSync(f)) { fail(`${s}: SKILL.md missing`); continue; }
      const text = readFileSync(f, "utf8");
      checkTools(f, text);
      const refs = join(skillsDir, s, "references");
      if (existsSync(refs)) {
        for (const entry of readdirSync(refs)) {
          if (extname(entry) !== ".md") continue;
          const ref = join(refs, entry);
          checkTools(ref, readFileSync(ref, "utf8"));
        }
      }
      const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
      if (!fm) { fail(`${f}: frontmatter missing`); continue; }
      const name = fm[1].match(/^name:\s*(.+)$/m)?.[1]?.trim();
      const desc = fm[1].match(/^description:\s*(.+)$/m)?.[1]?.trim();
      if (name !== s) fail(`${f}: name '${name}' must equal folder '${s}'`);
      if (!desc || desc.length >= 1024) fail(`${f}: description required and must be under 1024 characters`);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)) fail(`${f}: skill name must be kebab-case`);
    }
  }
}

const server = readJson("server.json");
if (server && (server.description ?? "").length > 100) fail("server.json: description longer than 100 characters");

const walk = (dir) => readdirSync(dir).flatMap((n) => {
  if ([".git", "node_modules"].includes(n)) return [];
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const secretPatterns = [/sk-[A-Za-z0-9]{20,}/, /ghp_[A-Za-z0-9]{30,}/, /postgres(ql)?:\/\/[^\s"]+@/, /AKIA[0-9A-Z]{16}/];
for (const f of walk(".")) {
  if (![".md", ".json", ".txt", ".yml", ".yaml", ".mjs", ".toml"].includes(extname(f))) continue;
  const text = readFileSync(f, "utf8");
  if (/[\u2013\u2014]/.test(text)) fail(`${f}: contains an em dash or en dash`);
  for (const re of secretPatterns) if (re.test(text)) fail(`${f}: looks like a secret (${re})`);
}

if (errors.length) { console.error(errors.map((e) => `x ${e}`).join("\n")); process.exit(1); }
console.log("validation passed");
