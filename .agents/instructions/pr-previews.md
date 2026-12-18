# PR previews

Every pull request is built and published as a preview, so changes can be checked in a browser before they reach the live site.

## How it works

GitHub Pages serves the site from the **`gh-pages` branch** (Settings → Pages → Source: 'Deploy from a branch' → `gh-pages` / `(root)`). Nobody edits that branch by hand; two workflows write to it:

| Workflow | Trigger | Writes to |
| --- | --- | --- |
| [`pages.yml`](../../.github/workflows/pages.yml) | push to `main` | branch root (the live site), leaving `pr-preview/` alone |
| [`pr-preview.yml`](../../.github/workflows/pr-preview.yml) | PR opened or updated | `pr-preview/pr-<number>/` |
| [`pr-preview.yml`](../../.github/workflows/pr-preview.yml) | PR merged or closed | deletes `pr-preview/pr-<number>/` |

The preview workflow uses [`rossjrw/pr-preview-action`](https://github.com/rossjrw/pr-preview-action), which also posts a comment on the PR with the link:

```
https://moi-taiga.github.io/c-est-moi/pr-preview/pr-<number>/
```

The preview updates a minute or so after each push to the PR branch.

## Build settings

- `base` in [`astro.config.mjs`](../../astro.config.mjs) reads `BASE_PATH`, falling back to `/c-est-moi/`. The preview workflow sets it to the preview folder. Always build links from `import.meta.env.BASE_URL` (never hard-code `/c-est-moi/`), or they will break in previews.
- `PUBLIC_PR_PREVIEW=true` makes [`BaseLayout.astro`](../../src/layouts/BaseLayout.astro) add `<meta name="robots" content="noindex">` so search engines skip previews. GitHub Pages cannot send an `X-Robots-Tag` header, so the meta tag is the only option.
- [`public/.nojekyll`](../../public/.nojekyll) must stay. When Pages serves a branch it runs Jekyll first, which drops folders starting with `_`, including Astro's `_astro/` (all CSS and JS).

## Custom domain

`pages.yml` deletes `dist/CNAME` before deploying. In branch mode a `CNAME` file at the root of `gh-pages` sets the custom domain, and `c-est-moi.com` is not connected yet, so publishing it would redirect the live site to the registrar's parking page.

When the domain is connected:

1. Remove the 'Leave out CNAME' step from `pages.yml`.
2. In `astro.config.mjs`, change the `BASE_PATH` fallback to `/`, and check `site`.
3. In `pr-preview.yml`, change `BASE_PATH` to `/pr-preview/pr-${{ github.event.number }}/`.
4. Update the preview URL above.

## Limitations

- PRs from forks do not get previews, because their workflows cannot push to this repo.
- Contact-form messages sent from a preview end up in the Formspree spam inbox (see [`contact-form.md`](contact-form.md)).
- The `gh-pages` branch builds up commit history over time. This is harmless.

## Rollback

To return to the old deploy, set Settings → Pages → Source back to 'GitHub Actions' and restore the previous `pages.yml` (which used `withastro/action` and `actions/deploy-pages`) from git history.
