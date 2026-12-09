# SEO Monitoring

## Current Access

- Google Analytics 4: historical CSV exports exist under `docs/ga/`.
- Google Search Console: historical GSC aggregate/integration exports exist under `docs/gsc/` and `optimization-report/analytics/`.
- Search Console API: BLOCKED, no authorized service account/token in this workspace.
- Bing Webmaster Tools: BLOCKED, no API key or export in this workspace.
- CrUX / PageSpeed field data: BLOCKED.

## Data Folders

- `monitoring/seo/templates/`: normalized headers for GSC and GA4 imports.
- `monitoring/seo/imports/`: put new normalized CSV exports here.
- `monitoring/seo/baseline/`: frozen pre-change observations.

Do not edit a frozen baseline. Add new files with the export date in the filename.

## Normalized GSC CSV

Use `templates/gsc-normalized.csv`.

Required fields:

- `report`: `query`, `page`, or `query_page`.
- `date`: ISO date.
- `clicks`
- `impressions`
- `position`

Optional:

- `query`
- `page`
- `country`
- `language`
- `device`
- `ctr`
- `basis`
- `source`

## Normalized GA4 CSV

Use `templates/ga4-organic.csv`.

One row per date/page/country/language:

- `date`
- `page`
- `country`
- `language`
- `sessions`
- `engaged_sessions`
- `engagement_time_seconds`
- `source`

## Commands

```powershell
npm run monitor:seo -- --baseline
npm run monitor:seo
```

Outputs:

- `optimization-report/monitoring/seo-latest.json`
- `optimization-report/monitoring/weekly-summary.md`

## Cadence

- Daily: export or append the previous day's GSC rows when API access is unavailable.
- Weekly: run the monitor after importing the newest export.
- Do not compare partial weeks with full weeks without labeling the difference.
- Preserve at least one pre-change baseline for pages in `observation-pages.csv`.

## Attribution Rule

Changes that ship in one week cannot be credited from the next week's movement alone. Use:

1. seven-day pre-change baseline;
2. four complete post-change weeks;
3. same query/page/country/device grain;
4. seasonality or release-event notes;
5. no causal claim when data coverage is incomplete.
