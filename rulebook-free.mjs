#!/usr/bin/env node
/**
 * Cross-Border Master Data Preflight (Free Check) v1.1.0 — generated from assets/config.js; do not edit directly.
 * Free tier: diagnostic checks (pass/fail + failure class) on date, identifier, uscc, lei, eori-number, bic-swift, iban, ein, abn, gstin, cnpj, corporate-number, swiss-uid via CLI and MCP stdio.
 * Commands: rules | check <module> <value> | mcp
 */
const DATASET = {"name":"Cross-Border Rulebook (Free Check)","version":"1.2.9","license":"MIT","licenseText":"The free quick-check page, single-record CLI checks for the designated free modules, and the limited MCP stdio server (list_modules and check_value on free modules only) may be used, modified and redistributed by anyone, including commercial evaluation, under MIT.","disclaimer":"Local format-conversion and checksum reference only. All processing runs in your browser or on your own machine with no upload or storage of personal data. Not legal, tax, compliance or identity-verification advice; a passing format check does not prove registration or identity. Verify current standard wording at the linked official sources.","checksum":{"charset":"0123456789ABCDEFGHJKLMNPQRTUWXY","weights":[1,3,9,27,19,26,16,17,20,29,25,13,8,24,10,30,28],"modulus":31,"special":{"30":"Y","31":"0"}},"standards":{"idn":{"maxLabelLength":63,"acePrefix":"xn--","punycodeBase":36,"punycodeTmin":1,"punycodeTmax":26,"punycodeSkew":38,"punycodeDamp":700,"punycodeInitialBias":72,"punycodeInitialN":128},"unicode":{"fullWidthStart":65281,"fullWidthEnd":65374,"ideographicSpace":12288,"replacementChar":65533,"nulChar":0,"surrogateStart":55296,"surrogateEnd":57343},"postal":{"countryHintPattern":"^[A-Za-z]{2}$","formats":[{"country":"CN","label":"China Post 4-level 6-digit","stripChars":" ","upper":false,"pattern":"^\\d{6}$","groupSplit":0,"canonicalSep":"","example":"100000","note":"First two digits indicate province/municipality/autonomous region; China Post publishes new and revised 6-digit ranges by official announcement."},{"country":"CA","label":"Canada Post ANA NAN (FSA + LDU)","stripChars":" -","upper":true,"pattern":"^[ABCEGHJKLMNPRSTVXY]\\d[ABCEGHJKLMNPQRSTVWXYZ]\\d[ABCEGHJKLMNPQRSTVWXYZ]\\d$","groupSplit":3,"canonicalSep":" ","example":"M5V 2T6","note":"D, F, I, O and U are never used; Q appears only after the first position. Canonical form is ANA NAN."},{"country":"JP","label":"Japan Post 3-4 seven-digit code","stripChars":" -","upper":false,"pattern":"^\\d{7}$","groupSplit":3,"canonicalSep":"-","example":"100-0001","note":"Seven digits written as 3-4 with a hyphen; Japan Post publishes the annual postal code book."}]},"email":{"localMaxLength":64,"domainMaxLength":255,"labelMaxLength":63,"atomPattern":"^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(\\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$","domainLabelPattern":"^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$","quoteChar":"\"","escapeChar":"\\","fullWidthAt":"＠","fullWidthDot":"．"},"eori":{"countryHintPattern":"^[A-Za-z]{2}$","stripChars":" \t:：","upper":true,"formats":[{"country":"GB","label":"UK HMRC GB EORI (GB + 12 digits)","stripChars":" ","upper":true,"pattern":"^\\d{12}$","groupSplit":0,"canonicalSep":"","example":"GB123456789000","note":"UK EORI numbers start with GB followed by 12 digits; for VAT-registered businesses GB + VAT registration number + 000."},{"country":"XI","label":"Northern Ireland XI EORI (XI + 12 digits)","stripChars":" ","upper":true,"pattern":"^\\d{12}$","groupSplit":0,"canonicalSep":"","example":"XI123456789000","note":"HMRC maintains a database of EORI numbers starting GB and XI; XI numbers are 14 characters like GB."}],"eu":{"countryCodes":["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE"],"identifierPattern":"^[A-Za-z0-9]{1,15}$","example":"PL1234567890ABCDE","note":"European Commission: 2-letter issuing EU country code followed by an identifier unique in that country (up to 15 alphanumeric characters)."}},"bic":{"prefixLength":4,"countryLength":2,"suffixLength":2,"branchLength":3,"prefixPattern":"^[A-Za-z0-9]{4}$","countryPattern":"^[A-Za-z]{2}$","suffixPattern":"^[A-Za-z0-9]{2}$","branchPattern":"^[A-Za-z0-9]{3}$","stripChars":" -","upper":true,"example":"DEUTDEFF","branchExample":"DEUTDEFF500"},"iban":{"countryCodeLength":2,"checkDigitLength":2,"countryPattern":"^[A-Za-z]{2}$","checkDigitPattern":"^\\d{2}$","modulus":97,"checkRemainder":1,"letterBase":10,"stripChars":" -","upper":true,"maxLength":34,"formats":[{"country":"AT","label":"Austria (20)","length":20,"bbanPattern":"^\\d{16}$","example":"AT611904300234573201"},{"country":"BE","label":"Belgium (16)","length":16,"bbanPattern":"^\\d{12}$","example":"BE68539007547034"},{"country":"CH","label":"Switzerland (21)","length":21,"bbanPattern":"^\\d{5}[A-Za-z0-9]{12}$","example":"CH9300762011623852957"},{"country":"DE","label":"Germany (22)","length":22,"bbanPattern":"^\\d{18}$","example":"DE89370400440532013000"},{"country":"DK","label":"Denmark (18)","length":18,"bbanPattern":"^\\d{14}$","example":"DK5000400440116243"},{"country":"ES","label":"Spain (24)","length":24,"bbanPattern":"^\\d{20}$","example":"ES9121000418450200051332"},{"country":"FI","label":"Finland (18)","length":18,"bbanPattern":"^\\d{14}$","example":"FI2112345600000785"},{"country":"FR","label":"France (27)","length":27,"bbanPattern":"^\\d{10}[A-Za-z0-9]{11}\\d{2}$","example":"FR1420041010050500013M02606"},{"country":"GB","label":"United Kingdom (22)","length":22,"bbanPattern":"^[A-Za-z]{4}\\d{14}$","example":"GB29NWBK60161331926819"},{"country":"IE","label":"Ireland (22)","length":22,"bbanPattern":"^[A-Za-z]{4}\\d{14}$","example":"IE29AIBK93115212345678"},{"country":"IT","label":"Italy (27)","length":27,"bbanPattern":"^[A-Za-z]\\d{10}[A-Za-z0-9]{12}$","example":"IT60X0542811101000000123456"},{"country":"NL","label":"Netherlands (18)","length":18,"bbanPattern":"^[A-Za-z]{4}\\d{10}$","example":"NL91ABNA0417164300"},{"country":"NO","label":"Norway (15)","length":15,"bbanPattern":"^\\d{11}$","example":"NO9386011117947"},{"country":"PL","label":"Poland (28)","length":28,"bbanPattern":"^\\d{24}$","example":"PL61109010140000071219812874"},{"country":"PT","label":"Portugal (25)","length":25,"bbanPattern":"^\\d{21}$","example":"PT50000201231234567890154"},{"country":"SE","label":"Sweden (24)","length":24,"bbanPattern":"^\\d{20}$","example":"SE4550000000058398257466"}],"note":"ISO 13616-1 defines a 2-letter country code, 2 check digits and a country-specific BBAN; check digits follow ISO/IEC 7064 MOD 97-10. A passing MOD 97-10 check proves structure only, not account existence or payment routability."},"ein":{"digits":9,"prefixLength":2,"canonicalSep":"-","stripChars":" -","pattern":"^\\d{9}$","example":"12-3456789","note":"An EIN is a nine-digit number assigned by the IRS in the format XX-XXXXXXX, used for business tax filing and reporting. IRS does not publish a complete numeric prefix assignment table; a passing structure check does not prove issuance or TIN match."},"abn":{"digits":11,"modulus":89,"firstDigitOffset":1,"weights":[10,1,3,5,7,9,11,13,15,17,19],"canonicalGroups":[2,3,3,3],"canonicalSep":" ","stripChars":" -","example":"51 824 753 556","note":"An ABN is an 11-digit identifier issued in the Australian Business Register: a 9-digit identifier with two leading check digits derived by subtracting 1 from the first digit, applying the position weights and requiring a remainder of zero modulo 89. A passing check proves structure only, not ABN registration or GST status; confirm in ABN Lookup."},"gstin":{"length":15,"stateCodeLength":2,"panLength":10,"entityCodeLength":2,"checksumLength":1,"stripChars":" -","upper":true,"charset":"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ","modulus":36,"weights":[1,2],"stateCodePattern":"^\\d{2}$","panPattern":"^[A-Z]{5}\\d{4}[A-Z]$","entityCodePattern":"^[A-Z0-9]{2}$","example":"27AAPFU0939F1ZV","note":"CGST Rule 10 assigns 2 characters for the State code, 10 for the PAN or TAN, 2 for the entity code and 1 checksum character (15 total). The Rule does not publish the checksum arithmetic; this offline check uses the GSTN-compatible Luhn mod-36 algorithm (alternating weights 1 and 2 over the first 14 characters in base 36) to catch entry typos. A passing check proves structure and checksum only, not registration, active status or input-tax-credit eligibility; verify in the official GST portal Search Taxpayer."},"cnpj":{"length":14,"baseLength":12,"checkDigitLength":2,"branchDigitLength":4,"upper":true,"stripChars":" .-/","charset":"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ","charValueOffset":48,"modulus":11,"zeroThreshold":2,"weights":[5,4,3,2,9,8,7,6,5,4,3,2],"secondWeightPrefix":6,"canonicalGroups":[2,3,3,4,2],"separators":[".",".","/","-"],"example":"12.ABC.345/01DE-35","note":"Since July 2026 newly registered Brazilian CNPJs use 12 alphanumeric base characters plus 2 numeric check digits (existing numeric-only CNPJs remain valid). Each base character maps to ASCII code minus 48 (digits 0-9 -> 0-9, letters A-Z -> 17-42); each check digit is 11 - (weighted sum mod 11), with remainders 0 or 1 mapping to 0, using weights 2..9 right-to-left with prefix 5 for the first digit and 6 for the second. A passing check proves structure and check digits only, not registration, active status or invoice-issuer eligibility; verify in the Receita Federal CNPJ portal."},"corporateNumber":{"length":13,"baseLength":12,"checkDigitLength":1,"invoicePrefix":"T","modulus":9,"oddWeight":1,"evenWeight":2,"checkDigitMin":1,"checkDigitMax":9,"stripChars":" -","upper":true,"example":"T7000012050002","note":"A Japanese Corporate Number is 13 decimal digits: a leading check digit (1-9) followed by a 12-digit base; the Qualified Invoice Registration Number adds an uppercase T prefix. Per Article 2 of the Ministry of Finance Ordinance No. 70 of 2014, number the 12 base digits from the least significant end (n=1), use weight 1 for odd n and 2 for even n, and set the check digit to 9 - (weighted sum mod 9), yielding 1..9. A passing check proves entry consistency only, not that the number was designated by the NTA, that the issuer is registered as a Qualified Invoice Issuer, or that input tax credit is available; verify on the NTA Corporate Number Publication Site and the Qualified Invoice Issuer Publication Site."},"swissUid":{"prefix":"CHE","digits":9,"baseDigits":8,"modulus":11,"weights":[5,4,3,2,7,6,5,4],"invalidCheckDigit":10,"zeroCheckDigit":0,"canonicalGroups":[3,3,3],"canonicalSep":".","canonicalPrefixSep":"-","vatSuffixes":["MWST","TVA","IVA"],"stripChars":" .-","upper":true,"example":"CHE-115.115.753","vatExample":"CHE-115.115.753 MWST","note":"The Swiss Federal Statistical Office assigns a UID in the form CHE + 9 digits (CHE-123.456.789); a VAT-registered entity uses its UID followed by MWST / TVA / IVA. The BFS overview publishes the structure but not the check-digit arithmetic; the offline check weights the first 8 digits by [5,4,3,2,7,6,5,4] modulo 11 and sets the check digit to 11 minus the remainder (11 maps to 0; a computed 10 is never issued), cross-verified against active official UID register records. A passing check proves structure and check-digit consistency only, not that the UID was assigned or that the entity is registered for VAT; verify on uid.admin.ch."},"uscc":{"length":18,"baseDigits":17,"modulus":31,"charSet":"0123456789ABCDEFGHJKLMNPQRTUWXY","weights":[1,3,9,27,19,26,16,17,20,29,25,13,8,24,10,30,28],"regionStart":2,"regionEnd":8,"regionPattern":"^\\d{6}$","stripChars":" -","upper":true,"example":"91350100M000100Y43","note":"GB 32100-2015 clause 4 (mandatory) defines the 18-character Unified Social Credit Code using 31 characters excluding I, O, Z, S and V, with a 6-digit GB/T 2260 administrative-division segment at positions 3-8 and a mod-31 weighted check character at position 18 (C18 = 31 - MOD(SUM(Ci*Wi), 31); MOD = 0 maps to the first character of the configured set). The 2026 national-standard revision (20260042-Q-469) is changing the registration-department and institution-category tables, so this offline check deliberately does not hardcode those evolving tables. A passing check proves structure and check-digit consistency only, not legal registration or active status; verify on the National Enterprise Credit Information Publicity System or the CODS register."},"lei":{"length":20,"baseLength":18,"checkDigitLength":2,"prefixLength":4,"modulus":97,"checkRemainder":1,"letterBase":10,"stripChars":" -","upper":true,"charsetPattern":"^[A-Z0-9]{20}$","checkDigitPattern":"^\\d{2}$","example":"506700GE1G29325QX363","note":"ISO 17442 defines a 20-character uppercase alphanumeric LEI: a 4-character LEI Issuer (LOU) prefix, a 14-character entity-specific segment and 2 numeric check digits computed under ISO/IEC 7064 MOD 97-10 from the first 18 characters, with letters mapped A=10..Z=35 and the full expanded string leaving remainder 1. GLEIF CDF Q&A confirms check digits are a technical protection against manual transcription errors only and have no relation to LEI reference data. A passing check proves structure and check digits only, not that the LEI was issued or has ISSUED status; verify on the Global LEI Index."}},"upgradeUrl":"https://aiera.pocketsflow.com/cross-border-data-format-kit?utm_source=npm&utm_medium=referral&utm_campaign=cross-border-rulebook-2026-12","freeScope":{"okLabel":"OK","reviewLabel":"REVIEW","okNote":"Passes the free offline format check.","reviewNote":"Fails the free offline format check. The free tier reports only the failure class; the corrected value, the rule and its official source are in the full rulebook.","categories":{"LENGTH":"wrong length for this identifier type","STRUCTURE":"invalid character or segment structure","PREFIX":"missing or unsupported country code or prefix","CHECK_DIGIT":"check character does not match the value body","UNSUPPORTED":"country or module not covered by the free tables","EMPTY":"no value supplied"}},"modules":[{"id":"date","title":"Ambiguous date formats and ISO 8601","checks":["Reject or flag ambiguous numeric dates where both parts are <= 12 unless an explicit locale is supplied.","Serialize all interchange dates as ISO 8601-1:2019 YYYY-MM-DD or full UTC timestamp.","Do not infer timezone from a date-only string."],"sources":[{"label":"ISO 8601-1:2019 (ISO/TC 154)","url":"https://iso.org/standard/70907.html"}]},{"id":"identifier","title":"Entity identifier checksum vs overseas tax IDs","checks":["Validate length, allowed charset (31 characters) and the GB 32100-2015 mod-31 check digit for mainland entity codes.","Weights W_i = MOD(3^(i-1), 31); C18 = 31 - MOD(sum(C_i * W_i), 31); 30 maps to Y and 31 maps to 0.","A passing checksum proves format consistency only, not registration or tax validity; do not treat it as an identity verification."],"sources":[{"label":"GB 32100-2015: Coding rule of the unified social credit identifier (SAMR)","url":"https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=24691C25985C1073D3A7C85629378AC0"},{"label":"National Organization Unified Social Credit Identifier Data Service Center","url":"https://www.cods.org.cn"}]},{"id":"uscc","title":"China Unified Social Credit Code (GB 32100-2015 mod-31)","checks":["Strip only configured separators, uppercase, then require exactly 18 characters drawn from the configured 31-character set (explicitly rejecting I, O, Z, S and V).","Require the configured 6-digit administrative-division segment at the configured positions and report non-digit characters there.","Verify the mod-31 weighted check character with the configured weights and character set, and report the expected character on mismatch.","The 2026 national-standard revision is changing registration-department and institution-category tables; those evolving tables are not hardcoded. Passing proves structure and check-digit consistency only, not registration or active status; verify on the CODS / National Enterprise Credit Information Publicity System."],"sources":[{"label":"CODS (National Organization Unified Social Credit Code Data Service Center): official GB 32100-2015 standard PDF (clause 4, Table 4 weights, Appendix A character set, Appendix B worked example)","url":"https://www.cods.org.cn/cods/2020-10/29/12575hi/2026052817531155415.pdf"},{"label":"SAMR National Standard Revision Project 20260042-Q-469: GB 32100-2015 department and institution-category table changes","url":"https://std.samr.gov.cn/gb/search/gbDetailed?id=44294722365CED5AE06397BE0A0A5C5A"},{"label":"State Council Gazette (Guofa [2015] No. 33): Unified Social Credit Code scheme and five-segment structure","url":"https://www.gov.cn/gongbao/content/2015/content_2883225.htm"}]},{"id":"lei","title":"LEI (ISO 17442) structure and MOD 97-10 check digits","checks":["Strip only configured separators, uppercase, then require exactly 20 uppercase alphanumeric characters with 2 numeric trailing check digits.","Report the configured 4-character LOU issuer prefix and the 14-character entity segment without treating either as country, legal-form or registry-number intelligence.","Verify the ISO/IEC 7064 MOD 97-10 remainder using the configured letter base and modulus, expanding letters A=10..Z=35, and report the expected 2 check digits on mismatch.","GLEIF states check digits are a technical protection against transcription errors only; passing proves structure, not issuance or ISSUED status. Verify the record and renewal status in the Global LEI Index."],"sources":[{"label":"GLEIF: Introducing the Legal Entity Identifier (ISO 17442 principles and official example 506700GE1G29325QX363)","url":"https://www.gleif.org/en/about-lei/introducing-the-legal-entity-identifier-lei"},{"label":"GLEIF: Data Quality Checks Rule Setting (C000066 Ensure LEI code is ISO 17442 compliant)","url":"https://www.gleif.org/data-quality-rule-setting"},{"label":"GLEIF: Common Data File Format Questions & Answers v2.4 (§2.5 valid LEI code, §2.8 check digits under ISO 17442/7064)","url":"https://www.gleif.org/lei-data/access-and-use-lei-data/2022-02-22_cdf_questions_and_answers_v2.4.pdf"}]},{"id":"eori-number","title":"EORI customs identifier structure (EU / GB / XI)","checks":["Require the issuing country/region prefix explicitly; validate GB and XI against the 12-digit HMRC structure and EU member-state prefixes against the 1–15 alphanumeric identifier limit.","Strip only permitted spacing or separators and uppercase to the canonical form before submitting to customs systems; do not infer the issuing state from digit length alone.","A passing structure check does not prove EORI registration or validity; confirm against the official EU EORI validation service or the HMRC GB EORI checker.","Re-verify official EORI format guidance when member-state codes or issuing rules change."],"sources":[{"label":"European Commission: Economic Operators Registration and Identification (EORI) number — Format of EORI","url":"https://taxation-customs.ec.europa.eu/customs/customs-procedure-imports-and-exports/customs-operations/economic-operators-registration-and-identification-number-eori_en"},{"label":"HMRC / GOV.UK: VAT Registration or EORI number (GB followed by 12 digits)","url":"https://www.tax.service.gov.uk/information/help?helpcategory=shortform&helpid=EORIVATorEORINumber"},{"label":"HMRC Design Patterns: EORI numbers (GB/XI 14 characters; EU 3–17 characters)","url":"https://design.tax.service.gov.uk/hmrc-design-patterns/eori-numbers/"}]},{"id":"bic-swift","title":"BIC / SWIFT business identifier code structure","checks":["Require the explicit ISO 9362 structure: 4 alphanumeric prefix + 2 alphabetic ISO 3166-1 country code + 2 alphanumeric suffix, and either no branch or exactly 3 alphanumeric branch characters.","Strip only permitted separators and uppercase to the canonical form before submitting to a bank form or payment message; never paste an IBAN into the BIC/SWIFT field.","Distinguish the 8-character base BIC from the 11-character branch BIC; confirm with the counterparty which identifier their bank requires.","A passing structure check does not prove BIC registration, SWIFT network connectivity or payment routability; confirm against the official BIC data record."],"sources":[{"label":"Swift: Business Identifier Code (BIC) — ISO 9362 registration authority","url":"https://www.swift.com/standards/data-standards/bic"},{"label":"Swift: International Bank Account Number (IBAN) — ISO 13616 registration authority","url":"https://www.swift.com/standards/data-standards/iban"}]},{"id":"iban","title":"IBAN structure and MOD 97-10 check digits","checks":["Require the explicit 2-letter country prefix, strip only permitted separators and uppercase to the canonical electronic form; distinguish IBAN from the 8/11-character BIC.","Validate country-specific total length and BBAN character structure against the Swift IBAN Registry format for that country; treat unconfigured countries as unverified rather than invalid.","Verify the ISO/IEC 7064 MOD 97-10 remainder equals 1 after moving the first four characters to the end and mapping A=10..Z=35; compute the expected check digits when reporting a mismatch.","A passing structure and check-digit test does not prove account existence, account ownership or payment routability; confirm with the official registry and the receiving bank."],"sources":[{"label":"Swift: International Bank Account Number (IBAN) — ISO 13616 registration authority","url":"https://www.swift.com/standards/data-standards/iban"},{"label":"Swift: IBAN Registry (Release 103, Sep 2026; ISO 13616-1 & ISO/IEC 7064 MOD 97-10)","url":"https://swift.com/swift-resource/9606/download"}]},{"id":"ein","title":"US Employer Identification Number (EIN) structure","checks":["Strip only the separators permitted by the configured rule, then require exactly nine decimal digits and emit the canonical XX-XXXXXXX form.","Keep EIN distinct from SSN and ITIN; do not substitute a personal taxpayer number for a business EIN.","A passing structure check does not prove that the IRS issued the number or that TIN matching succeeded; confirm against the official IRS EIN confirmation notice or TIN Matching service."],"sources":[{"label":"US IRS: About Form SS-4, Application for Employer Identification Number (EIN)","url":"https://www.irs.gov/forms-pubs/about-form-ss-4"},{"label":"US IRS: Publication 1635, Understanding Your EIN","url":"https://www.irs.gov/pub/irs-pdf/p1635.pdf"}]},{"id":"abn","title":"Australian Business Number (ABN) structure and mod-89 check digits","checks":["Require exactly 11 decimal digits, strip only the configured separators and emit the canonical grouped form.","Verify the ABR mod-89 rule: subtract the configured offset from the left-most digit, apply the configured position weights and require a zero remainder; report the expected leading check digits on mismatch.","Keep ABN distinct from the 9-digit ACN; a passing checksum proves structure only, not ABN registration, entity name or GST registration.","Re-verify the official ABR format guidance if the weighting or format rules are revised."],"sources":[{"label":"ABN Lookup (Australian Business Register): Format of the ABN (mod-89 weights and worked example)","url":"https://abr.business.gov.au/Help/AbnFormat"},{"label":"business.gov.au: Register for an Australian Business Number (11-digit identifier and use)","url":"https://business.gov.au/registrations/register-for-an-australian-business-number-abn"}]},{"id":"gstin","title":"Indian GSTIN structure and mod-36 checksum character","checks":["Require exactly 15 uppercase alphanumeric characters and strip only the configured separators; split into state code, PAN/TAN, entity code and checksum character per CGST Rule 10.","Validate the 2-digit state code, 10-character PAN/TAN pattern (5 letters, 4 digits, 1 letter) and 2-character entity code against the configured patterns before submitting an invoice.","Verify the GSTN-compatible Luhn mod-36 check character with alternating weights 1 and 2 over the first 14 characters; report the expected character on mismatch.","A passing structure and checksum test does not prove GST registration, active status or input-tax-credit eligibility; confirm in the official GST portal Search Taxpayer and keep the tax invoice consistent with the registered legal name."],"sources":[{"label":"CBIC (India): CGST Rules — Rule 10, Issue of registration certificate (GSTIN character structure)","url":"https://cbic-gst.gov.in/gst-registration-rules.html"},{"label":"CBIC (India): CGST Rules — Tax Invoice, Credit and Debit Notes (GSTIN required on tax invoice)","url":"https://cbic-gst.gov.in/hindi/gst-invoice-rules.html"},{"label":"GST Council (India): Registration under GST Law official flyer (15-digit GSTIN and checksum)","url":"https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Registration_under_GST_Law_new.pdf"}]},{"id":"cnpj","title":"Brazilian CNPJ alphanumeric format and dual mod-11 check digits","checks":["Require exactly 14 characters: 12 alphanumeric base characters (0-9, A-Z) plus 2 numeric check digits; strip only the configured separators and uppercase before validation.","Map each base character to ASCII code minus 48, apply the configured weights right-to-left (2..9 repeating) and compute each check digit as 11 minus the remainder modulo 11, with remainders 0 or 1 mapping to 0; report both expected check digits on mismatch.","Emit the canonical 2.3.3/4-2 grouping while preserving the original input; accept both legacy numeric CNPJs and 2026 alphanumeric CNPJs under the same deterministic rule.","A passing structure and check-digit test proves entry consistency only, not registration, active status, legal name or qualified invoice-issuer status; verify against the Receita Federal CNPJ database and the official alphanumeric simulator."],"sources":[{"label":"Receita Federal (Brazil): CNPJ Alfanumérico official programme page","url":"https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-alfanumerico"},{"label":"Receita Federal (Brazil): Perguntas e Respostas — CNPJ Alfanumérico (official Q&A)","url":"https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/cnpj/cnpj-alfanumerico.pdf/@@download/file"},{"label":"SERPRO (Brazil): Cálculo dos dígitos verificadores de CNPJ alfanumérico (ASCII-48, mod 11, worked example)","url":"https://www.serpro.gov.br/menu/noticias/videos/calculodvcnpjalfanaumerico.pdf/@@download/file/CalculoDVCNPJAlfanaumerico.pdf"}]},{"id":"corporate-number","title":"Japanese Corporate Number and Qualified Invoice T-number check digit","checks":["Strip only configured spaces/hyphens and uppercase; accept an optional uppercase T invoice prefix and require exactly 13 decimal digits after the prefix.","Require the leading check digit to be within the configured 1-9 range; count the 12 base digits from the least significant end with the configured odd/even weights and mod-9 arithmetic, and report the expected check digit on mismatch.","Emit the canonical T+13-digit Qualified Invoice Registration Number and the bare 13-digit Corporate Number while preserving the original input.","A passing structure and check-digit test proves entry consistency only, not NTA designation, Qualified Invoice Issuer registration or input-tax-credit eligibility; verify on the NTA Corporate Number Publication Site and the Qualified Invoice Issuer Publication Site."],"sources":[{"label":"NTA (Japan): About Corporate Numbers (13-digit structure, open use, official example 7000012050002, ISO/IEC 15459-2 TAJ)","url":"https://www.houjin-bangou.nta.go.jp/en/setsumei"},{"label":"Ministry of Finance (Japan): Ordinance No. 70 of 2014 on Designation of Corporate Numbers, Article 2 (check digit formula symbols Pn and Qn)","url":"https://www.houjin-bangou.nta.go.jp/pc/setsumei/images/bangouhou_syorei.pdf"},{"label":"NTA (Japan): Qualified Invoice and Qualified Invoice Issuer Registration (T + Corporate Number registration identifier)","url":"https://www.nta.go.jp/law/tsutatsu/kobetsu/kansetsu/20180606/index.htm"}]},{"id":"swiss-uid","title":"Swiss UID and VAT number (CHE + mod-11 check digit)","checks":["Require the CHE prefix followed by exactly 9 decimal digits; strip only configured separators and emit the canonical CHE-XXX.XXX.XXX form while preserving the original input.","Detect an optional uppercase MWST / TVA / IVA VAT suffix, or report it when absent on a VAT invoice; do not confuse the UID with the older CH-... commercial-register reference number.","Verify the mod-11 check digit with the configured 8-digit weight vector and report the expected check digit on mismatch; a computed check digit of 10 is never issued.","BFS publishes the UID structure but not the checksum arithmetic; this offline check is cross-verified against active official UID register records. Passing proves entry consistency only, not UID assignment, VAT registration or input-tax-credit eligibility; verify on uid.admin.ch."],"sources":[{"label":"Swiss Federal Statistical Office (BFS): Unique Enterprise Identification Number (UID) — CHE + 9 digits structure","url":"https://www.bfs.admin.ch/en/enterprise-identification"},{"label":"Swiss FSO UID Register: official active UID and VAT record (CHE-115.115.753 MWST)","url":"https://www.uid.admin.ch/Detail.aspx?uid_id=CHE-115.115.753"},{"label":"Swiss Federal Tax Administration (ESTV): Register for Value Added Tax (UID linkage)","url":"https://www.estv.admin.ch/en/register-for-vat"}]}]};

