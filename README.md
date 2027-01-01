# Cross-Border Master Data Preflight (Free Check)

Offline LEI, USCC, EORI, IBAN, BIC, EIN, ABN, GSTIN & CNPJ check-digit validator via MCP stdio.

[![Cross-Border Master Data Preflight (Free Check) MCP server on mcprush](https://mcprush.com/badge/aiera/cross-border-rulebook-free-check-mcp/card.svg?ref=badge)](https://mcprush.com/to/aiera/cross-border-rulebook-free-check-mcp?ref=badge)
[![Cross-Border Master Data Preflight (Free Check) MCP server on Glama](https://glama.ai/mcp/servers/Airea2026/cross-border-rulebook-free/badges/score.svg)](https://glama.ai/mcp/servers/Airea2026/cross-border-rulebook-free)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-airea2026-cross-border-rulebook-free-b9fdb18e/badge.svg)](https://www.tensorblock.co/mcp/servers/github-airea2026-cross-border-rulebook-free-b9fdb18e)

## Why this exists

Structured e-invoicing, customs and KYB onboarding reject records on a single mistyped or outdated identifier. This package catches structure and check-digit errors **before** submission, entirely offline. It is a technical preflight check, not legal, tax or registration advice.

Free modules: date, identifier, uscc, lei, eori-number, bic-swift, iban, ein, abn, gstin, cnpj, corporate-number, swiss-uid. Single-record diagnostic checks only; no dataset upload, no telemetry, no account.

## What the free check returns

Each free check returns a diagnostic verdict only: `OK`, or `REVIEW` with the failure class (`LENGTH`, `STRUCTURE`, `PREFIX`, `CHECK_DIGIT`, `UNSUPPORTED`). It does not print the corrected value: the correct check character, the canonical form, the remaining modules, batch mode, the JSON dataset and the complete MCP server are part of the full rulebook.

## MCP client configuration

```json
{
  "mcpServers": {
    "cross-border-rulebook-free": {
      "command": "npx",
      "args": [
        "-y",
        "@aires2026/cross-border-rulebook-free",
        "mcp"
      ]
    }
  }
}
```

## CLI

```bash
npx -y @aires2026/cross-border-rulebook-free rules
npx -y @aires2026/cross-border-rulebook-free check identifier "<your 18-character identifier>"
# Direct from the MIT source (no npm login or 2FA required):
npx -y github:Airea2026/cross-border-rulebook-free rules
npx -y github:Airea2026/cross-border-rulebook-free check identifier "<your 18-character identifier>"
```

## Reference

[Offline check reference](REFERENCE.md) lists the 13 free modules and their diagnostic output (verified 2026-12-26). Rule text, corrected values and official source links are in the full rulebook.

Field reference (why identifiers get rejected, failure classes, public standards): https://airea2026.github.io/cross-border-reference/

Directory listings: [mcprush MCP listing](https://mcprush.com/to/aiera/cross-border-rulebook-free-check-mcp); [Glama MCP listing](https://glama.ai/mcp/servers/Airea2026/cross-border-rulebook-free); [TensorBlock MCP listing](https://www.tensorblock.co/mcp/servers/github-airea2026-cross-border-rulebook-free-b9fdb18e); [Sagargupta Awesome MCP Servers MCP listing](https://sagargupta.online/awesome-mcp-servers/); [Buttercannfly Awesome MCP Servers MCP listing](https://buttercannfly.github.io/awesome/mcp-servers/#cross-border-master-data-preflight-free-check)

## License

MIT. The free quick-check page, single-record CLI checks for the designated free modules, and the limited MCP stdio server (list_modules and check_value on free modules only) may be used, modified and redistributed by anyone, including commercial evaluation, under MIT.

Free browser quick check: https://aiera.pocketsflow.com/cross-border-format-quick-check?utm_source=npm&utm_medium=referral&utm_campaign=cross-border-rulebook-2026-12

Live interactive browser checker (offline, no account): https://cdn.pocketsflow.com/1798725595521_c9eaea9c_a97a307745f81a83.html

Full rulebook (24 modules, batch/CSV, full MCP server): https://aiera.pocketsflow.com/cross-border-data-format-kit?utm_source=npm&utm_medium=referral&utm_campaign=cross-border-rulebook-2026-12