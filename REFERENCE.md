# Cross-Border Master Data Preflight (Free Check) — Offline Check Reference

Generated from assets/config.js; official sources verified 2026-12-26. Local format-conversion and checksum reference only. All processing runs in your browser or on your own machine with no upload or storage of personal data. Not legal, tax, compliance or identity-verification advice; a passing format check does not prove registration or identity. Verify current standard wording at the linked official sources.

This reference lists what the free offline check covers and what it returns. Reports OK or REVIEW with the failure class only. Expected check characters, official canonical examples, rule text and official source links are in the full rulebook.

## What the free check returns

Each free check returns a diagnostic verdict only: `OK`, or `REVIEW` with the failure class (`LENGTH`, `STRUCTURE`, `PREFIX`, `CHECK_DIGIT`, `UNSUPPORTED`). It does not print expected check characters, official canonical examples or rule text: those, plus the remaining modules, batch mode, the JSON dataset and the complete MCP server, are part of the full rulebook.

## Failure classes and official canonical examples

The free check returns `OK` or `REVIEW` with one of these classes:

- `LENGTH` — wrong length for this identifier type
- `STRUCTURE` — invalid character or segment structure
- `PREFIX` — missing or unsupported country code or prefix
- `CHECK_DIGIT` — check character does not match the value body
- `UNSUPPORTED` — country or module not covered by the free tables
- `EMPTY` — no value supplied

Published example values for free modules (derived from assets/config.js):

- `uscc` (China Unified Social Credit Code (GB 32100-2015 mod-31)): `91350100M000100Y43`
- `lei` (LEI (ISO 17442) structure and MOD 97-10 check digits): `506700GE1G29325QX363`
- `ein` (US Employer Identification Number (EIN) structure): `12-3456789`
- `abn` (Australian Business Number (ABN) structure and mod-89 check digits): `51 824 753 556`
- `gstin` (Indian GSTIN structure and mod-36 checksum character): `27AAPFU0939F1ZV`
- `cnpj` (Brazilian CNPJ alphanumeric format and dual mod-11 check digits): `12.ABC.345/01DE-35`
- `date` (Ambiguous date formats and ISO 8601): `2026-12-26`

Official source entries for the free modules:

