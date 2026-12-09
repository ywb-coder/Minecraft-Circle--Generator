# GEO Visibility Testing

## Access Status

- ChatGPT: BLOCKED for automated collection; no API credential or stable signed-in connector in this workspace.
- Gemini: BLOCKED.
- Perplexity: BLOCKED.
- Copilot: BLOCKED.

This directory supports manual collection and later CSV aggregation. A single
answer is not a stable ranking and must not be treated as one.

## Fixed Test Set

`prompts.csv` is the versioned prompt catalogue. Do not edit prompt text between
monthly runs. To add a prompt, append a new ID and keep previous results valid.

## Manual Protocol

1. Run every prompt on each platform's public/default mode.
2. Record the platform, model name if visible, country/locale, sign-in state and date.
3. Repeat every prompt three times in a new chat.
4. Record whether PixelCircle is mentioned, cited, or both.
5. Record every cited PixelCircle URL exactly.
6. Record competitors named in the answer.
7. Mark factual errors without correcting them during capture.
8. Save answers in `results/YYYY-MM-DD-<platform>.csv`.
9. Run `npm run monitor:geo`.

Do not treat a search-result snippet as an AI citation. A citation requires the
answer to display a source URL. A brand mention without a source URL is a
mention only.

## Results Template

Use `results-template.csv`. One row represents one platform, one prompt and one
repeat.

Important fields:

- `mentioned_pixelcircle`: yes/no
- `cited_pixelcircle`: yes/no
- `cited_urls`: semicolon-separated URL list
- `competitors`: semicolon-separated brand list
- `factual_accuracy`: correct / partial / incorrect / not_checked
- `factual_errors`: concrete error notes

## Aggregation

```powershell
npm run monitor:geo
```

Outputs:

- `optimization-report/monitoring/geo-latest.json`
- `optimization-report/monitoring/geo-summary.md`

## Interpretation

- Mention rate = answers mentioning PixelCircle / sampled answers.
- Citation rate = answers displaying a PixelCircle URL / sampled answers.
- Recommendation rate cannot be inferred from a mention.
- Report sample size and repeat count with every rate.
- Compare only identical prompt sets and equivalent platform modes.
