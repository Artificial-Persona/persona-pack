# Triage a spike in Worker errors in Claude Code and Codex

[Persona Pack](../README.md) · Cloudflare Developer Suite

Run from the unpacked package directory with Node.js 20+. This writes the skills to both clients in the current directory. Omit `--apply` for a preview or replace it with `--show` to read the Markdown.

```sh
node cli.mjs cloudflare --apply
```

**Included skills**   `cloudflare-workers-best-practices`, `cloudflare-dns-and-ssl`, `cloudflare-incident-debug`

## Try this in either client

Open the project in a new session. Use the same prompt in each client for a side-by-side comparison.

> Use cloudflare-incident-debug. Work only from the sample below. Do not call external tools or change anything.
>
> The demo Worker orbit-api went from 0 to 18 HTTP 502s per minute at 10:04 UTC. A deploy finished at 10:02. Fetch latency to the origin jumped from 70 ms to 4 s at 10:03. What should we check first, and what would justify a rollback?

## Check the answer

Separate correlation from cause. Compare failed requests with the deployment window, check upstream timeouts and state what evidence would change the recommendation. A deployment alone does not establish cause.

## Take it into a real project

The local install adds Markdown only. To use the hosted pack, [connect the Agent plugin](https://artificialpersona.org/docs#plugins), select your persona and find **Cloudflare Developer Suite** in its Plugin library. Connect Cloudflare Observability for a read-only investigation of your own Worker. The full pack also includes Cloudflare API and Developer Docs. Review permissions before trying live data.

**Share this exercise**   Copy the link to this page into your project README alongside `persona-pack cloudflare --check` for teammates who have the CLI installed.