function punycodeCodec(P) {
  const base = P.punycodeBase, tmin = P.punycodeTmin, tmax = P.punycodeTmax;
  const skew = P.punycodeSkew, damp = P.punycodeDamp, bias0 = P.punycodeInitialBias;
  const digitChar = (d) => String.fromCharCode(d < 26 ? d + 97 : d - 26 + 48);
  const digitVal = (ch) => (ch >= 'a' && ch <= 'z') ? ch.charCodeAt(0) - 97
    : (ch >= 'A' && ch <= 'Z') ? ch.charCodeAt(0) - 65
    : (ch >= '0' && ch <= '9') ? ch.charCodeAt(0) - 48 + 26 : -1;
  const adapt = (delta, numPoints, first) => {
    delta = first ? Math.floor(delta / damp) : delta >> 1;
    delta += Math.floor(delta / numPoints);
    let k = 0;
    while (delta > ((base - tmin) * tmax) >> 1) { delta = Math.floor(delta / (base - tmin)); k += base; }
    return k + Math.floor(((base - tmin + 1) * delta) / (delta + skew));
  };
  const encode = (input) => {
    const cps = Array.from(input).map((c) => c.codePointAt(0));
    let out = cps.filter((c) => c < 0x80).map((c) => String.fromCharCode(c)).join('');
    const b = out.length;
    let h = b;
    if (h > 0) out += '-';
    let n = P.punycodeInitialN, delta = 0, bias = bias0;
    while (h < cps.length) {
      let m = Infinity;
      for (const c of cps) if (c >= n && c < m) m = c;
      if (!Number.isFinite(m)) break;
      delta += (m - n) * (h + 1);
      n = m;
      for (const c of cps) {
        if (c < n) delta++;
        if (c === n) {
          let q = delta;
          for (let k = base; ; k += base) {
            const t = k <= bias ? tmin : k >= bias + tmax ? tmax : k - bias;
            if (q < t) break;
            out += digitChar(t + ((q - t) % (base - t)));
            q = Math.floor((q - t) / (base - t));
          }
          out += digitChar(q);
          bias = adapt(delta, h + 1, h === b);
          delta = 0; h++;
        }
      }
      delta++; n++;
    }
    return out;
  };
  const decode = (input) => {
    if (!/^[\x21-\x7e]+$/.test(input)) return null;
    const cut = input.lastIndexOf('-');
    const cps = cut >= 0 ? Array.from(input.slice(0, cut)).map((c) => c.codePointAt(0)) : [];
    if (cps.some((c) => c >= 0x80)) return null;
    let cursor = cut >= 0 ? cut + 1 : 0;
    let i = 0, n = P.punycodeInitialN, bias = bias0;
    while (cursor < input.length) {
      const oldi = i;
      let w = 1;
      for (let k = base; ; k += base) {
        if (cursor >= input.length || w > 1e12) return null;
        const d = digitVal(input[cursor++]);
        if (d < 0 || d >= base) return null;
        i += d * w;
        const t = k <= bias ? tmin : k >= bias + tmax ? tmax : k - bias;
        if (d < t) break;
        w *= (base - t);
      }
      if (!Number.isInteger(i)) return null;
      const outLen = cps.length + 1;
      bias = adapt(i - oldi, outLen, oldi === 0);
      const q = Math.floor(i / outLen);
      if (q > 0x10ffff - n) return null;
      n += q;
      i %= outLen;
      cps.splice(i, 0, n);
      i++;
    }
    return String.fromCodePoint(...cps);
  };
  return { encode, decode };
}

