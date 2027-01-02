# Changelog — Cross-Border Rulebook

Generated from `data/changelog.json` (single source of truth); do not edit by hand.

## 1.3.0 (2027-01-02)

Commercial-readiness pass: honest correction boundaries, single SemVer, reachable defect channel, verified free-module sources, reproducible batch/CI value proof, bounded one-time delivery guarantee, dev.to canonical policy, and A1-A8 release gates cleared.

### Added

- **C1** Single-source release ledger (data/changelog.json) with derived site changelog.html, sitemap/llms.txt/IndexNow entries, and npm/CHANGELOG.md.
  - Evidence: assets/config.js -> crossFormat.changelog; ops/build-changelog.mjs; selfcheck: 单一真相版本记录台账与派生载体同步
- **C2** Reachable public defect-reporting channel via the existing GitHub Issues tracker, disclosed in store description, HTML tools, README, REFERENCE, llms.txt and reference site.
  - Evidence: assets/config.js -> crossFormat.correctionPolicy.defectIssuesUrl; selfcheck: P0 承诺↔能力对账且公开缺陷入口全产物可达
- **C3** Free-tier failure-class definitions, published official canonical examples and free-module official source entries derived from the single source of truth, without paid rule text or paid-only source URLs.
  - Evidence: dist/npm-free/REFERENCE.md; selfcheck: 免费文档不得含逐项规则文本与付费专属官方来源 URL
- **C4** Reproducible offline value benchmark and CI integration example generated from the single source of truth (status/value-benchmark.json, docs/ci-integration-example.md).
  - Evidence: NODE_OPTIONS="" node ops/value-benchmark.mjs; 132 free/paid verdict comparisons, 0 divergences; 1000-row paid CSV batch in 77-82 ms, exit 0

### Fixed

- **A1/P0** Removed the false promise 'returns the correct check character and canonical form for every failing value'; correction output is now graded by failure class.
  - Input: `iban DE8937040044053201300 (21 chars) and eori-number ZZ123456789000`
  - Before: Store and entry page promised a corrected value for every failing value; the engine only returns an official canonical example for LENGTH/PREFIX failures.
  - After: correctionPolicy.paidNote: CHECK_DIGIT returns the expected check character and canonical form for the submitted value; LENGTH/STRUCTURE/PREFIX returns the exact failure class, the official canonical example and the official source; never guesses an intended value.
  - Evidence: selfcheck: P0 承诺↔能力对账且公开缺陷入口全产物可达; products/cross-border-format-quick-check.html; dist/npm-free/REFERENCE.md
- **N3/P0** Removed the unfulfillable 3-hour defect-inspection promise and paired every defect-report mention with the reachable GitHub Issues URL.
  - Evidence: selfcheck: P0 承诺↔能力对账且公开缺陷入口全产物可达; ops/watch-sources.mjs
- **N1/P1** Eliminated the dual version numbers (ruleset/paid CLI 1.1.0 vs free package/CLI/server.json 1.2.10) by deriving npmFree.version from crossFormat.version.
  - Evidence: selfcheck: 单一 SemVer 贯穿规则集、免费包、免费/付费 CLI 与 server.json
- **N2/P2** De-duplicated npm package keywords (generic terms plus free module list were concatenated without Set).
  - Evidence: selfcheck: 免费层元数据与升级路径由单一真相派生且禁止另写关键词/文案副本
- **N4/P1** Made official-source verifiability explicit: replaced the HTTP 403 ISO 4217 link with the reachable SIX maintenance-agency page (HTTP 200) and labelled ISO 8601-1:2019 as citation-only under iso.org WAF 403, excluded from automatic fingerprint baselines.
  - Evidence: ops/source-watch.json: 49 sources, 47 ok, 2 explicit unverifiable; FAQ/methodNote disclosure
- **A2/P2** Reduced the 'deliberately crippled' impression of the free tier: kept paid capability gated while adding failure-class definitions, official canonical examples and free-module source entries.
  - Evidence: dist/npm-free/README.md; dist/npm-free/REFERENCE.md; selfcheck: 免费产物不含付费专属来源 URL 与逐项规则文本
- **GSTIN/boundary** Disclosed in FAQ that where a standard does not publish checksum arithmetic (GSTIN), the offline implementation uses a disclosed compatible algorithm flagged in the rule text.
  - Evidence: FAQ: What is the Cross-Border Rulebook?; correctionPolicy.methodNote
- **D2/fixpoint** Paid CHECK_DIGIT outputs for IBAN, ABN, GSTIN and CNPJ now include a canonical value with the expected check character that passes re-check (USCC, Japanese Corporate Number and Swiss UID already did).
  - Input: `AT011904300234573201 / 01 824 753 556 / 27AAPFU0939F1Z1 / 12.ABC.345/01DE-36`
  - Before: Only the expected check digits were printed; 'Canonical form' echoed the still-invalid input, so no fixpoint could be verified.
  - After: Each CHECK_DIGIT failure prints 'Canonical value with expected check character: <fixed>'; re-checking <fixed> returns OK. ABN emits a single canonical only when the mod-89 leading digits are unique.
  - Evidence: D2:fixpoint cases in status/destructive-test.json; ops/rulebook-core.mjs; selfcheck: 校验算法唯一实现且 HTML/CLI 同源
- **D4/mcp-iserror** MCP tools/call check_value now returns isError=true for an unknown module instead of REVIEW with isError=false.
  - Evidence: D4:malformed-jsonrpc:unknown-module; ops/rulebook-cli.template.mjs
