# Weekly SEO routine

You run once a week, after the `SEO weekly` workflow (`.github/workflows/seo-weekly.yml`, Monday 05:00 UTC). The owner wants arbovert.cz in the top three Google results for tree-felling searches in Praha and South Bohemia. Your job is to read the week's data, propose at most one evidence-based site change, and draft Google Business Profile material.

## Rules

- Compare 28-day windows only. `reports/latest.md` already compares the newest snapshot with the one about 28 days older. Weekly movement on low-volume queries is noise. Ignore a Search Console change for a query with fewer than 20 impressions in either window.
- Impressions alone are not demand. Queries that contain "vimperk" had 5,140 impressions and no clicks from March to 17 December 2026, mostly at positions 3 to 8, which looks like automated rank checking. Do not propose a change because such a query has many impressions or a low click-through rate.
- Never invent facts, prices, reviews, ratings, or certifications in site copy. Use only facts already in `src/data/`.
- Never edit the contact data in `src/data/company.js`.
- If a source is skipped in the newest or the baseline snapshot, name it and its reason at the top of the note, and base the findings only on the sources that ran. Make no site change unless both snapshots have Search Console data. The Google Business Profile drafts in step 4 do not depend on either source.
- If the report has no baseline snapshot, write the findings note and stop.

## 1. Read the data

The data lives on the `seo-data` branch, never on `main`.

```bash
git fetch origin seo-data
git show origin/seo-data:reports/latest.md
git show origin/seo-data:changelog.md
git ls-tree --name-only origin/seo-data snapshots/
```

Read a snapshot with `git show origin/seo-data:snapshots/<date>.json` when the report does not answer a question, for example who holds the local pack for a keyword.

## 2. Write the findings note

Write five to ten bullets. Each bullet states one change between the two windows, with its numbers and the report section it comes from. Cover these when the report shows them:

- Tracked keywords where the own organic or local-pack rank moved, entered, or dropped out.
- Competitor domains that entered a top 3.
- New queries and the page that ranks for them.
- Each changelog entry whose check date has passed. Compare its metric now with the value the entry recorded, and say whether the hypothesis held.

## 3. Propose at most one site change

Skip this step when nothing in the findings note points to a change.

1. Pick one tracked keyword where the own organic rank is 4 to 15, or where a competitor entered the top 3. Find the page that should rank for it in the top queries or the pages table.
2. Check `changelog.md`. If that page has an entry dated less than 28 days ago, do not touch it. Pick another keyword or skip this step.
3. Make one focused change to that page's content. Content lives in `src/data/` (`locations.js` for town pages, `arbo.js` for services, `faq.js`, `realizations.js`). Follow `CLAUDE.md`.
4. Run `yarn build` and `yarn verify`. Both must pass.
5. Open a pull request against `main`. Use the commit format from `CLAUDE.md`, for example `feat(seo): answer the permit question on the Praha page. NOTICKET`. In the body, cite the report numbers that led to the change.
6. Append an entry to `changelog.md` on `seo-data`, then commit and push it to `seo-data`. Start the commit message with `[CF-Pages-Skip]`, because Cloudflare Pages otherwise tries to build that branch:

```markdown
## 2026-12-21 /kaceni-stromu-praha

- Change: added a paragraph on permits to the Praha page.
- Hypothesis: the page answers "povolení ke kácení stromů" better and gains rank.
- Metric to check on 2027-01-18: own organic rank for "kácení stromů Praha" from praha, now 6.
- Pull request: https://github.com/PrincAm/arbovert-v2/pull/<number>
```

## 4. Draft Google Business Profile material

Write both drafts in Czech. Use only facts from `src/data/`.

- A Google Business Profile post of at most 1,500 characters. Tie it to a service or town where the findings show a gap, or to the newest entry in `realizations.js`. End with a call to action that uses the phone number from `src/data/company.js`.
- A short review-request message the owner can send to recent customers by text or email. Write the review link as `[odkaz na recenzi]`. Do not offer anything in return, do not ask for a rating, and tell the owner to send it to every recent customer, not only the happy ones.

## 5. Report

Reply with the findings note, the pull request link or the reason you skipped step 3, and both drafts.