function applyCountryFormat(P, hint, raw) {
  const fmt = (P.formats || []).find((f) => f.country === hint);
  if (!fmt) return null;
  let compact = raw;
  for (const ch of Array.from(fmt.stripChars || '')) compact = compact.split(ch).join('');
  if (fmt.upper) compact = compact.toUpperCase();
  const ok = new RegExp(fmt.pattern).test(compact);
  const canonical = ok && fmt.groupSplit > 0 && compact.length > fmt.groupSplit
    ? compact.slice(0, fmt.groupSplit) + fmt.canonicalSep + compact.slice(fmt.groupSplit) : compact;
  return { ok, fmt, canonical, compact };
}

// ISO/IEC 7064 MOD 97-10 取模唯一实现：iban 与 lei 共用，字母按配置的 letterBase 展开
function mod97Digits(input, modulus, letterBase) {
  const letterOffset = 65 - letterBase;
  let rem = 0;
  for (const ch of input) {
    const v = ch >= '0' && ch <= '9' ? Number(ch)
      : ch >= 'A' && ch <= 'Z' ? ch.charCodeAt(0) - letterOffset : -1;
    if (v < 0) return null;
    rem = Number(String(rem) + String(v)) % modulus;
  }
  return rem;
}

function coreCheckFull(CFG, id, raw) {
  const s = String(raw || '').trim();
  if (!s) return { ok: false, text: 'No input.' };
  switch (id) {
    case 'person-name': {
      const hasHan = /[\u3400-\u9fff]/.test(s);
      const nfc = s.normalize('NFC');
      const parts = s.split(/[\s,/]+/).filter(Boolean);
      const lines = ['Unicode NFC: ' + (nfc === s ? 'already normalized' : 'normalized (original was not NFC)'),
        'Script: ' + (hasHan ? 'contains Han characters' : 'Latin/other script'),
        'Whitespace-separated tokens: ' + parts.length];
      if (hasHan) lines.push('CN order hint: family name normally precedes given name; keep an explicit order flag instead of inferring.');
      if (parts.length > 2) lines.push('Split hint: verify which tokens are middle/given/family names against the passport or ID.');
      if (parts.length === 1 && !hasHan) lines.push('Single Latin token: family/given split is ambiguous; do not guess.');
      return { ok: true, text: lines.join('\n') };
    }
    case 'address': {
      const code = s.match(/(?:^|\D)(\d{6})(?:\D|$)/);
      const province = /(北京|上海|天津|重庆|河北|山西|辽宁|吉林|黑龙江|江苏|浙江|安徽|福建|江西|山东|河南|湖北|湖南|广东|海南|四川|贵州|云南|陕西|甘肃|青海|台湾|内蒙古|广西|西藏|宁夏|新疆|香港|澳门)/.test(s);
      const lines = ['Large-to-small CN hierarchy detected: ' + (province ? 'yes' : 'not confirmed'),
        '6-digit GB/T 2260-style division code: ' + (code ? code[1] : 'not found'),
        'Suggested mapping: province/city/district -> separate fields; street -> Line 1; building/room -> Line 2.'];
      return { ok: province || Boolean(code), text: lines.join('\n') };
    }
    case 'phone': {
      const compact = s.replace(/[\s()\-]/g, '');
      if (/^\+86[1][3-9]\d{9}$/.test(compact)) return { ok: true, text: 'E.164: ' + compact + '\nMainland mobile structure: valid (11 digits after +86).' };
      if (/^1[3-9]\d{9}$/.test(compact)) return { ok: true, text: 'E.164: +86' + compact + '\nMainland mobile structure: valid; country code was missing.' };
      if (/^\+[1-9]\d{7,14}$/.test(compact)) return { ok: true, text: 'E.164 structure: valid (' + compact + ')\nCountry-specific numbering plan not verified.' };
      return { ok: false, text: 'E.164 structure invalid. Use +<country code><national number> without trunk 0 or separators.' };
    }
    case 'date': {
      const iso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
      const cn = s.match(/^(\d{4})年(\d{1,2})月(\d{1,2})日?$/);
      const slash = s.match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/);
      const valid = (y, m, d) => { const dt = new Date(Date.UTC(+y, +m - 1, +d)); return dt.getUTCFullYear() === +y && dt.getUTCMonth() === +m - 1 && dt.getUTCDate() === +d; };
      let y, m, d, note;
      if (iso || cn) { const g = iso || cn; [y, m, d] = [g[1], g[2], g[3]]; note = 'Year-first input (CN / ISO style).'; }
      else if (slash) {
        const a = +slash[1], b = +slash[2];
        if (a <= 12 && b <= 12) return { ok: false, text: 'AMBIGUOUS: ' + a + '/' + b + '/' + slash[3] + ' could be MM/DD/YYYY (' + slash[3] + '-' + String(a).padStart(2,'0') + '-' + String(b).padStart(2,'0') + ') or DD/MM/YYYY (' + slash[3] + '-' + String(b).padStart(2,'0') + '-' + String(a).padStart(2,'0') + '). Supply an explicit locale.' };
        [y, m, d] = [slash[3], b, a]; note = 'Day-first inferred (a value > 12); verify against source locale.';
      } else return { ok: false, text: 'Unrecognized date format. Serialize as ISO 8601-1:2019 YYYY-MM-DD.' };
      if (!valid(y, m, d)) return { ok: false, text: 'Invalid calendar date: ' + s };
      return { ok: true, text: 'ISO 8601: ' + y + '-' + String(m).padStart(2,'0') + '-' + String(d).padStart(2,'0') + '\n' + note };
    }
    case 'money': {
      const hasFen = /分/.test(s);
      const num = s.replace(/[¥￥$€£,\s元分CNYRMNYUDEURUSD]/gi, '');
      const n = Number(num);
      if (!Number.isFinite(n)) return { ok: false, text: 'Could not parse a numeric amount.' };
      const cur = /\$|USD/i.test(s) ? 'USD' : /€|EUR/i.test(s) ? 'EUR' : /£|GBP/i.test(s) ? 'GBP' : 'CNY';
      const minor = Math.round((hasFen ? n : n * 100));
      return { ok: true, text: 'ISO 4217: ' + cur + '\nMinor units: ' + minor + (hasFen ? ' (input already in 分)' : ' (元 x 100)') + '\nStore integer minor units + currency code; avoid float arithmetic.' };
    }
    case 'encoding': {
      const bad = /[\uFFFD]/.test(s);
      const mojibake = /[ÃÂåæçèéêëìíîï][\u0080-\u00FF]/.test(s);
      const comma = (s.match(/,/g) || []).length, semi = (s.match(/;/g) || []).length, tab = (s.match(/\t/g) || []).length;
      const delim = [['comma', comma], ['semicolon', semi], ['tab', tab]].sort((a, b) => b[1] - a[1])[0];
      const lines = ['Replacement char (U+FFFD): ' + (bad ? 'FOUND - cannot recover from pasted text' : 'none'),
        'Possible UTF-8/GBK mojibake pattern: ' + (mojibake ? 'detected' : 'not detected'),
        'Likely delimiter: ' + delim[0] + ' (' + delim[1] + ' occurrences)',
        'RFC 4180: use CRLF, quote fields with commas/quotes/newlines, escape quote as "".'];
      return { ok: !bad && !mojibake, text: lines.join('\n') };
    }
    case 'identifier': {
      const code = s.toUpperCase();
      if (code.length !== 18) return { ok: false, text: 'Length ' + code.length + '; GB 32100-2015 requires 18 characters.' };
      if ([...code].some((c) => !CFG.charset.includes(c))) return { ok: false, text: 'Invalid character. Excluded letters: I O Z S V.' };
      let sum = 0;
      for (let i = 0; i < 17; i++) sum += CFG.charset.indexOf(code[i]) * CFG.weights[i];
      let cv = CFG.modulus - (sum % CFG.modulus);
      if (cv === CFG.modulus) cv = 0;
      const expected = CFG.special[String(cv)] || CFG.charset[cv];
      const ok = code[17] === expected;
      return { ok, text: 'GB 32100-2015 mod-31 check digit: ' + (ok ? 'PASS' : 'FAIL') + '\nExpected: ' + expected + ', got: ' + code[17] + '\nFormat check only; not registration or identity verification.' };
    }
    case 'timezone': {
      const fixed = s.match(/UTC([+-])(\d{1,2}):?(\d{2})?|([+-])(\d{2}):?(\d{2})/);
      const lines = [];
      if (/Asia\/Shanghai|\+08:00|UTC\+8|GMT\+8/i.test(s)) lines.push('Asia/Shanghai = UTC+08:00 year-round, no DST.');
      else if (fixed) lines.push('Fixed offset detected: ' + s + '. Convert to UTC instant and attach an IANA zone for display.');
      else lines.push('No explicit offset/zone found; do not infer a timezone from wall-clock text.');
      lines.push('Store UTC instants; compare instants, not local strings.');
      return { ok: lines.length > 0, text: lines.join('\n') };
    }
    case 'locale-tag': {
      const normalized = s.replace(/_/g, '-');
      const parts = normalized.split('-');
      if (parts.some((p) => !p)) return { ok: false, text: 'Empty subtag. BCP 47 uses single hyphens, not underscores or repeated separators.' };
      const lang = parts[0];
      if (!/^[A-Za-z]{2,8}$/.test(lang)) return { ok: false, text: 'Invalid primary language subtag: ' + lang + '. RFC 5646 requires 2-8 letters.' };
      let i = 1, script = '', region = '';
      if (i < parts.length && /^[A-Za-z]{4}$/.test(parts[i])) { script = parts[i]; i++; }
      if (i < parts.length && /^([A-Za-z]{2}|\d{3})$/.test(parts[i])) { region = parts[i]; i++; }
      let bad = null;
      for (; i < parts.length; i++) {
        const p = parts[i];
        if (/^[A-Za-z0-9]{5,8}$|^\d[A-Za-z0-9]{3}$/.test(p)) continue;
        if (/^[0-9A-WY-Za-wy-z]$/.test(p) && i + 1 < parts.length && /^[A-Za-z0-9]{2,8}$/.test(parts[i + 1])) { i++; continue; }
        if (/^[xX]$/.test(p) && i + 1 < parts.length && parts.slice(i + 1).every((q) => /^[A-Za-z0-9]{1,8}$/.test(q))) break;
        bad = p; break;
      }
      if (bad) return { ok: false, text: 'Invalid or out-of-order subtag: ' + bad + '. Expected language[-script][-region][-variant][-extension][-x-private].' };
      const tail = parts.slice(1 + (script ? 1 : 0) + (region ? 1 : 0));
      const canonical = [lang.toLowerCase(), script ? script[0].toUpperCase() + script.slice(1).toLowerCase() : '', region ? region.toUpperCase() : '', ...tail].filter(Boolean).join('-');
      const notes = ['BCP 47 / RFC 5646 structure: PASS', 'Canonical tag: ' + canonical];
      if (s.includes('_')) notes.push('Normalized underscore separators to hyphens.');
      notes.push(script ? 'Script subtag explicit: ' + script + '.' : 'No script subtag; add Hans/Hant where written form matters.');
      notes.push('Syntax check only; confirm registered subtags in the IANA Language Subtag Registry.');
      return { ok: true, text: notes.join('\n') };
    }
    case 'idn-punycode': {
      const P = CFG.idn || {};
      const prefix = P.acePrefix || 'xn--';
      const codec = punycodeCodec(P);
      const labels = s.replace(/[。．]/g, '.').split('.');
      if (labels.length > 1 && labels[labels.length - 1] === '') labels.pop();
      const unicode = [], ascii = [], notes = [];
      for (const rawLabel of labels) {
        const label = rawLabel.toLowerCase();
        if (!label) return { ok: false, text: 'Empty DNS label. Reject leading, trailing or repeated dots.' };
        if (/[\u0000-\u0020]/.test(label)) return { ok: false, text: 'Whitespace or control character in DNS label: ' + label };
        if (label.startsWith(prefix)) {
          const body = label.slice(prefix.length);
          const decoded = codec.decode(body);
          if (decoded === null || !decoded || prefix + codec.encode(decoded) !== label) {
            return { ok: false, text: 'Malformed punycode A-label: ' + label + ' (RFC 3492 round-trip failed).' };
          }
          unicode.push(decoded); ascii.push(label);
          notes.push('Decoded A-label ' + label + ' -> ' + decoded + ' (round-trip PASS).');
        } else {
          const isAscii = /^[a-z0-9-]+$/.test(label);
          if (!isAscii && Array.from(label).some((ch) => ch.codePointAt(0) < 0x80 && !/[a-z0-9-]/.test(ch))) {
            return { ok: false, text: 'Invalid ASCII character in DNS label: ' + label };
          }
          const encoded = isAscii ? label : prefix + codec.encode(label);
          unicode.push(label); ascii.push(encoded);
          if (!isAscii) notes.push('Encoded U-label ' + label + ' -> ' + encoded + '.');
        }
        const finalLabel = ascii[ascii.length - 1];
        if (finalLabel.length > P.maxLabelLength) return { ok: false, text: 'DNS label exceeds ' + P.maxLabelLength + ' characters: ' + finalLabel };
        if (finalLabel.startsWith('-') || finalLabel.endsWith('-')) return { ok: false, text: 'DNS label cannot start or end with a hyphen: ' + finalLabel };
      }
      notes.unshift('RFC 3492 / UTS #46 label syntax: PASS');
      notes.push('Unicode domain: ' + unicode.join('.'));
      notes.push('ASCII domain: ' + ascii.join('.'));
      notes.push('Syntax check only; does not prove DNS registration, TLS certificate or email deliverability.');
      return { ok: true, text: notes.join('\n') };
    }
    case 'unicode-normalization': {
      const U = CFG.unicode || {};
      const lo = U.fullWidthStart ?? 0xFF01, hi = U.fullWidthEnd ?? 0xFF5E;
      const ideo = U.ideographicSpace ?? 0x3000, repl = U.replacementChar ?? 0xFFFD;
      const nul = U.nulChar ?? 0x0000, surLo = U.surrogateStart ?? 0xD800, surHi = U.surrogateEnd ?? 0xDFFF;
      const cps = Array.from(s).map((c) => c.codePointAt(0));
      if (cps.some((c) => c >= surLo && c <= surHi)) return { ok: false, text: 'Malformed Unicode: unpaired surrogate detected. Encode text as UTF-8 (RFC 3629) before interchange.' };
      if (cps.includes(repl)) return { ok: false, text: 'U+FFFD replacement character found in source text; prior decoding already lost data.' };
      if (cps.includes(nul)) return { ok: false, text: 'U+0000 NUL control character is not allowed in interchange text.' };
      const nfc = s.normalize('NFC'), nfd = s.normalize('NFD'), nfkc = s.normalize('NFKC');
      const full = cps.filter((c) => (c >= lo && c <= hi) || c === ideo);
      const utf8Bytes = Array.from(nfc).reduce((n, c) => {
        const cp = c.codePointAt(0);
        return n + (cp <= 0x7F ? 1 : cp <= 0x7FF ? 2 : cp <= 0xFFFF ? 3 : 4);
      }, 0);
      const lines = ['Unicode UAX #15 normalization: PASS',
        'NFC: ' + nfc,
        'NFKC: ' + nfkc,
        'Canonical form (NFC): ' + (nfc === s ? 'already normalized' : 'NOT normalized - normalize before hashing or matching'),
        'Canonical decomposition (NFD): ' + (nfd !== nfc ? 'present' : 'none'),
        'Compatibility folding changes text: ' + (nfkc !== nfc ? 'yes (explicit transformation only)' : 'no'),
        'UTF-8 byte length of NFC (RFC 3629): ' + utf8Bytes];
      if (full.length) lines.push('Full-width/ideographic code points: ' + full.length + ' (first U+' + full[0].toString(16).toUpperCase().padStart(4, '0') + '); fold to ASCII before API validation.');
      lines.push('Syntax check only; does not prove identity, registration or document authenticity.');
      return { ok: true, text: lines.join('\n') };
    }
    case 'postal-code': {
      const P = CFG.postal || {};
      const formats = P.formats || [];
      const head = s.split(/[\s:：]/)[0].toUpperCase();
      let hint = '', raw = s;
      if (new RegExp(P.countryHintPattern).test(head) && formats.some((f) => f.country === head)) {
        hint = head;
        raw = s.slice(head.length).replace(/^[\s:：\-]+/, '');
      }
      if (!hint) return { ok: false, text: 'Explicit country hint required (e.g. ' + formats.map((f) => f.country + ' ' + f.example).join(', ') + '). Never infer a country from digit length alone.' };
      const r = applyCountryFormat(P, hint, raw);
      if (!r.ok) return { ok: false, text: hint + ' postal code structure FAIL (' + r.fmt.label + '). Expected canonical form like ' + r.fmt.example + '. ' + r.fmt.note };
      return { ok: true, text: hint + ' postal code structure: PASS\nCanonical: ' + r.canonical + '\n' + r.fmt.note + '\nStructure check only; does not prove the code is assigned or the address is deliverable.' };
    }
    case 'email-address': {
      const E = CFG.email || {};
      if ((E.fullWidthAt && s.includes(E.fullWidthAt)) || (E.fullWidthDot && s.includes(E.fullWidthDot))) {
        return { ok: false, text: 'Full-width ＠ or ． detected. Fold full-width characters with the unicode-normalization module before validation.' };
      }
      if (/[\u0000-\u001f\u007f]/.test(s)) return { ok: false, text: 'Control character or whitespace in email address.' };
      const at = s.indexOf('@');
      if (at < 0 || at !== s.lastIndexOf('@')) return { ok: false, text: 'Exactly one ASCII @ separator is required.' };
      const local = s.slice(0, at), domain = s.slice(at + 1);
      if (!local || !domain) return { ok: false, text: 'Both local-part and domain are required.' };
      if (local.length > E.localMaxLength) return { ok: false, text: 'Local part exceeds RFC 5322 limit of ' + E.localMaxLength + ' characters.' };
      if (domain.length > E.domainMaxLength) return { ok: false, text: 'Domain exceeds RFC 5322 limit of ' + E.domainMaxLength + ' characters.' };
      let localForm = '';
      if (E.quoteChar && local.startsWith(E.quoteChar) && local.endsWith(E.quoteChar) && local.length >= 2) {
        let valid = true;
        for (let i = 1; i < local.length - 1; i++) {
          if (local[i] === E.escapeChar) { i++; if (i >= local.length - 1) valid = false; }
          else if (local[i] === E.quoteChar) valid = false;
        }
        if (!valid) return { ok: false, text: 'Malformed RFC 5322 quoted local part (unescaped quote or trailing escape).' };
        localForm = 'quoted-string';
      } else if (new RegExp(E.atomPattern).test(local)) {
        localForm = 'dot-atom';
      } else if (Array.from(local).some((c) => c.codePointAt(0) >= 0x80)) {
        localForm = 'RFC 6531 UTF-8 local part';
      } else {
        return { ok: false, text: 'Invalid RFC 5322 local part: use dot-atom or properly quoted string.' };
      }
      const lines = ['RFC 5322 local form: ' + localForm, 'Local length: ' + local.length + ' / ' + E.localMaxLength];
      const asciiDomain = /^[\x21-\x7e]+$/.test(domain);
      let utf8 = false;
      if (!asciiDomain) {
        utf8 = true;
        lines.push('RFC 6531: non-ASCII domain requires SMTPUTF8 on both client and receiving server.');
        lines.push('Convert U-labels to punycode A-labels with the idn-punycode module before DNS or legacy SMTP.');
      } else {
        if (domain.endsWith('.')) return { ok: false, text: 'Trailing dot in mail domain is not a valid RFC 5322 domain.' };
        const labels = domain.split('.');
        if (labels.length < 2) return { ok: false, text: 'Mail domain must include at least one dot and a top-level domain.' };
        const labelRe = new RegExp(E.domainLabelPattern);
        for (const label of labels) {
          if (!label.length || label.length > E.labelMaxLength || !labelRe.test(label)) {
            return { ok: false, text: 'Invalid DNS label in mail domain: ' + label + ' (max ' + E.labelMaxLength + ', no leading/trailing hyphen).' };
          }
        }
        lines.push('ASCII domain labels: PASS (' + labels.length + ' labels, canonical ' + domain.toLowerCase() + ').');
      }
      if (localForm.startsWith('RFC 6531')) {
        utf8 = true;
        lines.push('RFC 6531: UTF-8 local part requires SMTPUTF8 capability; legacy SMTP will reject this address.');
      }
      lines.push('Canonical syntax: ' + local + '@' + (asciiDomain ? domain.toLowerCase() : domain));
      lines.push(utf8 ? 'SMTPUTF8-capable transport required; not all recipients accept UTF-8 addresses.' : 'ASCII-only address; compatible with legacy SMTP.');
      lines.push('Syntax check only; does not prove mailbox existence or domain authentication.');
      return { ok: true, text: lines.join('\n') };
    }
    case 'eori-number': {
      const E = CFG.eori || {};
      let compact = s;
      for (const ch of Array.from(E.stripChars || '')) compact = compact.split(ch).join('');
      if (E.upper) compact = compact.toUpperCase();
      const prefix = compact.slice(0, 2), body = compact.slice(2);
      if (!new RegExp(E.countryHintPattern).test(prefix)) {
        return { ok: false, text: 'EORI must start with a 2-letter issuing country/region prefix. Examples: ' +
          (E.formats || []).map((f) => f.example).concat((E.eu || {}).example || '').filter(Boolean).join(', ') + '.' };
      }
      const specific = applyCountryFormat(E, prefix, body);
      if (specific) {
        if (!specific.ok) return { ok: false, text: prefix + ' EORI structure FAIL (' + specific.fmt.label + '). Expected canonical form like ' + specific.fmt.example + '. ' + specific.fmt.note };
        return { ok: true, text: prefix + ' EORI structure: PASS\nCanonical: ' + prefix + specific.canonical + '\n' + specific.fmt.note + '\nStructure check only; does not prove registration or validity; confirm in the official HMRC or EU EORI checker.' };
      }
      const eu = E.eu || {};
      if (!(eu.countryCodes || []).includes(prefix)) {
        return { ok: false, text: 'Unsupported issuing prefix: ' + prefix + '. Expected GB/XI or one of the ' + (eu.countryCodes || []).length + ' EU member-state codes configured in the rulebook.' };
      }
      if (!new RegExp(eu.identifierPattern).test(body)) {
        return { ok: false, text: 'EU EORI identifier FAIL. Expected 1-15 alphanumeric characters after the 2-letter country code (official example ' + eu.example + ').' };
      }
      return { ok: true, text: 'EU EORI structure: PASS\nCanonical: ' + prefix + body + '\n' + eu.note + '\nStructure check only; does not prove registration or validity; confirm in the official EU EORI validation service.' };
    }
    case 'bic-swift': {
      const B = CFG.bic || {};
      let compact = s;
      for (const ch of Array.from(B.stripChars || '')) compact = compact.split(ch).join('');
      if (B.upper) compact = compact.toUpperCase();
      const baseLen = B.prefixLength + B.countryLength + B.suffixLength;
      const base = compact.slice(0, baseLen), branch = compact.slice(baseLen);
      if (branch.length !== 0 && branch.length !== B.branchLength) {
        return { ok: false, text: 'ISO 9362 BIC length invalid: expected ' + baseLen + ' characters or ' + (baseLen + B.branchLength) + ' with a branch identifier. Examples: ' + B.example + ', ' + B.branchExample + '.' };
      }
      const prefix = base.slice(0, B.prefixLength);
      const country = base.slice(B.prefixLength, B.prefixLength + B.countryLength);
      const suffix = base.slice(B.prefixLength + B.countryLength, baseLen);
      if (!new RegExp(B.prefixPattern).test(prefix)) return { ok: false, text: 'Invalid business party prefix: ' + prefix + '. Expected ' + B.prefixLength + ' alphanumeric characters.' };
      if (!new RegExp(B.countryPattern).test(country)) return { ok: false, text: 'Invalid ISO 3166-1 country code: ' + country + '. Expected ' + B.countryLength + ' alphabetic characters.' };
      if (!new RegExp(B.suffixPattern).test(suffix)) return { ok: false, text: 'Invalid business party suffix: ' + suffix + '. Expected ' + B.suffixLength + ' alphanumeric characters.' };
      if (branch && !new RegExp(B.branchPattern).test(branch)) return { ok: false, text: 'Invalid branch identifier: ' + branch + '. Expected ' + B.branchLength + ' alphanumeric characters.' };
      const lines = ['ISO 9362 / SWIFT BIC structure: PASS',
        'Business party prefix: ' + prefix,
        'ISO 3166-1 country code: ' + country,
        'Business party suffix: ' + suffix,
        'Branch identifier: ' + (branch || 'none (8-character base BIC)'),
        'Canonical: ' + compact,
        'Structure check only; does not prove BIC registration, SWIFT connectivity or payment routability.'];
      return { ok: true, text: lines.join('\n') };
    }
    case 'iban': {
      const I = CFG.iban || {};
      let compact = s;
      for (const ch of Array.from(I.stripChars || '')) compact = compact.split(ch).join('');
      if (I.upper) compact = compact.toUpperCase();
      const ccLen = I.countryCodeLength, cdLen = I.checkDigitLength;
      const cc = compact.slice(0, ccLen);
      if (!new RegExp(I.countryPattern).test(cc)) {
        return { ok: false, text: 'IBAN must start with a 2-letter ISO 3166-1 country code. Example: ' + ((I.formats || [])[0] || {}).example + '.' };
      }
      const fmt = (I.formats || []).find((f) => f.country === cc);
      if (!fmt) {
        return { ok: false, text: 'Country ' + cc + ' is not configured in this offline IBAN format table. This is an unverified country, not a proven invalid IBAN; consult the full Swift IBAN Registry.' };
      }
      if (compact.length !== fmt.length) {
        return { ok: false, text: fmt.label + ' requires ' + fmt.length + ' characters (got ' + compact.length + '). Example: ' + fmt.example + '.' };
      }
      if (!new RegExp(I.checkDigitPattern).test(compact.slice(ccLen, ccLen + cdLen))) {
        return { ok: false, text: 'IBAN check digits must be 2 numeric characters.' };
      }
      const bban = compact.slice(ccLen + cdLen);
      if (!new RegExp(fmt.bbanPattern).test(bban)) {
        return { ok: false, text: fmt.label + ' BBAN structure FAIL. Expected canonical form like ' + fmt.example + '.' };
      }
      const mod97 = (input) => mod97Digits(input, I.modulus, I.letterBase);
      const rem = mod97(bban + cc + compact.slice(ccLen, ccLen + cdLen));
      if (rem === null) return { ok: false, text: 'Invalid IBAN character: only ASCII letters and digits are allowed.' };
      const expectedNum = I.modulus + 1 - mod97(bban + cc + '0'.repeat(cdLen));
      const expected = String(expectedNum).padStart(cdLen, '0');
      const ok = rem === I.checkRemainder;
      const lines = ['ISO 13616-1 / ISO/IEC 7064 MOD 97-10: ' + (ok ? 'PASS' : 'FAIL'),
        'Country format: ' + fmt.label,
        'Canonical electronic form: ' + compact,
        'Check digits: ' + (ok ? compact.slice(ccLen, ccLen + cdLen) + ' (valid)' : compact.slice(ccLen, ccLen + cdLen) + ' (expected ' + expected + ')'),
        'Do not paste an IBAN into the BIC/SWIFT field; use the bic-swift module for BIC.',
        'Structure check only; does not prove account existence, ownership or payment routability.'];
      return { ok, text: lines.join('\n') };
    }
    case 'ein': {
      const E = CFG.ein || {};
      let compact = s;
      for (const ch of Array.from(E.stripChars || '')) compact = compact.split(ch).join('');
      if (!new RegExp(E.pattern).test(compact)) {
        return { ok: false, text: 'US IRS EIN must contain exactly ' + E.digits + ' decimal digits (canonical form ' + E.example + '). Do not enter an SSN or ITIN in the EIN field.' };
      }
      const canonical = compact.slice(0, E.prefixLength) + E.canonicalSep + compact.slice(E.prefixLength);
      return { ok: true, text: 'US IRS EIN structure: PASS\nCanonical: ' + canonical + '\n' + E.note };
    }
    case 'abn': {
      const A = CFG.abn || {};
      const weights = A.weights || [];
      if (weights.length !== A.digits) return { ok: false, text: 'ABN rulebook configuration incomplete: weight count does not match digit count.' };
      let compact = s;
      for (const ch of Array.from(A.stripChars || '')) compact = compact.split(ch).join('');
      if (!new RegExp('^\\d{' + A.digits + '}$').test(compact)) {
        return { ok: false, text: 'Australian ABN must contain exactly ' + A.digits + ' decimal digits (canonical form ' + A.example + '). Do not enter a 9-digit ACN in the ABN field.' };
      }
      let cursor = 0;
      const groups = (A.canonicalGroups || []).map((n) => {
        const part = compact.slice(cursor, cursor + n); cursor += n; return part;
      }).filter(Boolean);
      if (cursor < compact.length) groups.push(compact.slice(cursor));
      const canonical = groups.join(A.canonicalSep || '');
      const digits = Array.from(compact).map(Number);
      const sum = (ds) => ds.reduce((acc, d, i) => acc + (i === 0 ? d - A.firstDigitOffset : d) * weights[i], 0);
      const remainder = sum(digits) % A.modulus;
      if (remainder !== 0) {
        const rest = digits.slice(2).reduce((acc, d, i) => acc + d * weights[i + 2], 0);
        const expected = [];
        for (let p = 10; p < 100; p++) {
          const candidate = String(p).split('').map(Number);
          const v = (candidate[0] - A.firstDigitOffset) * weights[0] + candidate[1] * weights[1] + rest;
          if (v % A.modulus === 0) expected.push(String(p));
        }
        return { ok: false, text: 'Australian ABR mod-' + A.modulus + ' check digits: FAIL (remainder ' + remainder + '; expected leading check digits ' + expected.join(' or ') + ' for this identifier). Canonical form: ' + canonical + '.' };
      }
      return { ok: true, text: 'Australian Business Register ABN (mod-' + A.modulus + '): PASS\nCanonical: ' + canonical + '\n' + A.note };
    }
    case 'gstin': {
      const G = CFG.gstin || {};
      const charset = G.charset || '';
      const expectedLength = G.length || 0;
      let compact = s;
      for (const ch of Array.from(G.stripChars || '')) compact = compact.split(ch).join('');
      if (G.upper) compact = compact.toUpperCase();
      if (compact.length !== expectedLength) {
        return { ok: false, text: 'Indian GSTIN must contain exactly ' + expectedLength + ' characters (canonical form ' + G.example + '). Do not paste a 9-digit PAN or ACN into the GSTIN field.' };
      }
      const scLen = G.stateCodeLength, panLen = G.panLength, ecLen = G.entityCodeLength, cdLen = G.checksumLength;
      const stateCode = compact.slice(0, scLen);
      const pan = compact.slice(scLen, scLen + panLen);
      const entityCode = compact.slice(scLen + panLen, scLen + panLen + ecLen);
      const checkChar = compact.slice(expectedLength - cdLen);
      if (!new RegExp(G.stateCodePattern).test(stateCode)) return { ok: false, text: 'GSTIN state code must be ' + scLen + ' digits per CGST Rule 10.' };
      if (!new RegExp(G.panPattern).test(pan)) return { ok: false, text: 'GSTIN PAN/TAN segment must be ' + panLen + ' characters and match ' + G.panPattern + '.' };
      if (!new RegExp(G.entityCodePattern).test(entityCode)) return { ok: false, text: 'GSTIN entity code must be ' + ecLen + ' alphanumeric characters.' };
      const body = compact.slice(0, expectedLength - cdLen);
      const weights = G.weights || [];
      const modulus = G.modulus || 0;
      if (weights.length < 2 || !modulus) return { ok: false, text: 'GSTIN checksum configuration incomplete.' };
      let sum = 0;
      for (let i = 0; i < body.length; i++) {
        const val = charset.indexOf(body[i]);
        if (val < 0) return { ok: false, text: 'Invalid GSTIN character "' + body[i] + '": only characters in the configured base-' + modulus + ' alphabet are allowed.' };
        const product = val * weights[i % weights.length];
        sum += Math.floor(product / modulus) + (product % modulus);
      }
      const expected = charset[(modulus - (sum % modulus)) % modulus];
      if (checkChar !== expected) {
        return { ok: false, text: 'GSTIN mod-' + modulus + ' checksum character: FAIL (got ' + checkChar + ', expected ' + expected + ' for this body). Canonical input: ' + compact + '.' };
      }
      return { ok: true, text: 'Indian GSTIN (CGST Rule 10 + mod-' + modulus + ' checksum): PASS\nState code: ' + stateCode + '\nPAN/TAN: ' + pan + '\nEntity code: ' + entityCode + '\nChecksum character: ' + checkChar + '\nCanonical: ' + compact + '\n' + G.note };
    }
    case 'cnpj': {
      const C = CFG.cnpj || {};
      const charset = C.charset || '';
      const weights = C.weights || [];
      const modulus = C.modulus || 0;
      const expectedLen = C.length || 0;
      const baseLen = C.baseLength || 0;
      const cdLen = C.checkDigitLength || 0;
      if (weights.length !== baseLen || !modulus || !C.secondWeightPrefix) {
        return { ok: false, text: 'CNPJ rulebook configuration incomplete.' };
      }
      let compact = s;
      for (const ch of Array.from(C.stripChars || '')) compact = compact.split(ch).join('');
      if (C.upper) compact = compact.toUpperCase();
      if (compact.length !== expectedLen) {
        return { ok: false, text: 'Brazilian CNPJ must contain exactly ' + expectedLen + ' characters (' + baseLen + ' alphanumeric base + ' + cdLen + ' numeric check digits; canonical form ' + C.example + ').' };
      }
      const base = compact.slice(0, baseLen);
      const checkDigits = compact.slice(baseLen);
      const charValues = [];
      for (const ch of base) {
        if (charset.indexOf(ch) < 0) {
          return { ok: false, text: 'Invalid CNPJ base character "' + ch + '": only the configured uppercase alphanumeric charset is allowed.' };
        }
        charValues.push(ch.charCodeAt(0) - C.charValueOffset);
      }
      if (!new RegExp('^\\d{' + cdLen + '}$').test(checkDigits)) {
        return { ok: false, text: 'CNPJ check digits must be ' + cdLen + ' decimal digits.' };
      }
      const secondWeights = [C.secondWeightPrefix, ...weights];
      const calcDigit = (values, ws) => {
        const rem = values.reduce((acc, v, i) => acc + v * ws[i], 0) % modulus;
        return rem < C.zeroThreshold ? 0 : modulus - rem;
      };
      const d1 = calcDigit(charValues, weights);
      const d2 = calcDigit([...charValues, d1], secondWeights);
      const expected = String(d1) + String(d2);
      let cursor = 0;
      const canonical = (C.canonicalGroups || []).map((n, i) => {
        const part = compact.slice(cursor, cursor + n); cursor += n;
        return part + (C.separators[i] || '');
      }).join('') + compact.slice(cursor);
      if (checkDigits !== expected) {
        return { ok: false, text: 'Brazilian CNPJ dual mod-' + modulus + ' check digits: FAIL (got ' + checkDigits + ', expected ' + expected + ' for this base). Canonical form: ' + canonical + '.' };
      }
      return { ok: true, text: 'Brazilian CNPJ (dual mod-' + modulus + '): PASS\nBranch: ' + compact.slice(baseLen - C.branchDigitLength, baseLen) + '\nCanonical: ' + canonical + '\n' + C.note };
    }
    case 'corporate-number': {
      const J = CFG.corporateNumber || {};
      const expectedLen = J.length || 0;
      const modulus = J.modulus || 0;
      const prefix = J.invoicePrefix || '';
      if (J.baseLength !== expectedLen - J.checkDigitLength || !modulus) {
        return { ok: false, text: 'Japanese Corporate Number rulebook configuration incomplete.' };
      }
      let compact = s;
      for (const ch of Array.from(J.stripChars || '')) compact = compact.split(ch).join('');
      if (J.upper) compact = compact.toUpperCase();
      let hasPrefix = false;
      if (prefix && compact.startsWith(prefix)) { compact = compact.slice(prefix.length); hasPrefix = true; }
      if (compact.length !== expectedLen) {
        return { ok: false, text: 'Japanese Corporate Number / Qualified Invoice T-number must contain ' + expectedLen + ' decimal digits' + (prefix ? ' with an optional leading ' + prefix + ' invoice prefix' : '') + ' (canonical form ' + J.example + ').' };
      }
      if (!new RegExp('^\\d{' + expectedLen + '}$').test(compact)) {
        return { ok: false, text: 'Japanese Corporate Number accepts decimal digits only; a leading ' + prefix + ' invoice prefix is optional.' };
      }
      const checkDigit = Number(compact[0]);
      const base = compact.slice(1);
      if (checkDigit < J.checkDigitMin || checkDigit > J.checkDigitMax) {
        return { ok: false, text: 'Japanese Corporate Number leading check digit must be between ' + J.checkDigitMin + ' and ' + J.checkDigitMax + '.' };
      }
      let sum = 0;
      for (let i = 0; i < base.length; i++) {
        const n = base.length - i;
        sum += Number(base[i]) * (n % 2 === 1 ? J.oddWeight : J.evenWeight);
      }
      const expected = modulus - (sum % modulus);
      if (expected < J.checkDigitMin || expected > J.checkDigitMax) {
        return { ok: false, text: 'Japanese Corporate Number check digit configuration incomplete.' };
      }
      if (checkDigit !== expected) {
        return { ok: false, text: 'Japanese Corporate Number mod-' + modulus + ' check digit: FAIL (got ' + checkDigit + ', expected ' + expected + ' for base ' + base + '). Canonical invoice number: ' + prefix + expected + base + '.' };
      }
      return { ok: true, text: 'Japanese Corporate Number / Qualified Invoice T-number (mod-' + modulus + '): PASS\nCorporate Number: ' + compact + '\nQualified Invoice Registration Number: ' + prefix + compact + (hasPrefix ? '' : ' (add ' + prefix + ' prefix for qualified invoices)') + '\n' + J.note };
    }
    case 'swiss-uid': {
      const U = CFG.swissUid || {};
      const prefix = U.prefix || '';
      const weights = U.weights || [];
      const modulus = U.modulus || 0;
      if (weights.length !== U.baseDigits || U.digits !== U.baseDigits + 1 || !modulus) {
        return { ok: false, text: 'Swiss UID rulebook configuration incomplete.' };
      }
      let compact = s;
      for (const ch of Array.from(U.stripChars || '')) compact = compact.split(ch).join('');
      if (U.upper) compact = compact.toUpperCase();
      let vatSuffix = '';
      for (const suf of (U.vatSuffixes || [])) {
        if (compact.endsWith(suf)) { compact = compact.slice(0, -suf.length).trim(); vatSuffix = suf; break; }
      }
      if (prefix && !compact.startsWith(prefix)) {
        return { ok: false, text: 'Swiss UID must start with ' + prefix + ' followed by ' + U.digits + ' digits (canonical form ' + U.example + '). Do not paste a CH-... commercial-register reference number into the UID field.' };
      }
      const digits = compact.slice(prefix.length);
      if (!new RegExp('^\\d{' + U.digits + '}$').test(digits)) {
        return { ok: false, text: 'Swiss UID must contain exactly ' + U.digits + ' decimal digits after ' + prefix + ' (canonical form ' + U.example + ').' };
      }
      const base = digits.slice(0, U.baseDigits);
      const checkDigit = Number(digits[U.baseDigits]);
      let sum = 0;
      for (let i = 0; i < base.length; i++) sum += Number(base[i]) * weights[i];
      let expected = modulus - (sum % modulus);
      if (expected === modulus) expected = U.zeroCheckDigit;
      const formatDigits = (ds) => {
        let cursor = 0;
        return (U.canonicalGroups || []).map((n) => {
          const part = ds.slice(cursor, cursor + n); cursor += n; return part;
        }).filter(Boolean).join(U.canonicalSep || '');
      };
      const canonical = prefix + (U.canonicalPrefixSep || '') + formatDigits(digits);
      if (expected === U.invalidCheckDigit) {
        return { ok: false, text: 'Swiss UID mod-' + modulus + ' check digit: unissuable value ' + U.invalidCheckDigit + ' for base ' + base + '; no valid UID exists for this base.' };
      }
      if (checkDigit !== expected) {
        return { ok: false, text: 'Swiss UID mod-' + modulus + ' check digit: FAIL (got ' + checkDigit + ', expected ' + expected + ' for base ' + base + '). Canonical form with expected digit: ' + prefix + (U.canonicalPrefixSep || '') + formatDigits(base + expected) + (vatSuffix ? ' ' + vatSuffix : '') + '.' };
      }
      const lines = ['Swiss FSO UID (CHE + mod-' + modulus + ' check digit): PASS',
        'Canonical: ' + canonical + (vatSuffix ? ' ' + vatSuffix : ''),
        'VAT suffix: ' + (vatSuffix || 'none (add MWST / TVA / IVA for a Swiss VAT invoice when registered)'),
        U.note];
      return { ok: true, text: lines.join('\n') };
    }
    case 'uscc': {
      const U = CFG.uscc || {};
      const charSet = U.charSet || '';
      const weights = U.weights || [];
      const modulus = U.modulus || 0;
      if (charSet.length !== modulus || weights.length !== U.baseDigits || U.length !== U.baseDigits + 1 || !U.regionPattern) {
        return { ok: false, text: 'China USCC rulebook configuration incomplete.' };
      }
      let compact = s;
      for (const ch of Array.from(U.stripChars || '')) compact = compact.split(ch).join('');
      if (U.upper) compact = compact.toUpperCase();
      if (compact.length !== U.length) {
        return { ok: false, text: 'China USCC must contain exactly ' + U.length + ' characters from the configured ' + modulus + '-character set (canonical example ' + U.example + ').' };
      }
      for (const ch of compact) {
        if (!charSet.includes(ch)) {
          return { ok: false, text: 'China USCC contains a character outside the GB 32100-2015 set (excluding I, O, Z, S and V): ' + ch + '.' };
        }
      }
      const region = compact.slice(U.regionStart, U.regionEnd);
      if (!new RegExp(U.regionPattern).test(region)) {
        return { ok: false, text: 'China USCC administrative-division segment (positions ' + (U.regionStart + 1) + '-' + U.regionEnd + ') must be ' + (U.regionEnd - U.regionStart) + ' decimal digits per GB/T 2260.' };
      }
      const base = compact.slice(0, U.baseDigits);
      let sum = 0;
      for (let i = 0; i < U.baseDigits; i++) sum += charSet.indexOf(base[i]) * weights[i];
      let expectedVal = modulus - (sum % modulus);
      if (expectedVal === modulus) expectedVal = 0;
      const expected = charSet[expectedVal];
      const actual = compact[U.baseDigits];
      if (actual !== expected) {
        return { ok: false, text: 'China USCC GB 32100-2015 mod-' + modulus + ' check character: FAIL (got ' + actual + ', expected ' + expected + ' for base ' + base + '). Canonical value with expected check character: ' + base + expected + '.' };
      }
      return { ok: true, text: ['China USCC (GB 32100-2015 mod-' + modulus + '): PASS',
        'Canonical: ' + compact,
        'Administrative-division segment: ' + region,
        U.note].join('\n') };
    }
    case 'lei': {
      const L = CFG.lei || {};
      const modulus = L.modulus || 0;
      const letterBase = L.letterBase || 0;
      const checkLen = L.checkDigitLength || 0;
      if (L.length !== L.baseLength + checkLen || !modulus || !letterBase || !L.charsetPattern || !L.checkDigitPattern) {
        return { ok: false, text: 'ISO 17442 LEI rulebook configuration incomplete.' };
      }
      let compact = s;
      for (const ch of Array.from(L.stripChars || '')) compact = compact.split(ch).join('');
      if (L.upper) compact = compact.toUpperCase();
      if (compact.length !== L.length || !new RegExp(L.charsetPattern).test(compact)) {
        return { ok: false, text: 'ISO 17442 LEI must contain exactly ' + L.length + ' uppercase alphanumeric characters (canonical example ' + L.example + ').' };
      }
      const base = compact.slice(0, L.baseLength);
      const checkDigits = compact.slice(L.baseLength);
      if (!new RegExp(L.checkDigitPattern).test(checkDigits)) {
        return { ok: false, text: 'ISO 17442 LEI final ' + checkLen + ' characters must be numeric check digits.' };
      }
      const letterOffset = 65 - letterBase;
      let expanded = '';
      for (const ch of base) expanded += /[A-Z]/.test(ch) ? String(ch.charCodeAt(0) - letterOffset) : ch;
      const rem = mod97Digits(expanded + checkDigits, modulus, letterBase);
      if (rem === null) return { ok: false, text: 'Invalid LEI character in the expanded numeric representation.' };
      const zeroRem = mod97Digits(expanded + '0'.repeat(checkLen), modulus, letterBase);
      const expected = String((L.checkRemainder - zeroRem + modulus) % modulus).padStart(checkLen, '0');
      const ok = rem === L.checkRemainder;
      const prefixEnd = L.prefixLength || 0;
      const lines = ['ISO 17442 / ISO/IEC 7064 MOD ' + modulus + '-10: ' + (ok ? 'PASS' : 'FAIL'),
        'Canonical: ' + compact,
        'LEI Issuer (LOU) prefix: ' + compact.slice(0, prefixEnd),
        'Entity-specific segment: ' + compact.slice(prefixEnd, L.baseLength),
        'Check digits: ' + checkDigits + (ok ? ' (valid)' : ' (expected ' + expected + ')')];
      if (!ok) return { ok: false, text: lines.concat([L.note]).join('\n') };
      return { ok: true, text: lines.concat([L.note]).join('\n') };
    }
    default: return { ok: false, text: 'Unknown module: ' + id };
  }
}

