# Outbound

A small competitive-intelligence tracker for one narrow lane: obesity and metabolic drugs discovered in China and licensed to partners abroad, from 2023 onward.

Live site: https://emmazhao422.github.io/outbound/

## What is on the page

- Every deal found, with stage at signing, territory, upfront and total, and a link to the page each figure was read from
- A diagram linking each Chinese licensor to its overseas partner
- Statements computed from the table (median upfront by stage, global versus regional deals, repeat buyers and sellers)
- Registered trials for the licensed assets, with a button that pulls today's status from the ClinicalTrials.gov API
- Upcoming readouts and closings the companies have put on the record
- Third-party counts of the wider China out-licensing market

## How the data was gathered

An AI research agent searched company releases, SEC and exchange filings, and trade press on 2026-11-28 and recorded what it read on each source page. A second agent then re-checked every deal against an independent source (12 matched, 9 small differences corrected or footnoted, 1 unconfirmed and flagged, 1 missing deal added). No human has reviewed the full table yet. Rows without a primary source are flagged on the site.

Update 2026-12-14 (AI work): an AI agent re-opened the primary source for the items changed that day. SiranBio and GSK was corrected to SiranBio's own release (upfront amount not stated, milestones up to US$1.005bn; the US$55m upfront is trade-press reporting only). CSPC and AstraZeneca and Rona and Roche totals are now marked as sums of parts. Gan & Lee and Menarini is labelled as a euro deal with a trade-press dollar conversion. Rona's China origin is marked to be confirmed. Corxel's SPAC financing and the Gan & Lee GRADUAL-3 readout were added from company documents. Four trial status changes come from this repository's own daily job and were not re-opened by hand. No new deal was found for 2026-12-05 to 2026-12-14. Everything else is as of 2026-11-28. No human has verified any deal yet.

## Known gaps

- China-side registrations come from a mirror site and are a selection
- The trial list is a selection, not a census
- Totals are announced ceilings, not cash paid

## Who did what

Project owner: Emma Zhao. Scope, sourcing rules, research, code and all checks so far: Claude (AI). Emma has not reviewed the deals yet; her review is planned. This is a portfolio project, not a commercial product.

## Files

- `index.html`, `style.css`, `app.js`: the page, no build step
- `data.js`: the dataset the page reads
- `scripts/check_trials.py` and `.github/workflows/daily-check.yml`: a daily job that records trial status changes in `trial_status.json`
