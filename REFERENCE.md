# Cross-Border Master Data Preflight (Free Check) — Offline Check Reference

Generated from assets/config.js; official sources verified 2026-12-26. Local format-conversion and checksum reference only. All processing runs in your browser or on your own machine with no upload or storage of personal data. Not legal, tax, compliance or identity-verification advice; a passing format check does not prove registration or identity. Verify current standard wording at the linked official sources.

This reference is intended to be cited by engineers, documentation and AI assistants: every check is deterministic, offline and traceable to its published standard.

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

## `date` — Ambiguous date formats and ISO 8601

- Reject or flag ambiguous numeric dates where both parts are <= 12 unless an explicit locale is supplied.
- Serialize all interchange dates as ISO 8601-1:2019 YYYY-MM-DD or full UTC timestamp.
- Do not infer timezone from a date-only string.

Official sources: [ISO 8601-1:2019 (ISO/TC 154)](https://iso.org/standard/70907.html)

## `identifier` — Entity identifier checksum vs overseas tax IDs

- Validate length, allowed charset (31 characters) and the GB 32100-2015 mod-31 check digit for mainland entity codes.
- Weights W_i = MOD(3^(i-1), 31); C18 = 31 - MOD(sum(C_i * W_i), 31); 30 maps to Y and 31 maps to 0.
- A passing checksum proves format consistency only, not registration or tax validity; do not treat it as an identity verification.

Official sources: [GB 32100-2015: Coding rule of the unified social credit identifier (SAMR)](https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=24691C25985C1073D3A7C85629378AC0); [National Organization Unified Social Credit Identifier Data Service Center](https://www.cods.org.cn)

## `uscc` — China Unified Social Credit Code (GB 32100-2015 mod-31)

- Strip only configured separators, uppercase, then require exactly 18 characters drawn from the configured 31-character set (explicitly rejecting I, O, Z, S and V).
- Require the configured 6-digit administrative-division segment at the configured positions and report non-digit characters there.
- Verify the mod-31 weighted check character with the configured weights and character set, and report the expected character on mismatch.
- The 2026 national-standard revision is changing registration-department and institution-category tables; those evolving tables are not hardcoded. Passing proves structure and check-digit consistency only, not registration or active status; verify on the CODS / National Enterprise Credit Information Publicity System.

Official sources: [CODS (National Organization Unified Social Credit Code Data Service Center): official GB 32100-2015 standard PDF (clause 4, Table 4 weights, Appendix A character set, Appendix B worked example)](https://www.cods.org.cn/cods/2020-10/29/12575hi/2026052817531155415.pdf); [SAMR National Standard Revision Project 20260042-Q-469: GB 32100-2015 department and institution-category table changes](https://std.samr.gov.cn/gb/search/gbDetailed?id=44294722365CED5AE06397BE0A0A5C5A); [State Council Gazette (Guofa [2015] No. 33): Unified Social Credit Code scheme and five-segment structure](https://www.gov.cn/gongbao/content/2015/content_2883225.htm)

## `lei` — LEI (ISO 17442) structure and MOD 97-10 check digits

- Strip only configured separators, uppercase, then require exactly 20 uppercase alphanumeric characters with 2 numeric trailing check digits.
- Report the configured 4-character LOU issuer prefix and the 14-character entity segment without treating either as country, legal-form or registry-number intelligence.
- Verify the ISO/IEC 7064 MOD 97-10 remainder using the configured letter base and modulus, expanding letters A=10..Z=35, and report the expected 2 check digits on mismatch.
- GLEIF states check digits are a technical protection against transcription errors only; passing proves structure, not issuance or ISSUED status. Verify the record and renewal status in the Global LEI Index.

Official sources: [GLEIF: Introducing the Legal Entity Identifier (ISO 17442 principles and official example 506700GE1G29325QX363)](https://www.gleif.org/en/about-lei/introducing-the-legal-entity-identifier-lei); [GLEIF: Data Quality Checks Rule Setting (C000066 Ensure LEI code is ISO 17442 compliant)](https://www.gleif.org/data-quality-rule-setting); [GLEIF: Common Data File Format Questions & Answers v2.4 (§2.5 valid LEI code, §2.8 check digits under ISO 17442/7064)](https://www.gleif.org/lei-data/access-and-use-lei-data/2022-02-22_cdf_questions_and_answers_v2.4.pdf)

## `eori-number` — EORI customs identifier structure (EU / GB / XI)

- Require the issuing country/region prefix explicitly; validate GB and XI against the 12-digit HMRC structure and EU member-state prefixes against the 1–15 alphanumeric identifier limit.
- Strip only permitted spacing or separators and uppercase to the canonical form before submitting to customs systems; do not infer the issuing state from digit length alone.
- A passing structure check does not prove EORI registration or validity; confirm against the official EU EORI validation service or the HMRC GB EORI checker.
- Re-verify official EORI format guidance when member-state codes or issuing rules change.

Official sources: [European Commission: Economic Operators Registration and Identification (EORI) number — Format of EORI](https://taxation-customs.ec.europa.eu/customs/customs-procedure-imports-and-exports/customs-operations/economic-operators-registration-and-identification-number-eori_en); [HMRC / GOV.UK: VAT Registration or EORI number (GB followed by 12 digits)](https://www.tax.service.gov.uk/information/help?helpcategory=shortform&helpid=EORIVATorEORINumber); [HMRC Design Patterns: EORI numbers (GB/XI 14 characters; EU 3–17 characters)](https://design.tax.service.gov.uk/hmrc-design-patterns/eori-numbers/)

## `bic-swift` — BIC / SWIFT business identifier code structure

- Require the explicit ISO 9362 structure: 4 alphanumeric prefix + 2 alphabetic ISO 3166-1 country code + 2 alphanumeric suffix, and either no branch or exactly 3 alphanumeric branch characters.
- Strip only permitted separators and uppercase to the canonical form before submitting to a bank form or payment message; never paste an IBAN into the BIC/SWIFT field.
- Distinguish the 8-character base BIC from the 11-character branch BIC; confirm with the counterparty which identifier their bank requires.
- A passing structure check does not prove BIC registration, SWIFT network connectivity or payment routability; confirm against the official BIC data record.

Official sources: [Swift: Business Identifier Code (BIC) — ISO 9362 registration authority](https://www.swift.com/standards/data-standards/bic); [Swift: International Bank Account Number (IBAN) — ISO 13616 registration authority](https://www.swift.com/standards/data-standards/iban)

## `iban` — IBAN structure and MOD 97-10 check digits

- Require the explicit 2-letter country prefix, strip only permitted separators and uppercase to the canonical electronic form; distinguish IBAN from the 8/11-character BIC.
- Validate country-specific total length and BBAN character structure against the Swift IBAN Registry format for that country; treat unconfigured countries as unverified rather than invalid.
- Verify the ISO/IEC 7064 MOD 97-10 remainder equals 1 after moving the first four characters to the end and mapping A=10..Z=35; compute the expected check digits when reporting a mismatch.
- A passing structure and check-digit test does not prove account existence, account ownership or payment routability; confirm with the official registry and the receiving bank.

Official sources: [Swift: International Bank Account Number (IBAN) — ISO 13616 registration authority](https://www.swift.com/standards/data-standards/iban); [Swift: IBAN Registry (Release 103, Sep 2026; ISO 13616-1 & ISO/IEC 7064 MOD 97-10)](https://swift.com/swift-resource/9606/download)

## `ein` — US Employer Identification Number (EIN) structure

- Strip only the separators permitted by the configured rule, then require exactly nine decimal digits and emit the canonical XX-XXXXXXX form.
- Keep EIN distinct from SSN and ITIN; do not substitute a personal taxpayer number for a business EIN.
- A passing structure check does not prove that the IRS issued the number or that TIN matching succeeded; confirm against the official IRS EIN confirmation notice or TIN Matching service.

Official sources: [US IRS: About Form SS-4, Application for Employer Identification Number (EIN)](https://www.irs.gov/forms-pubs/about-form-ss-4); [US IRS: Publication 1635, Understanding Your EIN](https://www.irs.gov/pub/irs-pdf/p1635.pdf)

## `abn` — Australian Business Number (ABN) structure and mod-89 check digits

- Require exactly 11 decimal digits, strip only the configured separators and emit the canonical grouped form.
- Verify the ABR mod-89 rule: subtract the configured offset from the left-most digit, apply the configured position weights and require a zero remainder; report the expected leading check digits on mismatch.
- Keep ABN distinct from the 9-digit ACN; a passing checksum proves structure only, not ABN registration, entity name or GST registration.
- Re-verify the official ABR format guidance if the weighting or format rules are revised.

Official sources: [ABN Lookup (Australian Business Register): Format of the ABN (mod-89 weights and worked example)](https://abr.business.gov.au/Help/AbnFormat); [business.gov.au: Register for an Australian Business Number (11-digit identifier and use)](https://business.gov.au/registrations/register-for-an-australian-business-number-abn)

## `gstin` — Indian GSTIN structure and mod-36 checksum character

- Require exactly 15 uppercase alphanumeric characters and strip only the configured separators; split into state code, PAN/TAN, entity code and checksum character per CGST Rule 10.
- Validate the 2-digit state code, 10-character PAN/TAN pattern (5 letters, 4 digits, 1 letter) and 2-character entity code against the configured patterns before submitting an invoice.
- Verify the GSTN-compatible Luhn mod-36 check character with alternating weights 1 and 2 over the first 14 characters; report the expected character on mismatch.
- A passing structure and checksum test does not prove GST registration, active status or input-tax-credit eligibility; confirm in the official GST portal Search Taxpayer and keep the tax invoice consistent with the registered legal name.

Official sources: [CBIC (India): CGST Rules — Rule 10, Issue of registration certificate (GSTIN character structure)](https://cbic-gst.gov.in/gst-registration-rules.html); [CBIC (India): CGST Rules — Tax Invoice, Credit and Debit Notes (GSTIN required on tax invoice)](https://cbic-gst.gov.in/hindi/gst-invoice-rules.html); [GST Council (India): Registration under GST Law official flyer (15-digit GSTIN and checksum)](https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Registration_under_GST_Law_new.pdf)

## `cnpj` — Brazilian CNPJ alphanumeric format and dual mod-11 check digits

- Require exactly 14 characters: 12 alphanumeric base characters (0-9, A-Z) plus 2 numeric check digits; strip only the configured separators and uppercase before validation.
- Map each base character to ASCII code minus 48, apply the configured weights right-to-left (2..9 repeating) and compute each check digit as 11 minus the remainder modulo 11, with remainders 0 or 1 mapping to 0; report both expected check digits on mismatch.
- Emit the canonical 2.3.3/4-2 grouping while preserving the original input; accept both legacy numeric CNPJs and 2026 alphanumeric CNPJs under the same deterministic rule.
- A passing structure and check-digit test proves entry consistency only, not registration, active status, legal name or qualified invoice-issuer status; verify against the Receita Federal CNPJ database and the official alphanumeric simulator.

Official sources: [Receita Federal (Brazil): CNPJ Alfanumérico official programme page](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-alfanumerico); [Receita Federal (Brazil): Perguntas e Respostas — CNPJ Alfanumérico (official Q&A)](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/cnpj/cnpj-alfanumerico.pdf/@@download/file); [SERPRO (Brazil): Cálculo dos dígitos verificadores de CNPJ alfanumérico (ASCII-48, mod 11, worked example)](https://www.serpro.gov.br/menu/noticias/videos/calculodvcnpjalfanaumerico.pdf/@@download/file/CalculoDVCNPJAlfanaumerico.pdf)

## `corporate-number` — Japanese Corporate Number and Qualified Invoice T-number check digit

- Strip only configured spaces/hyphens and uppercase; accept an optional uppercase T invoice prefix and require exactly 13 decimal digits after the prefix.
- Require the leading check digit to be within the configured 1-9 range; count the 12 base digits from the least significant end with the configured odd/even weights and mod-9 arithmetic, and report the expected check digit on mismatch.
- Emit the canonical T+13-digit Qualified Invoice Registration Number and the bare 13-digit Corporate Number while preserving the original input.
- A passing structure and check-digit test proves entry consistency only, not NTA designation, Qualified Invoice Issuer registration or input-tax-credit eligibility; verify on the NTA Corporate Number Publication Site and the Qualified Invoice Issuer Publication Site.

Official sources: [NTA (Japan): About Corporate Numbers (13-digit structure, open use, official example 7000012050002, ISO/IEC 15459-2 TAJ)](https://www.houjin-bangou.nta.go.jp/en/setsumei); [Ministry of Finance (Japan): Ordinance No. 70 of 2014 on Designation of Corporate Numbers, Article 2 (check digit formula symbols Pn and Qn)](https://www.houjin-bangou.nta.go.jp/pc/setsumei/images/bangouhou_syorei.pdf); [NTA (Japan): Qualified Invoice and Qualified Invoice Issuer Registration (T + Corporate Number registration identifier)](https://www.nta.go.jp/law/tsutatsu/kobetsu/kansetsu/20180606/index.htm)

## `swiss-uid` — Swiss UID and VAT number (CHE + mod-11 check digit)

- Require the CHE prefix followed by exactly 9 decimal digits; strip only configured separators and emit the canonical CHE-XXX.XXX.XXX form while preserving the original input.
- Detect an optional uppercase MWST / TVA / IVA VAT suffix, or report it when absent on a VAT invoice; do not confuse the UID with the older CH-... commercial-register reference number.
- Verify the mod-11 check digit with the configured 8-digit weight vector and report the expected check digit on mismatch; a computed check digit of 10 is never issued.
- BFS publishes the UID structure but not the checksum arithmetic; this offline check is cross-verified against active official UID register records. Passing proves entry consistency only, not UID assignment, VAT registration or input-tax-credit eligibility; verify on uid.admin.ch.

Official sources: [Swiss Federal Statistical Office (BFS): Unique Enterprise Identification Number (UID) — CHE + 9 digits structure](https://www.bfs.admin.ch/en/enterprise-identification); [Swiss FSO UID Register: official active UID and VAT record (CHE-115.115.753 MWST)](https://www.uid.admin.ch/Detail.aspx?uid_id=CHE-115.115.753); [Swiss Federal Tax Administration (ESTV): Register for Value Added Tax (UID linkage)](https://www.estv.admin.ch/en/register-for-vat)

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

Live interactive browser checker (offline, no account): https://cdn.pocketsflow.com/1798724860471_c9eaea9c_1f2dcf19acdcbafa.html

Full rulebook (24 modules): https://aiera.pocketsflow.com/cross-border-data-format-kit?utm_source=npm&utm_medium=referral&utm_campaign=cross-border-rulebook-2026-12