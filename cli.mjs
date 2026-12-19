#!/usr/bin/env node
import { lstatSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const packs = JSON.parse(readFileSync(new URL("./packs.json", import.meta.url), "utf8"));
const clients = [".agents", ".claude"];
const usage = `persona-pack <pack> [--show | --apply | --check]
  default  preview project paths without writing
  --show   print the bundled Markdown
  --apply  add missing skills to Codex and Claude Code
  --check  exit 1 if either copy is missing or different

${packs.map(p => p.slug.padEnd(18) + p.displayName).join("\n")}`;

// Check each component before traversing it, including dangling links.
function inspect({ path, content }, create = false) {
  let current = "";
  for (const part of path.split("/")) {
    current = current ? `${current}/${part}` : part;
    const stat = lstatSync(current, { throwIfNoEntry: false });
    if (stat?.isSymbolicLink()) throw new Error(`Refusing link at ${current}`);
    if (current === path) {
      if (!stat) return "missing";
      if (!stat.isFile()) throw new Error(`Expected a file at ${path}`);
      if (stat.size > Buffer.byteLength(content) * 2) return "different";
      return readFileSync(path, "utf8").replaceAll("\r\n", "\n") === content ? "same" : "different";
    }
    if (!stat) {
      if (!create) return "missing";
      mkdirSync(current);
    } else if (!stat.isDirectory()) {
      throw new Error(`Expected a directory at ${current}`);
    }
  }
}

function main(args) {
  const [slug, mode] = args;
  if (!args.length || (args.length === 1 && slug === "--help")) {
    console.log(usage);
    return 0;
  }
  const pack = packs.find(p => p.slug === slug);
  if (!pack || args.length > 2 || ![undefined, "--apply", "--show", "--check"].includes(mode)) {
    throw new Error(usage);
  }
  console.log(`${pack.displayName} · ${pack.skills.length} local skills · no MCP connections`);
  if (mode === "--show") {
    for (const { content } of pack.skills) console.log(content);
    return 0;
  }

  const files = pack.skills.flatMap(({ name, content }) => {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) throw new Error("Invalid skill name");
    return clients.map(dir => ({ path: `${dir}/skills/${name}/SKILL.md`, content }));
  });
  const missing = [];
  let conflict = false;
  for (const file of files) {
    const status = inspect(file);
    console.log(status.padEnd(10) + file.path);
    if (status === "missing") missing.push(file);
    if (status === "different") conflict = true;
  }
  if (conflict) {
    console.error("Existing edits found. Compare with --show. No files written.");
    return 1;
  }
  if (!missing.length) {
    console.log("Both clients match this pack.");
    return 0;
  }
  if (mode === "--check") return 1;
  if (mode !== "--apply") {
    console.log("Preview only. Review with --show or add missing files with --apply.");
    return 0;
  }
  for (const file of missing) {
    if (inspect(file, true) !== "missing") throw new Error(`Path changed at ${file.path}`);
    writeFileSync(file.path, file.content, { flag: "wx" });
  }
  console.log(`Added ${missing.length} files. Run with --check to verify both clients.`);
  return 0;
}

try {
  process.exitCode = main(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
