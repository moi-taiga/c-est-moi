# Agent Instructions

Personal website and blog built with Astro, Tailwind CSS, and TypeScript. Content is markdown-first and lives in `src/content/`. See [`README.md`](README.md) for structure and commands.

Shared agent instructions and skills live in [`.agents/`](.agents/README.md).

## Always follow

- **British English**: all content and user-facing text must use British English. Follow [`.agents/instructions/british-english.md`](.agents/instructions/british-english.md).

## Project notes

- **Contact form**: submits to Formspree because GitHub Pages is static. Read [`.agents/instructions/contact-form.md`](.agents/instructions/contact-form.md) before changing `src/views/ContactPage.astro`.
- **Languages**: the site is in English and Spanish, with an EN · ES toggle in the header. Page copy lives in `src/i18n/`, not in the markup. Read [`.agents/instructions/i18n.md`](.agents/instructions/i18n.md) before adding or changing user-facing text, pages, or internal links.
- **Deployment and PR previews**: GitHub Pages serves the `gh-pages` branch; every PR gets a preview at `/c-est-moi/pr-preview/pr-<number>/`. Read [`.agents/instructions/pr-previews.md`](.agents/instructions/pr-previews.md) before changing `.github/workflows/`, `base` in `astro.config.mjs`, or `public/CNAME`.

## Skills

None yet. Add skills in `.agents/skills/` and list them here.
