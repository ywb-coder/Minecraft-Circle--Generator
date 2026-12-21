# IndexNow

IndexNow is a protocol for notifying participating search engines that URLs
on a site were added, updated, or deleted, so they can schedule a recrawl
sooner instead of waiting to rediscover the change on their own. A single
submission to the shared endpoint (`https://api.indexnow.org/indexnow`) is
propagated to all participating engines, which include **Bing, Yandex, and
Naver** (among others). **Google does not participate in IndexNow** — for
Google, keep relying on the sitemap and Search Console.

A submission is a crawl hint, not an indexing guarantee: engines decide for
themselves whether and when to recrawl and index.

## Key file

Ownership is proven with a key file hosted on the site itself:

- File in this repo: `public/6a74452239b7607c1406f82b8dfdf7a4.txt`
- Deployed URL (the `keyLocation` sent with every submission):
  `https://pixelcircle.online/6a74452239b7607c1406f82b8dfdf7a4.txt`
- The file's contents are exactly the key, which is also its filename stem.

The key is a public verification token by design — anyone can fetch that URL —
so it is safe to commit. It is not a credential and grants no access.

`scripts/indexnow-submit.mjs` discovers the key from `public/` (the single
file named `<32 lowercase hex chars>.txt` whose contents equal its stem), so
there is no second copy of the key to keep in sync. To rotate the key, replace
that file with a new `<new-key>.txt` containing `<new-key>`, deploy, and the
script picks it up automatically. Keep exactly one such file in `public/`.

## Usage (post-deploy only)

Submit **after** the change is deployed and live. Submitting a URL before its
new content (or the key file) is reachable teaches engines nothing and can
fail key validation. Before the first submission, confirm the key file is
live:

```sh
curl https://pixelcircle.online/6a74452239b7607c1406f82b8dfdf7a4.txt
# -> 6a74452239b7607c1406f82b8dfdf7a4
```

### Submit changed URLs (the normal case)

Pass the URLs that actually changed in this deploy:

```sh
npm run indexnow -- https://pixelcircle.online/es/ https://pixelcircle.online/fr/
# equivalent: node scripts/indexnow-submit.mjs <url> [url...]
```

Or list them in a file, one URL per line (blank lines and `#` comments are
ignored):

```sh
npm run indexnow -- --file changed-urls.txt
```

### Preview without sending

```sh
npm run indexnow -- --dry-run https://pixelcircle.online/es/
```

This prints the exact JSON payload (`host`, `key`, `keyLocation`, `urlList`)
and sends nothing.

### Submit the whole sitemap (explicit, occasional)

```sh
npm run indexnow -- --sitemap
```

This fetches `https://pixelcircle.online/sitemap.xml` (following a sitemap
index if that is what it contains) and submits every URL in it. It only runs
when `--sitemap` is passed explicitly. Reserve it for the first submission or
a site-wide change that genuinely touched most pages — it is not the routine
post-deploy step.

## Rules

- **Submit only changed URLs** (added, updated, or deleted — deleted URLs may
  be submitted so engines recrawl and drop them).
- **Never resubmit unchanged URLs repeatedly.** It wastes the engines' crawl
  budget, earns no ranking benefit, and can lead to rate limiting
  (HTTP 429). If nothing changed, submit nothing.
- URLs must be absolute `https://pixelcircle.online/...` URLs; the script
  rejects other hosts, `http://`, fragments, credentials, and non-default
  ports before sending anything, and removes duplicates.
- At most 10,000 URLs are sent per request (the protocol limit); larger sets
  are split into sequential batches automatically.

## Responses and exit codes

- HTTP 200 — submission received.
- HTTP 202 — received, key validation still pending (normal on first use).
- HTTP 400 — malformed payload.
- HTTP 403 — key not valid: usually the key file is not deployed yet, or its
  contents do not match the submitted key.
- HTTP 422 — URLs do not belong to the host, or key/schema mismatch.
- HTTP 429 — too many requests; slow down.

Script exit codes: `0` success or dry run, `1` fetch/submission failure,
`2` usage, configuration, or URL validation error.

The script has no dependencies; it uses Node's built-in `fetch`.
