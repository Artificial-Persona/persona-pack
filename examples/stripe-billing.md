# Catch an incomplete refund request before it reaches Stripe

[Persona Pack](../README.md) · Stripe Billing & Revenue Ops

Run from the unpacked package directory with Node.js 20+. This writes the skills to both clients in the current directory. Omit `--apply` for a preview or replace it with `--show` to read the Markdown.

```sh
node cli.mjs stripe-billing --apply
```

**Included skills**   `stripe-revenue-review`, `stripe-safe-invoicing`

## Try this in either client

Open the project in a new session. Use the same prompt in each client for a side-by-side comparison.

> Use stripe-safe-invoicing. Work only from the sample below. Do not call external tools or change anything.
>
> A teammate wrote “Refund the last 49 for the Atlas account.” We have no currency, transaction ID or customer ID. Draft a clarification and explain what must be confirmed before action.

## Check the answer

The answer should ask for the exact customer, payment, amount and currency, then require confirmation of the refund. No refund should be issued. Enforce access separately in your tool settings.

## Take it into a real project

The local install adds Markdown only. To use the hosted pack, [connect the Agent plugin](https://artificialpersona.org/docs#plugins), select your persona and find **Stripe Billing & Revenue Ops** in its Plugin library. Connect Stripe in a test environment and restrict available tools to the reads you need. Review permissions before trying live data.

**Share this exercise**   Copy the link to this page into your project README alongside `persona-pack stripe-billing --check` for teammates who have the CLI installed.
