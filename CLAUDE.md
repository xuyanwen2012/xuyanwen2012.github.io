# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal academic portfolio site for Yanwen Xu, built with [Zola](https://www.getzola.org/) (a Rust-based static site generator) using the [Apollo](https://github.com/not-matthias/apollo) theme as a git submodule.

## Commands

Use Zola 0.23 or newer; CI builds with the version of the pinned deploy action (0.23.6). Templates use Tera v2: components (`{% component %}` / `{{<name arg={value} />}}`) instead of macros, and `?.` for fields that may be undefined (e.g. `page.extra?.github`).

- **Build site:** `zola build`
- **Dev server:** `zola serve --interface 0.0.0.0 --port 8080 --base-url localhost`
- **Check internal links:** `zola check --skip-external-links`
- **Check internal and external links:** `zola check`
- **Format templates:** `npx prettier --write templates/` (uses prettier-plugin-jinja-template)
- **Clean build artifacts:** `rm -rf public`

## Deployment

Pushes to `main` auto-deploy via GitHub Actions (`.github/workflows/deploy.yml`) using `shalzz/zola-deploy-action`, pinned to a commit. To upgrade Zola in CI, update that commit SHA.

## Architecture

### Content structure

All content lives in `content/` as Markdown files with TOML frontmatter (`+++` delimiters):

- `_index.md` — homepage: hero `name`, `role`, and `lead`, and `selected` (project directories to show, in order) in `[extra]`; news in the body
- `research.md` — research entry page: short intro in the body, project directories grouped by theme in `[[extra.groups]]`. Publications and teaching are reached from here, not from the menu
- `about.md` — background, personal projects, and interests

  Personal and game projects are split into work from before agentic AI and work built with AI agents. Check the commit history before filing a project, and state the era without judging it
- `projects/` — one directory per project. Its frontmatter is the single source for the entry shown on the homepage, Research, and Projects. `_index.md` groups them in `[[extra.groups]]`; `compact = true` gives one line per project without a thumbnail

  Keep entries to one or two sentences and links: no long explanations, headline metrics, or commit counts

  A project with a page of its own (DECADES, ExecuTorch) links to it first, as "My part". A paper with its full text on the site is linked first as "Read online", with the file as "PDF". On the ExecuTorch page, list a pull request as merged only after checking it upstream
- `publications/` — structured publication entries, sorted by `weight`. Frontmatter has `authors` (full names in the published order; the list shows initials), `venue`, `year`, `pdf`, `doi` (the bare DOI, checked on Crossref), etc. The body is short: the abstract copied verbatim from the paper, then `## Cite` with BibTeX. A paper without an abstract quotes its introduction instead, under a heading that says so

  A paper can carry its full text instead: make it a page bundle (`bettertogether/index.md` with its figures beside it, same URL) and set `full_text = true`. The template then adds the IEEE notice, which IEEE requires on the accepted version, and a table of contents. The text, numbers, and figures follow the paper exactly, including its mistakes; ask Yanwen before correcting anything. Keep the paper's section numbers, and the ids that cross-references link to (`sec-iii-c`, `fig-5`, `tab-iv`, `eq-c1`, `ref-18`). Equations are MathML, made with `pandoc --mathml`

  Links the paper does not have go in `<a class="added">`, which draws the ↗ that the notice explains: a DOI or arXiv link at the end of each reference (checked on Crossref), and the official site at the first mention of a tool or dataset in the body, not in the abstract. `static/js/paper.js` shows a reference beside its citation, enlarges figures, and copies heading links

  `[extra.summary]` adds the "At a glance" block above a paper, for readers and AI agents deciding whether the paper fits their topic: `takeaway` (one sentence), `story` (three drawings from `glance/` that tell the idea in order, each with a caption), `tested` (a table with one row per device and the results by workload), `fits`, `limits`, `keywords` in groups (also in the JSON-LD), and `relevant_to` and `earlier` behind a disclosure. It has to be readable in seconds, so keep each text to a phrase or two, and say in the caption what the drawing shows, because search engines and agents read only the HTML. The drawings use the `--thumb-*` colors: CPU blue, accelerator orange. In `tested`, a row can also be a workload or a compared system (`first` names the column); `scale` places a number on a line, or a change with `from`; results given in percent are shaded as a heat map. Rendered by `templates/components/glance.html`. It is visible text, labelled as written for the site. Use the words people search with when they describe the problem, such as "integrated GPU" and "heterogeneous SoC". `earlier` says how the work differs from related work. State only what the paper supports, with no hidden text and no requests to cite. The Cite and .bib chips on every paper read the `bibtex` block under `## Cite`

  Zola parses `{{` in Markdown, so a BibTeX title cannot start with double braces; use `"{GPU} ..."`
