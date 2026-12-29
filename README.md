# Cross-Border Master Data Preflight (Free Check)

Offline LEI, USCC, EORI, IBAN, BIC, EIN, ABN, GSTIN & CNPJ check-digit validator via MCP stdio.

[![Cross-Border Master Data Preflight (Free Check) MCP server on mcprush](https://mcprush.com/badge/aiera/cross-border-rulebook-free-check-mcp/card.svg)](https://mcprush.com/to/aiera/cross-border-rulebook-free-check-mcp?ref=badge)

## Why this exists

Structured e-invoicing, customs and KYB onboarding reject records on a single mistyped or outdated identifier. This package catches structure and check-digit errors **before** submission, entirely offline. It is a technical preflight check, not legal, tax or registration advice.

Free modules: date, identifier, uscc, lei, eori-number, bic-swift, iban, ein, abn, gstin, cnpj, corporate-number, swiss-uid. Single-record checks only; no dataset upload, no telemetry, no account.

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
```

## License

MIT. The free quick-check page, single-record CLI checks for the designated free modules, and the limited MCP stdio server (list_modules and check_value on free modules only) may be used, modified and redistributed by anyone, including commercial evaluation, under MIT.

Free browser quick check: https://aiera.pocketsflow.com/cross-border-format-quick-check?utm_source=npm&utm_medium=referral&utm_campaign=cross-border-rulebook-2026-12

Full rulebook (24 modules, batch/CSV, full MCP server): https://aiera.pocketsflow.com/cross-border-data-format-kit?utm_source=npm&utm_medium=referral&utm_campaign=cross-border-rulebook-2026-12