// 免费/付费边界唯一分类器（2026-12-31 21:45 用户拍板）：免费只返回 OK / REVIEW + 失败类别，
// 期望校验位、规范写法、规则原文与官方来源只在全量输出（coreCheck 第四参 diag=false）中返回。
function coreFailureCategory(text) {
  const t = String(text || '');
  if (t === 'No input.') return 'EMPTY';
  if (/configuration incomplete|Unknown module|Unknown or paid module|not configured in this offline|is not configured/i.test(t)) return 'UNSUPPORTED';
  if (/must start with|Unsupported issuing prefix|country\/region prefix/i.test(t)) return 'PREFIX';
  if (/must contain exactly|must contain \d+|requires \d+ characters|length invalid|\bLength \d+|exactly \d+ (characters|digits)/i.test(t)) return 'LENGTH';
  if (/check digit|check character|checksum/i.test(t)) return 'CHECK_DIGIT';
  return 'STRUCTURE';
}

function coreCheck(CFG, id, raw, diag) {
  const out = coreCheckFull(CFG, id, raw);
  if (!diag) return out;
  if (out.ok) return { ok: true, category: 'OK', text: 'OK' };
  const category = coreFailureCategory(out.text);
  return { ok: false, category, text: 'REVIEW [' + category + ']' };
}

