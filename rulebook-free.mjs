#!/usr/bin/env node
/**
 * Cross-Border Master Data Preflight (Free Check) v1.3.0 — generated from assets/config.js; do not edit directly.
 * Free tier: diagnostic checks (pass/fail + failure class) on date, identifier, uscc, lei, eori-number, bic-swift, iban, ein, abn, gstin, cnpj, corporate-number, swiss-uid via CLI and MCP stdio.
 * Commands: rules | check <module> <value> | mcp
 */
const DATASET = {"name":"Cross-Border Rulebook (Free Check)","version":"1.3.0","license":"MIT","licenseText":"The free quick-check page, single-record CLI checks for the designated free modules, and the limited MCP stdio server (list_modules and check_value on free modules only) may be used, modified and redistributed by anyone, including commercial evaluation, under MIT.","disclaimer":"Local format-conversion and checksum reference only. All processing runs in your browser or on your own machine with no upload or storage of personal data. Not legal, tax, compliance or identity-verification advice; a passing format check does not prove registration or identity. Verify current standard wording at the linked official sources.","checksum":{"charset":"0123456789ABCDEFGHJKLMNPQRTUWXY","weights":[1,3,9,27,19,26,16,17,20,29,25,13,8,24,10,30,28],"modulus":31,"special":{"30":"Y","31":"0"}},"standards":{"eori":{"countryHintPattern":"^[A-Za-z]{2}$","stripChars":" \t:：","upper":true,"formats":[{"country":"GB","label":"UK HMRC GB EORI (GB + 12 digits)","stripChars":" ","upper":true,"pattern":"^\\d{12}$","groupSplit":0,"canonicalSep":"","example":"GB123456789000","note":"UK EORI numbers start with GB followed by 12 digits; for VAT-registered businesses GB + VAT registration number + 000."},{"country":"XI","label":"Northern Ireland XI EORI (XI + 12 digits)","stripChars":" ","upper":true,"pattern":"^\\d{12}$","groupSplit":0,"canonicalSep":"","example":"XI123456789000","note":"HMRC maintains a database of EORI numbers starting GB and XI; XI numbers are 14 characters like GB."}],"eu":{"countryCodes":["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE"],"identifierPattern":"^[A-Za-z0-9]{1,15}$","example":"PL1234567890ABCDE","note":"European Commission: 2-letter issuing EU country code followed by an identifier unique in that country (up to 15 alphanumeric characters)."}},"bic":{"prefixLength":4,"countryLength":2,"suffixLength":2,"branchLength":3,"prefixPattern":"^[A-Za-z0-9]{4}$","countryPattern":"^[A-Za-z]{2}$","suffixPattern":"^[A-Za-z0-9]{2}$","branchPattern":"^[A-Za-z0-9]{3}$","stripChars":" -","upper":true,"example":"DEUTDEFF","branchExample":"DEUTDEFF500"},"iban":{"countryCodeLength":2,"checkDigitLength":2,"countryPattern":"^[A-Za-z]{2}$","checkDigitPattern":"^\\d{2}$","modulus":97,"checkRemainder":1,"letterBase":10,"stripChars":" -","upper":true,"maxLength":34,"formats":[{"country":"AT","label":"Austria (20)","length":20,"bbanPattern":"^\\d{16}$","example":"AT611904300234573201"},{"country":"BE","label":"Belgium (16)","length":16,"bbanPattern":"^\\d{12}$","example":"BE68539007547034"},{"country":"CH","label":"Switzerland (21)","length":21,"bbanPattern":"^\\d{5}[A-Za-z0-9]{12}$","example":"CH9300762011623852957"},{"country":"DE","label":"Germany (22)","length":22,"bbanPattern":"^\\d{18}$","example":"DE89370400440532013000"},{"country":"DK","label":"Denmark (18)","length":18,"bbanPattern":"^\\d{14}$","example":"DK5000400440116243"},{"country":"ES","label":"Spain (24)","length":24,"bbanPattern":"^\\d{20}$","example":"ES9121000418450200051332"},{"country":"FI","label":"Finland (18)","length":18,"bbanPattern":"^\\d{14}$","example":"FI2112345600000785"},{"country":"FR","label":"France (27)","length":27,"bbanPattern":"^\\d{10}[A-Za-z0-9]{11}\\d{2}$","example":"FR1420041010050500013M02606"},{"country":"GB","label":"United Kingdom (22)","length":22,"bbanPattern":"^[A-Za-z]{4}\\d{14}$","example":"GB29NWBK60161331926819"},{"country":"IE","label":"Ireland (22)","length":22,"bbanPattern":"^[A-Za-z]{4}\\d{14}$","example":"IE29AIBK93115212345678"},{"country":"IT","label":"Italy (27)","length":27,"bbanPattern":"^[A-Za-z]\\d{10}[A-Za-z0-9]{12}$","example":"IT60X0542811101000000123456"},{"country":"NL","label":"Netherlands (18)","length":18,"bbanPattern":"^[A-Za-z]{4}\\d{10}$","example":"NL91ABNA0417164300"},{"country":"NO","label":"Norway (15)","length":15,"bbanPattern":"^\\d{11}$","example":"NO9386011117947"},{"country":"PL","label":"Poland (28)","length":28,"bbanPattern":"^\\d{24}$","example":"PL61109010140000071219812874"},{"country":"PT","label":"Portugal (25)","length":25,"bbanPattern":"^\\d{21}$","example":"PT50000201231234567890154"},{"country":"SE","label":"Sweden (24)","length":24,"bbanPattern":"^\\d{20}$","example":"SE4550000000058398257466"}],"note":"ISO 13616-1 defines a 2-letter country code, 2 check digits and a country-specific BBAN; check digits follow ISO/IEC 7064 MOD 97-10. A passing MOD 97-10 check proves structure only, not account existence or payment routability."},"ein":{"digits":9,"prefixLength":2,"canonicalSep":"-","stripChars":" -","pattern":"^\\d{9}$","example":"12-3456789","note":"An EIN is a nine-digit number assigned by the IRS in the format XX-XXXXXXX, used for business tax filing and reporting. IRS does not publish a complete numeric prefix assignment table; a passing structure check does not prove issuance or TIN match."},"abn":{"digits":11,"modulus":89,"firstDigitOffset":1,"weights":[10,1,3,5,7,9,11,13,15,17,19],"canonicalGroups":[2,3,3,3],"canonicalSep":" ","stripChars":" -","example":"51 824 753 556","note":"An ABN is an 11-digit identifier issued in the Australian Business Register: a 9-digit identifier with two leading check digits derived by subtracting 1 from the first digit, applying the position weights and requiring a remainder of zero modulo 89. A passing check proves structure only, not ABN registration or GST status; confirm in ABN Lookup."},"gstin":{"length":15,"stateCodeLength":2,"panLength":10,"entityCodeLength":2,"checksumLength":1,"stripChars":" -","upper":true,"charset":"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ","modulus":36,"weights":[1,2],"stateCodePattern":"^\\d{2}$","panPattern":"^[A-Z]{5}\\d{4}[A-Z]$","entityCodePattern":"^[A-Z0-9]{2}$","example":"27AAPFU0939F1ZV","note":"CGST Rule 10 assigns 2 characters for the State code, 10 for the PAN or TAN, 2 for the entity code and 1 checksum character (15 total). The Rule does not publish the checksum arithmetic; this offline check uses the GSTN-compatible Luhn mod-36 algorithm (alternating weights 1 and 2 over the first 14 characters in base 36) to catch entry typos. A passing check proves structure and checksum only, not registration, active status or input-tax-credit eligibility; verify in the official GST portal Search Taxpayer."},"cnpj":{"length":14,"baseLength":12,"checkDigitLength":2,"branchDigitLength":4,"upper":true,"stripChars":" .-/","charset":"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ","charValueOffset":48,"modulus":11,"zeroThreshold":2,"weights":[5,4,3,2,9,8,7,6,5,4,3,2],"secondWeightPrefix":6,"canonicalGroups":[2,3,3,4,2],"separators":[".",".","/","-"],"example":"12.ABC.345/01DE-35","note":"Since July 2026 newly registered Brazilian CNPJs use 12 alphanumeric base characters plus 2 numeric check digits (existing numeric-only CNPJs remain valid). Each base character maps to ASCII code minus 48 (digits 0-9 -> 0-9, letters A-Z -> 17-42); each check digit is 11 - (weighted sum mod 11), with remainders 0 or 1 mapping to 0, using weights 2..9 right-to-left with prefix 5 for the first digit and 6 for the second. A passing check proves structure and check digits only, not registration, active status or invoice-issuer eligibility; verify in the Receita Federal CNPJ portal."},"corporateNumber":{"length":13,"baseLength":12,"checkDigitLength":1,"invoicePrefix":"T","modulus":9,"oddWeight":1,"evenWeight":2,"checkDigitMin":1,"checkDigitMax":9,"stripChars":" -","upper":true,"example":"T7000012050002","note":"A Japanese Corporate Number is 13 decimal digits: a leading check digit (1-9) followed by a 12-digit base; the Qualified Invoice Registration Number adds an uppercase T prefix. Per Article 2 of the Ministry of Finance Ordinance No. 70 of 2014, number the 12 base digits from the least significant end (n=1), use weight 1 for odd n and 2 for even n, and set the check digit to 9 - (weighted sum mod 9), yielding 1..9. A passing check proves entry consistency only, not that the number was designated by the NTA, that the issuer is registered as a Qualified Invoice Issuer, or that input tax credit is available; verify on the NTA Corporate Number Publication Site and the Qualified Invoice Issuer Publication Site."},"swissUid":{"prefix":"CHE","digits":9,"baseDigits":8,"modulus":11,"weights":[5,4,3,2,7,6,5,4],"invalidCheckDigit":10,"zeroCheckDigit":0,"canonicalGroups":[3,3,3],"canonicalSep":".","canonicalPrefixSep":"-","vatSuffixes":["MWST","TVA","IVA"],"stripChars":" .-","upper":true,"example":"CHE-115.115.753","vatExample":"CHE-115.115.753 MWST","note":"The Swiss Federal Statistical Office assigns a UID in the form CHE + 9 digits (CHE-123.456.789); a VAT-registered entity uses its UID followed by MWST / TVA / IVA. The BFS overview publishes the structure but not the check-digit arithmetic; the offline check weights the first 8 digits by [5,4,3,2,7,6,5,4] modulo 11 and sets the check digit to 11 minus the remainder (11 maps to 0; a computed 10 is never issued), cross-verified against active official UID register records. A passing check proves structure and check-digit consistency only, not that the UID was assigned or that the entity is registered for VAT; verify on uid.admin.ch."},"uscc":{"length":18,"baseDigits":17,"modulus":31,"charSet":"0123456789ABCDEFGHJKLMNPQRTUWXY","weights":[1,3,9,27,19,26,16,17,20,29,25,13,8,24,10,30,28],"regionStart":2,"regionEnd":8,"regionPattern":"^\\d{6}$","stripChars":" -","upper":true,"example":"91350100M000100Y43","note":"GB 32100-2015 clause 4 (mandatory) defines the 18-character Unified Social Credit Code using 31 characters excluding I, O, Z, S and V, with a 6-digit GB/T 2260 administrative-division segment at positions 3-8 and a mod-31 weighted check character at position 18 (C18 = 31 - MOD(SUM(Ci*Wi), 31); MOD = 0 maps to the first character of the configured set). The 2026 national-standard revision (20260042-Q-469) is changing the registration-department and institution-category tables, so this offline check deliberately does not hardcode those evolving tables. A passing check proves structure and check-digit consistency only, not legal registration or active status; verify on the National Enterprise Credit Information Publicity System or the CODS register."},"lei":{"length":20,"baseLength":18,"checkDigitLength":2,"prefixLength":4,"modulus":97,"checkRemainder":1,"letterBase":10,"stripChars":" -","upper":true,"charsetPattern":"^[A-Z0-9]{20}$","checkDigitPattern":"^\\d{2}$","example":"506700GE1G29325QX363","note":"ISO 17442 defines a 20-character uppercase alphanumeric LEI: a 4-character LEI Issuer (LOU) prefix, a 14-character entity-specific segment and 2 numeric check digits computed under ISO/IEC 7064 MOD 97-10 from the first 18 characters, with letters mapped A=10..Z=35 and the full expanded string leaving remainder 1. GLEIF CDF Q&A confirms check digits are a technical protection against manual transcription errors only and have no relation to LEI reference data. A passing check proves structure and check digits only, not that the LEI was issued or has ISSUED status; verify on the Global LEI Index."}},"upgradeUrl":"https://aiera.pocketsflow.com/cross-border-data-format-kit?utm_source=npm&utm_medium=referral&utm_campaign=cross-border-rulebook-2026-12","freeScope":{"okLabel":"OK","reviewLabel":"REVIEW","okNote":"Passes the free offline format check.","reviewNote":"Fails the free offline format check. The free tier reports only the failure class; the reference lists the failure-class definitions, official canonical examples and free-module source entries, while expected check characters for CHECK_DIGIT failures, rule text and the full toolset are in the full rulebook.","categories":{"LENGTH":"wrong length for this identifier type","STRUCTURE":"invalid character or segment structure","PREFIX":"missing or unsupported country code or prefix","CHECK_DIGIT":"check character does not match the value body","UNSUPPORTED":"country or module not covered by the free tables","EMPTY":"no value supplied"}},"modules":[{"id":"date","title":"Ambiguous date formats and ISO 8601"},{"id":"identifier","title":"Entity identifier checksum vs overseas tax IDs"},{"id":"uscc","title":"China Unified Social Credit Code (GB 32100-2015 mod-31)"},{"id":"lei","title":"LEI (ISO 17442) structure and MOD 97-10 check digits"},{"id":"eori-number","title":"EORI customs identifier structure (EU / GB / XI)"},{"id":"bic-swift","title":"BIC / SWIFT business identifier code structure"},{"id":"iban","title":"IBAN structure and MOD 97-10 check digits"},{"id":"ein","title":"US Employer Identification Number (EIN) structure"},{"id":"abn","title":"Australian Business Number (ABN) structure and mod-89 check digits"},{"id":"gstin","title":"Indian GSTIN structure and mod-36 checksum character"},{"id":"cnpj","title":"Brazilian CNPJ alphanumeric format and dual mod-11 check digits"},{"id":"corporate-number","title":"Japanese Corporate Number and Qualified Invoice T-number check digit"},{"id":"swiss-uid","title":"Swiss UID and VAT number (CHE + mod-11 check digit)"}]};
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
      if (!ok) lines.push('Canonical value with expected check character: ' + compact.slice(0, ccLen) + expected + bban + '.');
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
        const fixedCanonical = expected.length === 1 ? expected[0] + canonical.slice(2) : null;
        return { ok: false, text: 'Australian ABR mod-' + A.modulus + ' check digits: FAIL (remainder ' + remainder + '; expected leading check digits ' + expected.join(' or ') + ' for this identifier). Canonical form: ' + canonical + '.'
          + (fixedCanonical ? ' Canonical value with expected check character: ' + fixedCanonical + '.' : '') };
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
        return { ok: false, text: 'GSTIN mod-' + modulus + ' checksum character: FAIL (got ' + checkChar + ', expected ' + expected + ' for this body). Canonical input: ' + compact + '. Canonical value with expected check character: ' + compact.slice(0, -1) + expected + '.' };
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
        return { ok: false, text: 'Brazilian CNPJ dual mod-' + modulus + ' check digits: FAIL (got ' + checkDigits + ', expected ' + expected + ' for this base). Canonical form: ' + canonical + '. Canonical value with expected check character: ' + canonical.slice(0, -expected.length) + expected + '.' };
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
        { name: 'list_modules', description: 'List the modules covered by the free offline preflight.', inputSchema: { type: 'object', properties: {} } },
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
        if (name === 'list_modules') text = JSON.stringify(DATASET.modules.map((m) => ({ id: m.id, title: m.title })), null, 2);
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
  console.log(JSON.stringify({ name: DATASET.name, version: DATASET.version, license: DATASET.license, rulebookUrl: DATASET.upgradeUrl, modules: DATASET.modules.map((m) => ({ id: m.id, title: m.title })) }, null, 2));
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
