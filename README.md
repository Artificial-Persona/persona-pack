<p align="center">
  <a href="https://artificialpersona.org"><img src="https://raw.githubusercontent.com/Artificial-Persona/persona-pack/HEAD/assets/banner.png" alt="Persona Pack: Shared project skills for Claude Code and Codex. Zero drift." width="100%"></a>
</p>

<p align="center">
  <a href="https://artificialpersona.org/docs#plugins">Docs</a> ·
  <a href="examples/cloudflare.md">Examples</a> ·
  <a href="https://github.com/Artificial-Persona/artificial-persona-plugins">Plugins</a> ·
  <a href="https://artificialpersona.org">Artificial Persona</a> ·
  <a href="LICENSE">MIT License</a>
</p>

# Persona Pack

Give Claude Code and Codex the same incident checklist. See which copy changed before it changes the next investigation.

This standalone CLI bundles ten Markdown skills from the [Artificial Persona catalog](https://artificialpersona.org/api/plugins). It needs Node.js 20+ and a project directory. No account, dependencies or API keys. The CLI makes no network requests and collects no telemetry.

## Try it in an empty directory

Preview with one command. npm downloads the package. The preview leaves your project unchanged.

```sh
npx -y @artificial-persona/pack@0.1.0 cloudflare
```

Append `--show` to read the instructions, `--apply` to install or `--check` to verify. To run directly from a checkout or unpacked package, use these equivalent commands.

```sh
node cli.mjs cloudflare
node cli.mjs cloudflare --show
node cli.mjs cloudflare --apply
node cli.mjs cloudflare --check
```

The preview lists six paths. The review prints the three bundled skills. Applying adds one copy per skill under [Codex](https://developers.openai.com/codex/skills/) (`.agents/skills`) and one under [Claude Code](https://code.claude.com/docs/en/skills) (`.claude/skills`). The last command should print `Both clients match this pack.`

Try editing the last line of one copy in your scratch directory. Recheck. The CLI identifies the path that drifted, leaves your edit intact and exits with status 1. In a real project, review the files before committing them. You can run the same check in CI.

## Pick a task

| Pack | Try it with synthetic data | Skills |
| --- | --- | ---: |
| `cloudflare` | [Triage a spike in Worker errors](examples/cloudflare.md) | 3 |
| `resend` | [Explain a failed sender check](examples/resend.md) | 2 |
| `stripe-billing` | [Review a refund request with missing details](examples/stripe-billing.md) | 2 |
| `marketing-growth` | [Catch a broken campaign handoff](examples/marketing-growth.md) | 3 |

Each recipe has a prompt and a way to check the answer. Share the recipe with your team or add its link to your runbook. The CLI works offline. Running a prompt in an AI client uses that client's own account and permissions.

## File behavior

- No flags previews the current directory. `--show` prints the shipped Markdown. Neither mode writes. `--apply` creates missing files only. `--check` compares both clients to this release, ignoring CRLF versus LF.
- Status 0 means success, 1 means a conflict or incomplete check, 2 means invalid input or a filesystem error. Existing differences block the whole install. A disk error or concurrent change may interrupt an install partway through. Review the paths and rerun after fixing it.
- Run in a trusted, idle checkout. The CLI refuses symbolic links and junctions in the target paths. It never replaces existing files. To undo, remove only the files that your preview marked missing and that you added. Keep any local edits.
- The CLI reads its bundled pack data and checks only the target skill paths in your project. No home-directory scanning, background sync, editor settings, MCP configuration or credentials. A skill is guidance. It cannot grant permissions or enforce a safety policy.
- To test the CLI, run `node --test test.mjs`. The executable is also available as `persona-pack` after installing the package with npm.

## When you need the decision from the other session

The local files carry the procedure. The [Artificial Persona Agent plugin](https://github.com/Artificial-Persona/artificial-persona-plugins) can also carry a saved decision and connected tools. That step is optional. Sign in to Artificial Persona in each client, choose the same persona and authorize any upstream services you want. Installing local skills does not upload them or connect anything. See [setup](https://artificialpersona.org/docs#plugins) and [privacy](https://artificialpersona.org/privacy).

[MIT license](LICENSE) for this standalone package.