const SCOPE = DATASET.freeScope;
const check = (id, raw) => coreCheck(Object.assign({}, DATASET.checksum, DATASET.standards), id, raw, true);
const describe = (r) => r.ok
  ? SCOPE.okLabel + '\n' + SCOPE.okNote
  : [SCOPE.reviewLabel + ' [' + r.category + ']', (SCOPE.categories || {})[r.category] || '', SCOPE.reviewNote].join('\n');
const ids = () => DATASET.modules.map((m) => m.id);

function mcpServe() {
  let buf = '';
  const send = (obj) => process.stdout.write(JSON.stringify(obj) + '\n');
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => {
    buf += chunk;
    let idx;
    while ((idx = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, idx).trim();
      buf = buf.slice(idx + 1);
      if (!line) continue;
      let req;
      try { req = JSON.parse(line); } catch (_) { continue; }
      const id = req.id ?? null;
      const tools = [
        { name: 'list_modules', description: 'List free offline preflight modules with official standard references.', inputSchema: { type: 'object', properties: {} } },
        { name: 'check_value', description: 'Run a single-record local format check. No upload or network call.', inputSchema: { type: 'object', properties: { module: { type: 'string' }, value: { type: 'string' } }, required: ['module', 'value'] } }
      ];
      if (req.method === 'initialize') {
        send({ jsonrpc: '2.0', id, result: { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: 'io.github.Airea2026/cross-border-rulebook-free', version: DATASET.version } } });
        continue;
      }
      if (req.method === 'tools/list') { send({ jsonrpc: '2.0', id, result: { tools } }); continue; }
      if (req.method === 'tools/call') {
        const name = req.params?.name;
        const args = req.params?.arguments || {};
        let text;
        if (name === 'list_modules') text = JSON.stringify(DATASET.modules.map((m) => ({ id: m.id, title: m.title, sources: m.sources.map((s) => s.url) })), null, 2);
        else if (name === 'check_value') {
          if (!ids().includes(args.module)) text = 'Unknown or paid module: ' + args.module + '. Full dataset: ' + DATASET.upgradeUrl;
          else text = describe(check(args.module, args.value)) + '\nFull offline rulebook: ' + DATASET.upgradeUrl;
        } else text = 'Unknown tool: ' + name;
        send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text }], isError: text.startsWith('Unknown ') } });
        continue;
      }
      if (req.method === 'notifications/initialized' || id === null) continue;
      send({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found' } });
    }
  });
  process.stdin.resume();
}

const [cmd, a, b] = process.argv.slice(2);
if (cmd === 'rules') {
  console.log(JSON.stringify({ name: DATASET.name, version: DATASET.version, license: DATASET.license, rulebookUrl: DATASET.upgradeUrl, modules: DATASET.modules.map((m) => ({ id: m.id, title: m.title, sources: m.sources.map((s) => s.url) })) }, null, 2));
} else if (cmd === 'check') {
  if (!ids().includes(a)) { console.error('Unknown or paid module. Run: rules; full dataset: ' + DATASET.upgradeUrl); process.exit(2); }
  const r = check(a, b || '');
  console.log(describe(r) + '\nFull offline rulebook: ' + DATASET.upgradeUrl);
  process.exit(r.ok ? 0 : 1);
} else if (cmd === 'mcp') {
  mcpServe();
} else {
  console.log(DATASET.name + ' v' + DATASET.version + ' — offline free CLI & MCP stdio\n'
    + 'Usage:\n  rules\n  check <module> <value>\n  mcp\n'
    + 'Full dataset: ' + DATASET.upgradeUrl);
}
