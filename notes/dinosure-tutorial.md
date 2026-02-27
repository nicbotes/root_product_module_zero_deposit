# Dinosure Tutorial Notes

## Tutorial 1 – Update policy schedule wording
- Source: https://docs.rootplatform.com/docs/workbench-basics
- Change: increase claim submission window from **90 days** to **120 days** in `documents/policy-schedule.html`.
- Reminder: push via `rp push -f` after verifying in sandbox (issue policy on latest draft to test PDF).


## Tutorial 2 – Add the fence repair benefit
- Source: https://docs.rootplatform.com/docs/add-a-new-benefit
- Added fence repair selection + pricing support:
  - Implemented pricing helpers in `code/01-ratings.js` (risk + optional benefit premiums).
  - Expanded `code/02-quote-hook.js` validation/logic to include the new boolean and premium breakdown.
  - Replaced `workflows/quote-schema.json` with the Dinosure quote inputs (cover, age, cardio fitness, smoker + three optional benefits).
  - Added £10 fence repair pricing to the policy schedule + premium breakdown (`documents/policy-schedule.html`) and updated sandbox merge vars for local rendering tests.
  - Extended `workflows/claims-blocks.json` with a payout request block for the fence repair benefit.
  - Added `code/unit-tests/04-quote-hook-tests.js` to lock in the expected £83.00 premium path.
