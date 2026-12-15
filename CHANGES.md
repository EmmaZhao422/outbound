# Changes

Written by an AI agent (Claude). No human has verified any deal yet.

## 2026-12-14

Legend: ✓ = the AI agent re-opened the primary source on 2026-12-14. ⚠ = not verified at a primary source that day.

| Where | Change | Status | Source |
|---|---|---|---|
| D18 SiranBio → GSK | Correction. `upfront_usd_m` 55 → null, `milestones_usd_m` 1000 → 1005, `total_usd_m` 1055 → null, `total_is_calculated` true → false. SiranBio's release states an upfront fee without an amount and milestones of up to US$1.005bn. The US$55m upfront is reported by trade press, not confirmed by the companies. Main source link now points to the release. | ✓ | https://www.siranbio.com/en/news/html/?38.html |
| D16 CSPC → AstraZeneca | `total_is_calculated` false → true (the HKEX announcement lists US$1.2bn, up to US$3.5bn and up to US$13.8bn, no single total). Note added: upfront received May 2026, US$25m milestone received July 2026, US$840m of the upfront recognised as licence fee income in the nine months to 30 September 2026. | ✓ CSPC announcements. ⚠ AstraZeneca's release was not re-opened (the site refused the automated request). | https://doc.irasia.com/listco/hk/cspc/announcement/a260130.pdf and https://doc.irasia.com/listco/hk/cspc/interim/2026/int3q.pdf |
| D19 Gan & Lee → Menarini | Labelled as a euro deal (`original_currency`, `usd_conversion`): €62m upfront, up to €664m milestones, up to €726m in total. Dollar figures are a trade-press conversion. Main source link now points to the joint release. | ✓ euro terms. ⚠ the 2026-08-10 filing date (exchange filing not opened). | https://www.webdisclosure.com/press-release/etr-gan-lee-and-menarini-group-partner-to-advance-bofanglutide-in-europe-CYgnc7W3RdO |
| D21 Rona → Roche | `total_is_calculated` false → true. New flag `origin_confirmed: false`, shown as "China origin to be confirmed". Main source link now points to Rona's release. | ✓ terms. ⚠ origin (release datelined Santa Barbara, Calif.; company website lists a Shanghai address; no page says where the candidate was discovered). ⚠ stage (release says "investigational" only). | https://www.prnewswire.com/news-releases/rona-therapeutics-enters-into-global-license-agreement-with-roche-for-alk7-targeting-rnai-therapy-for-obesity-and-metabolic-diseases-302905730.html |
| D07 Vincentage → Corxel | Note added: business combination agreement with Amanat Acquisition Corp signed 2026-10-25, closing expected first half of 2027. About US$300m is the PIPE alone; about US$377m is total expected gross proceeds (PIPE plus about US$75m in the SPAC trust, before costs, assuming no redemptions). Licence terms unchanged. | ✓ | SEC: Exhibit 99.1 of 2026-10-26 and Rule 425 presentation of 2026-11-09 |
| Catalysts | Added: Gan & Lee GRADUAL-3 readout (2026-11-04). Added: Corxel global Phase 3 start and SPAC closing (1H 2027). 9 → 11 rows. | ✓ | Gan & Lee release on PR Newswire; Corxel Rule 425 presentation |
| Trials | Status updated for NCT07670884 and NCT06974851 (D03), NCT07896265 and NCT07685808 (D10). | ⚠ taken from this repository's daily job (`trial_status.json`); not re-opened by hand. | `trial_status.json` |
| Page | Shows every extra source link (was limited to two). Method text now separates the first pass (2026-11-28) from the 2026-12-14 re-verification. | | |

Counts: deals 23 → 23, trials 50 → 50, catalysts 9 → 11.

### New deals, 2026-12-05 to 2026-12-14

None found in scope. Searched company releases, SEC, exchange announcements and trade press.

Looked at and left out:

- CSPC and AstraZeneca siRNA collaboration (July 2026): renal diseases, outside obesity and metabolic scope, and outside the search window.
- Biogen and METiS TechBio (2026-11-30): muscle-targeted lipid nanoparticles, not an obesity asset.
- Zhongmou ZM-02 (reported 2026-12-08): eye gene therapy.
- First oral GLP-1 for weight loss on sale in China (December 2026): an Eli Lilly product, not discovered in China.

### Still open

- D12 Gan & Lee → Productos Científicos: no primary source found; stays flagged.
- D19: the 10 August 2026 exchange filing has not been opened.
- D20 Hengrui → Novo Nordisk: no closing announcement found; the "Q4 2026" closing row is unchanged.
- D21: whether Rona's candidate counts as discovered in China.
