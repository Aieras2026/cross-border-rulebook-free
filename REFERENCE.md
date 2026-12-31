# Cross-Border Master Data Preflight (Free Check) — Offline Check Reference

Generated from assets/config.js; official sources verified 2026-12-26. Local format-conversion and checksum reference only. All processing runs in your browser or on your own machine with no upload or storage of personal data. Not legal, tax, compliance or identity-verification advice; a passing format check does not prove registration or identity. Verify current standard wording at the linked official sources.

This reference lists what the free offline check covers and what it returns. Rule text, corrected values and official source links are in the full rulebook.

## What the free check returns

Each free check returns a diagnostic verdict only: `OK`, or `REVIEW` with the failure class (`LENGTH`, `STRUCTURE`, `PREFIX`, `CHECK_DIGIT`, `UNSUPPORTED`). It does not print the corrected value: the correct check character, the canonical form, the remaining modules, batch mode, the JSON dataset and the complete MCP server are part of the full rulebook.

## Failure-code index

- E-invoicing or tax-invoice submission rejected for an invalid LEI, GSTIN, CNPJ, ABN, USCC or Swiss UID → offline checks: `lei`, `gstin`, `cnpj`, `abn`, `uscc`, `swiss-uid`, `corporate-number`
- Customs declaration or shipment held by an EORI, USCC or date-format error → offline checks: `eori-number`, `uscc`, `date`
- Bank or platform KYB onboarding blocked by LEI, IBAN, BIC, USCC or EIN format/check-digit mismatch → offline checks: `lei`, `iban`, `bic-swift`, `uscc`, `ein`
- Supplier master-data import fails on identifier structure or check digits → offline checks: `identifier`, `uscc`, `lei`, `cnpj`, `gstin`, `abn`, `corporate-number`

## Frequently asked questions

### What is the Cross-Border Rulebook?

A structured, machine-readable dataset of documented format gaps between mainland China and global systems, plus a zero-dependency offline CLI with an MCP stdio interface. Every rule cites its underlying public standard.

### Does any data leave my machine?

No. The HTML checker, Node CLI and MCP server run entirely locally. There is no account, telemetry, upload or external network call during validation.

### What does the GB 32100-2015 check prove?

Only that an 18-character Unified Social Credit Identifier matches the published length, charset and mod-31 check digit. It does not prove company registration, tax status or identity.

### How are updates and refunds handled?

Each rule records its official source and verification date. If a cited standard is superseded, a corrected dataset version is delivered to paid licensees within 30 days or the platform refund policy applies.

### What does this actually do for me?

It catches structural and check-digit errors in China ↔ global customer, supplier and entity records locally before an import, e-invoicing, KYB or regulatory submission is rejected. It proves format consistency against published standards only; it does not prove registration, identity, tax or legal status.

### How is this different from reading the official documents directly?

The authoritative wording is spread across separate Chinese and global standards portals. This rulebook turns those published rules into {checkCount} deterministic offline checks, a machine-readable JSON dataset, a batch CLI and an MCP stdio server, while linking every rule back to the original official source for your own verification. It is a local preflight aid, not a substitute for the official documents.

<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"What is the Cross-Border Rulebook?","acceptedAnswer":{"@type":"Answer","text":"A structured, machine-readable dataset of documented format gaps between mainland China and global systems, plus a zero-dependency offline CLI with an MCP stdio interface. Every rule cites its underlying public standard."}},{"@type":"Question","name":"Does any data leave my machine?","acceptedAnswer":{"@type":"Answer","text":"No. The HTML checker, Node CLI and MCP server run entirely locally. There is no account, telemetry, upload or external network call during validation."}},{"@type":"Question","name":"What does the GB 32100-2015 check prove?","acceptedAnswer":{"@type":"Answer","text":"Only that an 18-character Unified Social Credit Identifier matches the published length, charset and mod-31 check digit. It does not prove company registration, tax status or identity."}},{"@type":"Question","name":"How are updates and refunds handled?","acceptedAnswer":{"@type":"Answer","text":"Each rule records its official source and verification date. If a cited standard is superseded, a corrected dataset version is delivered to paid licensees within 30 days or the platform refund policy applies."}},{"@type":"Question","name":"What does this actually do for me?","acceptedAnswer":{"@type":"Answer","text":"It catches structural and check-digit errors in China ↔ global customer, supplier and entity records locally before an import, e-invoicing, KYB or regulatory submission is rejected. It proves format consistency against published standards only; it does not prove registration, identity, tax or legal status."}},{"@type":"Question","name":"How is this different from reading the official documents directly?","acceptedAnswer":{"@type":"Answer","text":"The authoritative wording is spread across separate Chinese and global standards portals. This rulebook turns those published rules into {checkCount} deterministic offline checks, a machine-readable JSON dataset, a batch CLI and an MCP stdio server, while linking every rule back to the original official source for your own verification. It is a local preflight aid, not a substitute for the official documents."}}]}</script>

## Free modules (13)

- `date`: Ambiguous date formats and ISO 8601
- `identifier`: Entity identifier checksum vs overseas tax IDs
- `uscc`: China Unified Social Credit Code (GB 32100-2015 mod-31)
- `lei`: LEI (ISO 17442) structure and MOD 97-10 check digits
- `eori-number`: EORI customs identifier structure (EU / GB / XI)
- `bic-swift`: BIC / SWIFT business identifier code structure
- `iban`: IBAN structure and MOD 97-10 check digits
- `ein`: US Employer Identification Number (EIN) structure
- `abn`: Australian Business Number (ABN) structure and mod-89 check digits
- `gstin`: Indian GSTIN structure and mod-36 checksum character
- `cnpj`: Brazilian CNPJ alphanumeric format and dual mod-11 check digits
- `corporate-number`: Japanese Corporate Number and Qualified Invoice T-number check digit
- `swiss-uid`: Swiss UID and VAT number (CHE + mod-11 check digit)

## Install & verify

```bash
npx -y @aires2026/cross-border-rulebook-free rules
npx -y @aires2026/cross-border-rulebook-free check date "<value>"
# Direct from the MIT source (no npm login or 2FA required):
npx -y github:Airea2026/cross-border-rulebook-free rules
npx -y github:Airea2026/cross-border-rulebook-free check date "<value>"
```

MCP listings: [mcprush MCP listing](https://mcprush.com/to/aiera/cross-border-rulebook-free-check-mcp); [Glama MCP listing](https://glama.ai/mcp/servers/Airea2026/cross-border-rulebook-free); [TensorBlock MCP listing](https://www.tensorblock.co/mcp/servers/github-airea2026-cross-border-rulebook-free-b9fdb18e); [Sagargupta Awesome MCP Servers MCP listing](https://sagargupta.online/awesome-mcp-servers/); [Buttercannfly Awesome MCP Servers MCP listing](https://buttercannfly.github.io/awesome/mcp-servers/#cross-border-master-data-preflight-free-check)

Free browser quick check: https://aiera.pocketsflow.com/cross-border-format-quick-check?utm_source=npm&utm_medium=referral&utm_campaign=cross-border-rulebook-2026-12

Live interactive browser checker (offline, no account): https://cdn.pocketsflow.com/1798725024302_c9eaea9c_3c107daa7b451085.html

Full rulebook (24 modules): https://aiera.pocketsflow.com/cross-border-data-format-kit?utm_source=npm&utm_medium=referral&utm_campaign=cross-border-rulebook-2026-12