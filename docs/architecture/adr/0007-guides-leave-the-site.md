# 0007 — The interactive guides leave the site

Date: 2026-12-22
Status: accepted

## Context

ADR 0005 gave the interactive guides a home at `/guias/`, reached through a
konami-code "secret level", and ADR 0006 split them into the Almanaque 1001 and
Polyglot collections. Five months later the guides are the largest system in
the repository: 15 artifacts and 428 files under `public/guias/`, their own
layout, a build step that stamps their assets, a snippet runner with per-language
doctests, a render check, and two experts on the panel who exist only for them.

They are a different product from the blog. A blog post is narrative and
opinion; a guide is reference material that is re-consulted, versioned per
runtime and verified against it. Housing both made the blog's toolchain, docs
and panel carry the weight of the guides, and gave the guides a home they could
only be found in by accident.

## Decision

The guides, their collections and the konami-code entrance are removed from
notdefined.dev. They move to a separate home, not yet chosen. The last commit
that holds them intact is kept on the `backup/guias-2026-12-22` branch.

Removed with them: `src/pages/guias/`, `RealmLayout.astro`, `src/data/guias.ts`,
the konami handler and footer hint in `BaseLayout.astro`, the scripts that only
served the guides (`stamp-guias`, `check-guias`, `verify-snippets`,
`check-render`, `scripts/lib/`), `docs/guias/`, `docs/vision/guias.md`, design
Prompts 7 and 8, and experts S13 and S14.

## Consequences

- `/guias/` and every `/guias/<slug>/` URL return 404 until the new home exists
  and the old paths are redirected to it.
- The build is back to a plain `astro build`, with no runtimes or browser to
  install for guide checks.
- ADRs 0005 and 0006 stay as the record of how the guides were built; their
  decisions now apply wherever the guides land, not here.
