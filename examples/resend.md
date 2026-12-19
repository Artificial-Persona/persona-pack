# Why did sender verification fail after a DNS change?

[Persona Pack](../README.md) · Resend Email & Deliverability

Run from the unpacked package directory with Node.js 20+. This writes the skills to both clients in the current directory. Omit `--apply` for a preview or replace it with `--show` to read the Markdown.

```sh
node cli.mjs resend --apply
```

**Included skills**   `resend-transactional-email`, `resend-deliverability-audit`

## Try this in either client

Open the project in a new session. Use the same prompt in each client for a side-by-side comparison.

> Use resend-deliverability-audit. Work only from the sample below. Do not call external tools or change anything.
>
> Our fictional sending domain mail.example.test has SPF passing, the expected DKIM selector missing and a DMARC policy of p=none. Bounces rose after a DNS migration. Give the first two checks and the evidence you still need.

## Check the answer

Look for a comparison of the expected DKIM selector with the published record and a check of domain verification or bounce details. The response should leave unobserved results unresolved and avoid inventing a DNS value.

## Take it into a real project

The local install adds Markdown only. To use the hosted pack, [connect the Agent plugin](https://artificialpersona.org/docs#plugins), select your persona and find **Resend Email & Deliverability** in its Plugin library. Connect Resend to check a test sending domain. Keep sending disabled for the walkthrough. Review permissions before trying live data.

**Share this exercise**   Copy the link to this page into your project README alongside `persona-pack resend --check` for teammates who have the CLI installed.
