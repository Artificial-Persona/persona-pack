import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync,
} from "node:fs";

const cli = fileURLToPath(new URL("./cli.mjs", import.meta.url));

function project(t) {
  const cwd = mkdtempSync(join(tmpdir(), "persona pack "));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const run = (code, ...args) => {
    const { status, stdout, stderr } = spawnSync(process.execPath, [cli, ...args], { cwd, encoding: "utf8" });
    assert.equal(status, code, stdout + stderr);
    return stdout + stderr;
  };
  return { cwd, run };
}

test("preview and help are read only, reject unrecognised input", t => {
  const { cwd, run } = project(t);
  assert.match(run(0), /stripe-billing/);
  assert.match(run(0, "resend"), /Preview only/);
  assert.match(run(0, "resend", "--show"), /Resend Deliverability Audit/);
  run(1, "resend", "--check");
  run(2, "../cloudflare", "--apply");
  run(2, "cloudflare", "--apply", "--force");
  run(2, "cloudflare", "--force");
  assert.deepEqual(readdirSync(cwd), []);
});

test("install and recheck all packs without touching MCP config", t => {
  const { cwd, run } = project(t);
  const config = join(cwd, ".mcp.json");
  writeFileSync(config, "leave this alone");
  for (const slug of ["cloudflare", "resend", "stripe-billing", "marketing-growth"]) {
    run(0, slug, "--apply");
    run(0, slug, "--check");
    assert.match(run(0, slug, "--apply"), /Both clients match/);
  }
  assert.equal(readFileSync(config, "utf8"), "leave this alone");
  const names = readdirSync(join(cwd, ".agents/skills"));
  assert.equal(names.length, 10);
  for (const name of names) {
    const read = client => readFileSync(join(cwd, client, "skills", name, "SKILL.md"), "utf8");
    assert.equal(read(".agents"), read(".claude"));
    assert.ok(read(".agents").startsWith(`---\nname: ${name}\n`));
  }
});

test("a late conflict blocks all writes and never prints local contents", t => {
  const { cwd, run } = project(t);
  const dir = join(cwd, ".claude/skills/cloudflare-incident-debug");
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "SKILL.md");
  writeFileSync(path, "private edits");
  assert.doesNotMatch(run(1, "cloudflare", "--apply"), /private edits/);
  run(1, "cloudflare", "--check");
  assert.equal(readFileSync(path, "utf8"), "private edits");
  assert.ok(!existsSync(join(cwd, ".agents")));
});

test("CRLF is equivalent and a missing copy can be restored", t => {
  const { cwd, run } = project(t);
  run(0, "stripe-billing", "--apply");
  const path = join(cwd, ".agents/skills/stripe-safe-invoicing/SKILL.md");
  writeFileSync(path, readFileSync(path, "utf8").replaceAll("\n", "\r\n"));
  run(0, "stripe-billing", "--check");
  rmSync(path);
  run(1, "stripe-billing", "--check");
  assert.match(run(0, "stripe-billing", "--apply"), /Added 1 files/);
  run(0, "stripe-billing", "--check");
});

test("reject nested symlinks or Windows junctions before any writes", t => {
  const { cwd, run } = project(t);
  const outside = project(t).cwd;
  mkdirSync(join(cwd, ".claude"));
  symlinkSync(outside, join(cwd, ".claude/skills"), "junction");
  assert.match(run(2, "resend", "--apply"), /Refusing link/);
  assert.deepEqual(readdirSync(outside), []);
  assert.ok(!existsSync(join(cwd, ".agents")));
});