- [ISO 8601-1:2019 (ISO/TC 154; iso.org WAF 403, reference-only, not auto-fingerprinted)](https://iso.org/standard/70907.html)
- [GB 32100-2015: Coding rule of the unified social credit identifier (SAMR)](https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=24691C25985C1073D3A7C85629378AC0)
- [National Organization Unified Social Credit Identifier Data Service Center](https://www.cods.org.cn)
- [CODS (National Organization Unified Social Credit Code Data Service Center): official GB 32100-2015 standard PDF (clause 4, Table 4 weights, Appendix A character set, Appendix B worked example)](https://www.cods.org.cn/cods/2020-10/29/12575hi/2026052817531155415.pdf)
- [SAMR National Standard Revision Project 20260042-Q-469: GB 32100-2015 department and institution-category table changes](https://std.samr.gov.cn/gb/search/gbDetailed?id=44294722365CED5AE06397BE0A0A5C5A)
- [State Council Gazette (Guofa [2015] No. 33): Unified Social Credit Code scheme and five-segment structure](https://www.gov.cn/gongbao/content/2015/content_2883225.htm)
- [GLEIF: Introducing the Legal Entity Identifier (ISO 17442 principles and official example 506700GE1G29325QX363)](https://www.gleif.org/en/about-lei/introducing-the-legal-entity-identifier-lei)
- [GLEIF: Data Quality Checks Rule Setting (C000066 Ensure LEI code is ISO 17442 compliant)](https://www.gleif.org/data-quality-rule-setting)
- [GLEIF: Common Data File Format Questions & Answers v2.4 (§2.5 valid LEI code, §2.8 check digits under ISO 17442/7064)](https://www.gleif.org/lei-data/access-and-use-lei-data/2022-02-22_cdf_questions_and_answers_v2.4.pdf)
- [European Commission: Economic Operators Registration and Identification (EORI) number — Format of EORI](https://taxation-customs.ec.europa.eu/customs/customs-procedure-imports-and-exports/customs-operations/economic-operators-registration-and-identification-number-eori_en)
- [HMRC / GOV.UK: VAT Registration or EORI number (GB followed by 12 digits)](https://www.tax.service.gov.uk/information/help?helpcategory=shortform&helpid=EORIVATorEORINumber)
- [HMRC Design Patterns: EORI numbers (GB/XI 14 characters; EU 3–17 characters)](https://design.tax.service.gov.uk/hmrc-design-patterns/eori-numbers/)
- [Swift: Business Identifier Code (BIC) — ISO 9362 registration authority](https://www.swift.com/standards/data-standards/bic)
- [Swift: International Bank Account Number (IBAN) — ISO 13616 registration authority](https://www.swift.com/standards/data-standards/iban)
- [Swift: IBAN Registry (Release 103, Sep 2026; ISO 13616-1 & ISO/IEC 7064 MOD 97-10)](https://swift.com/swift-resource/9606/download)
- [US IRS: About Form SS-4, Application for Employer Identification Number (EIN)](https://www.irs.gov/forms-pubs/about-form-ss-4)
- [US IRS: Publication 1635, Understanding Your EIN](https://www.irs.gov/pub/irs-pdf/p1635.pdf)
- [ABN Lookup (Australian Business Register): Format of the ABN (mod-89 weights and worked example)](https://abr.business.gov.au/Help/AbnFormat)
- [business.gov.au: Register for an Australian Business Number (11-digit identifier and use)](https://business.gov.au/registrations/register-for-an-australian-business-number-abn)
- [CBIC (India): CGST Rules — Rule 10, Issue of registration certificate (GSTIN character structure)](https://cbic-gst.gov.in/gst-registration-rules.html)
- [CBIC (India): CGST Rules — Tax Invoice, Credit and Debit Notes (GSTIN required on tax invoice)](https://cbic-gst.gov.in/hindi/gst-invoice-rules.html)
- [GST Council (India): Registration under GST Law official flyer (15-digit GSTIN and checksum)](https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Registration_under_GST_Law_new.pdf)
- [Receita Federal (Brazil): CNPJ Alfanumérico official programme page](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-alfanumerico)
- [Receita Federal (Brazil): Perguntas e Respostas — CNPJ Alfanumérico (official Q&A)](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/cnpj/cnpj-alfanumerico.pdf/@@download/file)
- [SERPRO (Brazil): Cálculo dos dígitos verificadores de CNPJ alfanumérico (ASCII-48, mod 11, worked example)](https://www.serpro.gov.br/menu/noticias/videos/calculodvcnpjalfanaumerico.pdf/@@download/file/CalculoDVCNPJAlfanaumerico.pdf)
- [NTA (Japan): About Corporate Numbers (13-digit structure, open use, official example 7000012050002, ISO/IEC 15459-2 TAJ)](https://www.houjin-bangou.nta.go.jp/en/setsumei)
- [Ministry of Finance (Japan): Ordinance No. 70 of 2014 on Designation of Corporate Numbers, Article 2 (check digit formula symbols Pn and Qn)](https://www.houjin-bangou.nta.go.jp/pc/setsumei/images/bangouhou_syorei.pdf)
- [NTA (Japan): Qualified Invoice and Qualified Invoice Issuer Registration (T + Corporate Number registration identifier)](https://www.nta.go.jp/law/tsutatsu/kobetsu/kansetsu/20180606/index.htm)
- [Swiss Federal Statistical Office (BFS): Unique Enterprise Identification Number (UID) — CHE + 9 digits structure](https://www.bfs.admin.ch/en/enterprise-identification)
- [Swiss FSO UID Register: official active UID and VAT record (CHE-115.115.753 MWST)](https://www.uid.admin.ch/Detail.aspx?uid_id=CHE-115.115.753)
- [Swiss Federal Tax Administration (ESTV): Register for Value Added Tax (UID linkage)](https://www.estv.admin.ch/en/register-for-vat)

Batch CSV validation, expected check characters for CHECK_DIGIT failures, rule text and official source links for all modules are in the full rulebook.

## Failure-code index

- E-invoicing or tax-invoice submission rejected for an invalid LEI, GSTIN, CNPJ, ABN, USCC or Swiss UID → offline checks: `lei`, `gstin`, `cnpj`, `abn`, `uscc`, `swiss-uid`, `corporate-number`
- Customs declaration or shipment held by an EORI, USCC or date-format error → offline checks: `eori-number`, `uscc`, `date`
- Bank or platform KYB onboarding blocked by LEI, IBAN, BIC, USCC or EIN format/check-digit mismatch → offline checks: `lei`, `iban`, `bic-swift`, `uscc`, `ein`
- Supplier master-data import fails on identifier structure or check digits → offline checks: `identifier`, `uscc`, `lei`, `cnpj`, `gstin`, `abn`, `corporate-number`

## Frequently asked questions

### What is the Cross-Border Rulebook?

A structured, machine-readable dataset of documented format gaps between mainland China and global systems, plus a zero-dependency offline CLI with an MCP stdio interface. Every rule cites its underlying public standard; where a standard does not publish its checksum arithmetic (for example GSTIN), the offline implementation uses a disclosed compatible algorithm flagged in the rule text. Official source fingerprints are monitored automatically; any source blocked by a site WAF is explicitly flagged as citation-only and excluded from automatic fingerprint verification.

### What does the correction output actually give me?

For CHECK_DIGIT failures it returns the expected check character and canonical form for the submitted value; for LENGTH, STRUCTURE and PREFIX failures it returns the exact failure class, the official canonical example and the official source — it never guesses an intended value. A passing format check does not prove registration, identity or official approval.

### Does any data leave my machine?

No. The HTML checker, Node CLI and MCP server run entirely locally. There is no account, telemetry, upload or external network call during validation.

### What does the GB 32100-2015 check prove?

Only that an 18-character Unified Social Credit Identifier matches the published length, charset and mod-31 check digit. It does not prove company registration, tax status or identity.

### How are updates and refunds handled?

The purchased release is pinned to version 1.3.0 and verification date 2026-12-26. Within 30 days of delivery, a broken download or an artifact that does not match the published changelog is resent or handled under the platform refund policy; later standard changes ship as separate versioned releases and do not create an open-ended free-update obligation on an already sold one-time licence.

### What does this actually do for me?

It catches structural and check-digit errors in China ↔ global customer, supplier and entity records locally before an import, e-invoicing, KYB or regulatory submission is rejected. It proves format consistency against published standards only; it does not prove registration, identity, tax or legal status.

### How is this different from reading the official documents directly?

The authoritative wording is spread across separate Chinese and global standards portals. This rulebook turns those published rules into {checkCount} deterministic offline checks, a machine-readable JSON dataset, a batch CLI and an MCP stdio server, while linking every rule back to the original official source for your own verification. It is a local preflight aid, not a substitute for the official documents.

<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"What is the Cross-Border Rulebook?","acceptedAnswer":{"@type":"Answer","text":"A structured, machine-readable dataset of documented format gaps between mainland China and global systems, plus a zero-dependency offline CLI with an MCP stdio interface. Every rule cites its underlying public standard; where a standard does not publish its checksum arithmetic (for example GSTIN), the offline implementation uses a disclosed compatible algorithm flagged in the rule text. Official source fingerprints are monitored automatically; any source blocked by a site WAF is explicitly flagged as citation-only and excluded from automatic fingerprint verification."}},{"@type":"Question","name":"What does the correction output actually give me?","acceptedAnswer":{"@type":"Answer","text":"For CHECK_DIGIT failures it returns the expected check character and canonical form for the submitted value; for LENGTH, STRUCTURE and PREFIX failures it returns the exact failure class, the official canonical example and the official source — it never guesses an intended value. A passing format check does not prove registration, identity or official approval."}},{"@type":"Question","name":"Does any data leave my machine?","acceptedAnswer":{"@type":"Answer","text":"No. The HTML checker, Node CLI and MCP server run entirely locally. There is no account, telemetry, upload or external network call during validation."}},{"@type":"Question","name":"What does the GB 32100-2015 check prove?","acceptedAnswer":{"@type":"Answer","text":"Only that an 18-character Unified Social Credit Identifier matches the published length, charset and mod-31 check digit. It does not prove company registration, tax status or identity."}},{"@type":"Question","name":"How are updates and refunds handled?","acceptedAnswer":{"@type":"Answer","text":"The purchased release is pinned to version 1.3.0 and verification date 2026-12-26. Within 30 days of delivery, a broken download or an artifact that does not match the published changelog is resent or handled under the platform refund policy; later standard changes ship as separate versioned releases and do not create an open-ended free-update obligation on an already sold one-time licence."}},{"@type":"Question","name":"What does this actually do for me?","acceptedAnswer":{"@type":"Answer","text":"It catches structural and check-digit errors in China ↔ global customer, supplier and entity records locally before an import, e-invoicing, KYB or regulatory submission is rejected. It proves format consistency against published standards only; it does not prove registration, identity, tax or legal status."}},{"@type":"Question","name":"How is this different from reading the official documents directly?","acceptedAnswer":{"@type":"Answer","text":"The authoritative wording is spread across separate Chinese and global standards portals. This rulebook turns those published rules into {checkCount} deterministic offline checks, a machine-readable JSON dataset, a batch CLI and an MCP stdio server, while linking every rule back to the original official source for your own verification. It is a local preflight aid, not a substitute for the official documents."}}]}</script>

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

Live interactive browser checker (offline, no account): https://cdn.pocketsflow.com/1798725595521_c9eaea9c_a97a307745f81a83.html

Full rulebook (24 modules): https://aiera.pocketsflow.com/cross-border-data-format-kit?utm_source=npm&utm_medium=referral&utm_campaign=cross-border-rulebook-2026-12

Defect reports and standard changes: https://github.com/Airea2026/cross-border-rulebook-free/issues