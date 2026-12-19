# Catch a campaign tracking error before launch

[Persona Pack](../README.md) · SEO & Content Growth Pack

Run from the unpacked package directory with Node.js 20+. This writes the skills to both clients in the current directory. Omit `--apply` for a preview or replace it with `--show` to read the Markdown.

```sh
node cli.mjs marketing-growth --apply
```

**Included skills**   `seo-keyword-brief`, `competitor-site-audit`, `campaign-launch-checklist`

## Try this in either client

Open the project in a new session. Use the same prompt in each client for a side-by-side comparison.

> Use campaign-launch-checklist. Work only from the sample below. Do not call external tools or change anything.
>
> Our ad offers a free audit. Its landing page says “Book a paid consultation.” The URL has utm_source=newsletter and utm_campaign=march. The only recorded event is page_view. Give me three launch blockers and a test for each.

## Check the answer

Look for the offer mismatch, incomplete campaign attribution and missing proof of a conversion event. The answer should propose tests without claiming to have opened the page.

## Take it into a real project

The local install adds Markdown only. To use the hosted pack, [connect the Agent plugin](https://artificialpersona.org/docs#plugins), select your persona and find **SEO & Content Growth Pack** in its Plugin library. Connect Ahrefs, Semrush or Firecrawl for research when you need live evidence. Review permissions before trying live data.

**Share this exercise**   Copy the link to this page into your project README alongside `persona-pack marketing-growth --check` for teammates who have the CLI installed.