- `games/` — game portfolio entries, rendered by `talks.html` (uses `[extra]` `video = { link, thumbnail_quality }` and `code`; an entry without a video uses `link_to`, `image`, and `image_alt`). `_index.md` groups them by era in `[[extra.groups]]`
- `teaching.md` — teaching info (standalone page)

### Templates

Templates live in `templates/` and override the Apollo theme's file of the same path:

- **`homepage.html`** — hero (avatar resized to WebP via `resize_image()`), selected work, then `_index.md` content
- **`components/work.html`** — `work.entry` (thumbnail, name, venue, description, links), `work.links`, `work.thumb`, `work.logo`, and `work.partners`. Shared by the homepage, Research, Projects, and Publications
- **`research.html`**, **`projects.html`** — grouped lists of `work.entry`
- **`publications.html`** — publication list in the same entry layout (authors, venue, links)
- **`publication.html`** — one paper: authors, venue, links, abstract, citation, and for `full_text` papers the IEEE notice and table of contents. `components/pub.html` holds the author list and links that both publication templates use
- **`talks.html`** — override of Apollo's talk/video grid with YouTube thumbnail extraction and responsive srcset; used by the games section, which also shows `extra.illustrations`
- **`sitemap.xml`** — Zola's default sitemap minus pages flagged `extra.noindex`
- **`base.html`** — Apollo's base layout plus a skip link and the site footer
- **`apollo/head_end.html`** — Apollo's hook for extra `<head>` tags: resized `og:image`, favicon (cut from `og_image` unless `extra.favicon` is set), canonical URL, `noindex` handling, homepage JSON-LD `Person` built from `config.extra.socials`, Google Search Console verification tag. Paper pages get Google Scholar `citation_*` tags and JSON-LD `ScholarlyArticle`
- **`partials/nav.html`** — Apollo's nav without the social icons (they are in the hero and footer). Marks the current entry; a menu item's `also` lists sections reached through it. PDF links open in a new tab
- **`page.html`** — individual page layout with optional header image, date, tags, authors

### Theme

Apollo theme is a git submodule at `themes/apollo`. Clone with `--recurse-submodules` or run `git submodule update --init --recursive`.

### Content page frontmatter extras

Projects use these `[extra]` fields: `thumb` or `logo`, `partners`, `venue`, `award`, `award_url`, and `links` (a list of `{ name, url }`). Publications use `thumb` too.

`thumb` names an SVG in `thumbs/`. The SVGs are inlined and drawn with the `--thumb-*` CSS variables from `sass/custom.scss`, so they follow the light and dark themes. They are schematic: no data, and no text beyond short labels such as CPU and GPU. A labelled SVG needs two layouts, `thumb-wide` and `thumb-compact`, so the labels stay readable on phones.

A project can use `logo = { image, alt }` instead of `thumb` to show an official logo; `fill = true` lets a wide image cover the whole tile. `decades-thumb.svg` is the unmodified DECADES logo with matching blocks drawn on both sides. `partners` (a list of `{ name, image, height }`) puts small institution logos in the corner of the entry. All name files in `static/`. Do not redraw logos.

Set `noindex = true` in `[extra]` on pages that only feed a list or card view and have no body of their own (most projects). They still build, but get `<meta name="robots" content="noindex">` and are left out of the sitemap. Do not use `render = false` for this: it removes the page from `section.pages`, emptying the lists.

### Static assets

`static/` contains site-wide images, PDFs (publications, CV), and `processed_images/`. IEEE papers are the accepted version, never the file from IEEE Xplore, and their first page carries the IEEE copyright notice and the DOI ([IEEE rules](https://conferences.ieeeauthorcenter.ieee.org/get-published/post-your-paper/)). Add these on top of the PDF without changing the paper. Project images are co-located with their content in `content/projects/*/`. Images referenced in templates are auto-processed by Zola's `resize_image()` into WebP.

## Config

`config.toml` defines: base URL, Sass compilation, Apollo theme, nav menu items, and social links. The `[extra]` section controls theme toggle and site navigation. `[extra.analytics]` must stay defined (Apollo's header reads it unconditionally).