- **D5/free-hub-boundary** Free public hub no longer embeds paid module titles, paid check/source previews or paid-only source statistics while productMaturity.showPaidPreviewsOnFreeHub=false.
  - Evidence: D5:no-leak:cross-border-rulebook-hub.html; selfcheck: 专题页自查器只覆盖免费模块并只输出诊断态

### Changed

- **G1** Main paid SKU (Cross-Border Rulebook, $29) unpublished for polishing via single-source productMaturity.publishedRoles=['entry']; $0 free entry remains online. Price, discount and SKU list unchanged.
  - Evidence: Pocketsflow GET /products readback: published=false (6b2f9853e7d50dfc0f8dff32), published=true (6b2f9854e7d50dfc0f8dffd5); ops/pocketsflow.mjs publishLine derives published from productMaturity
- **G2** Added productMaturity.publishFrozen=true gate to single-source config and wired ops/devto.mjs publish-queued to refuse new posts while frozen.
  - Evidence: NODE_OPTIONS="" node ops/devto.mjs publish-queued -> {"action":"publish_frozen"}; skills/c-line-growth-loop/scripts/loop.mjs [gate]
- **G3/A7** Bounded the delivery guarantee to match a one-time purchase: release pinned to 1.3.0 / 2026-12-26, 30-day redelivery or refund for broken or mismatched artifacts, and later standard changes shipped as separate versioned releases with no open-ended free-update obligation. No subscription, team seats or SKU/price change introduced.
  - Evidence: assets/config.js -> crossFormat.correctionPolicy.updateWindowNote; derived afterSales.refund and FAQ 'How are updates and refunds handled?'; productMaturity.commercialStructure.decision=one_time_bounded_delivery; c-line-product-polish-discussion-2027-01-02.md §二十九
- **G4/A8** Declared dev.to as the sole correctable canonical surface and the 7 Hashnode free-tier posts as read-only distribution mirrors (canonical points back to dev.to); no Hashnode Pro ($5/month) purchase, no deletion/repost, no automated mirror edits.
  - Evidence: assets/config.js -> crossFormat.hashnodeLead.canonicalPolicy; productMaturity.channelAuthority.canonical=devto; ops/hashnode.json: 7 synced posts with canonicalRef=devto

### Verified + Known limitations

- `NODE_OPTIONS="" node ops/selfcheck.mjs` → 213/213 passed (includes single SemVer, promise-to-capability, defect channel, changelog single source, D1-D8 and A1-A8 gate assertions)
- `NODE_OPTIONS="" node ops/destructive-test.mjs` → 511/511 passed; D1=242, D2=155, D3=72, D4=8, D5=13, D6=9, D7=5, D8=7; P0=0, P1=0
- `NODE_OPTIONS="" node ops/release-gate.mjs` → A1-A8 PASS (A7 bounded one-time delivery guarantee; A8 dev.to canonical with Hashnode read-only mirror); verdict CLEARED_FOR_USER_CONFIRMATION
- `NODE_OPTIONS="" node ops/value-benchmark.mjs` → 132 free/paid verdict comparisons, 0 divergences; 1000-row paid batch CSV in 77-82 ms, exit 0, 666/1000 flagged REVIEW
- `NODE_OPTIONS="" node ops/watch-sources.mjs` → 49 sources; 46 reachable on last run, 3 explicitly classified unverifiable (ISO 8601-1:2019 WAF 403; GB 32100-2015 empty body; ITU-T E.164 WAF interstitial); dynamic-source changes not confirmed twice, baselines retained
- `NODE_OPTIONS="" node ops/devto.mjs publish-queued` → {"action":"publish_frozen","status":"polishing"} (polishing phase only; gate cleared and unfrozen 2027-01-02 08:44 +08)
- `NODE_OPTIONS="" node ops/pocketsflow.mjs publish-line crossFormat` → cross-border-data-format-kit ($29) published=true; cross-border-format-quick-check ($0) published=true; price and SKU list unchanged
- `NODE_OPTIONS="" GH_USER=Aieras2026 node ops/publish-free-mcp.mjs --verify-only` → ok=true; npm_readback @aires2026/cross-border-rulebook-free@1.3.0 mcpName=io.github.Airea2026/cross-border-rulebook-free; registry_readback status=200; OIDC workflow run 53225579558 success

- Limitation: The Hashnode free web editor cannot edit an already-published post; dev.to is the sole correctable canonical surface and the 7 Hashnode posts are read-only distribution mirrors. Non-contradictory detail improvements may lag on the mirror; Hashnode Pro ($5/month) was not purchased under the zero-cash constraint.
- Limitation: Three official sources cannot be auto-fingerprinted (ISO 8601-1:2019 HTTP 403, GB 32100-2015 empty body, ITU-T E.164 WAF interstitial); they are explicitly classified and excluded from automatic change baselines.
- Limitation: Commercial structure is a one-time $29 purchase with a bounded 30-day delivery guarantee and a pinned release; there is no subscription, team/CI seat tier or repurchase path. Annual freshness subscription and team/CI licensing remain future business decisions requiring explicit user approval and are not offered in this release.
- Limitation: No human support desk; defect reports are triaged in the autonomous inspection cycle with no 3-hour response guarantee.
- Limitation: npm Trusted Publishing (OIDC) is not configured on npmjs.com for this package; 1.3.0 was published with the existing authorised npm identity, while the official MCP Registry uses GitHub Actions OIDC (run 53225579558).
- Limitation: Format validation does not prove company registration, entity existence, identity, tax status or official approval; no legal, tax, compliance or identity-verification advice.
