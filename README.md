# Hearth Budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/bright-sparrow-21-7895/household-budget-studio/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/bright-sparrow-21-7895/household-budget-studio/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

An original household budget site built for the make.fun "Make the best household budget site"
bounty. It is a working budget, not a picture of one: record income and spending, set a monthly
limit per category, and the dashboard, charts, budget bars and tools all follow your entries.
Everything runs in the browser and entries are stored on the visitor's own device only.

The site opens with one fictional household's November 2026 as sample data — $5,810 in,
$3,754 out across twelve categories — so every screen shows a real, balanced month. The sample
can be deleted entry by entry or restored in one click.

## What's inside

- **This month** — income, spending, what's left and the savings rate; a spending donut by
  category; live budget bars; six months of income-versus-spending history.
- **Transactions** — add and delete entries, a running ledger with totals, CSV export, and a
  one-click restore of the sample month.
- **Budgets** — editable monthly limits per category with spent-so-far progress, plus a
  recurring-bills checklist with due days and paid marks.
- **Tools** — a 50 / 30 / 20 rule check computed from the live ledger, and a savings-goal
  calculator with interest that names the month you reach the goal.
- **Guide** — a short, practical budgeting guide written for the site.

## Run it

The site is plain static files under `app/` — serve that folder with any static server, or:

```sh
node serve.ts            # http://localhost:8080
```

The hand-in program (Node 22, standard library only) copies `app/` and `screenshots/` to the
output directory and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
