# gnome-2-hig-book

An archive of the **GNOME Human Interface Guidelines 2.2.1**, as published in the GNOME 2.32.0 HIG Book, served at [bluesabre.github.io/gnome-2-hig-book](https://bluesabre.github.io/gnome-2-hig-book/index.html).

The original HTML was downloaded from https://web.archive.org/web/20150919214932/https://developer.gnome.org/hig-book/hig-book-html-2.32.0.tar.gz and is kept unchanged in [original/](original/).

The site is now built with [Hugo](https://gohugo.io/) from Markdown. The book's text and every page URL (for example `checks-yourself.html`) are the same as in the archive.

## Layout

| Path | What it is |
|---|---|
| `content/` | One Markdown file per page, named after the original page (`_index.md` is `index.html`) |
| `data/toc.json` | Book structure: chapters, sections, labels, anchors and reading order |
| `layouts/` | Page template, navigation, shortcodes for DocBook figures, tables, notes and the like |
| `assets/css/docbook.css` | The book's original stylesheet, copied from the archived pages |
| `assets/css/site.css` | The seand.xyz look (fonts, colours, light and dark themes, the search modal), the page layout, and spacing rules for the Hugo build |
| `assets/js/search.js` | Search: the seand.xyz-style search modal, backed by a [Pagefind](https://pagefind.app/) index of the book |
| `static/` | Images and icons, at their original paths; `static/site/` holds the seand.xyz logo |
| `original/` | The archived HTML, for reference and verification; not published |
| `tools/convert.py` | The one-time converter that produced `content/` and `data/` from `original/` |
| `tools/verify.py` | Checks a build against `original/` |

`content/` is now the source of the site. Running `tools/convert.py` again regenerates `content/` and `data/` from `original/` and overwrites any edits made there.

## Building

### Using distrobox

The [distrobox](https://distrobox.it/) container installs the same Hugo version as the deploy workflow ([.github/workflows/hugo.yml](.github/workflows/hugo.yml)), plus Pagefind for search, and Python with Beautiful Soup and Chromium for the checks.

```bash
distrobox assemble create --file .distrobox/distrobox.ini
distrobox enter gnome-2-hig-book
```

The toolchain installs automatically on first entry (see [.distrobox/setup.sh](.distrobox/setup.sh)). Inside the container:

```bash
hugo server                 # preview at http://localhost:1313/gnome-2-hig-book/
hugo --gc --minify          # build into public/
python3 tools/verify.py     # compare public/ with original/
pagefind --site public      # build the search index into public/pagefind/
```

`hugo server` has no search index, so its search only offers to search seand.xyz. To preview search, build for the root of Pagefind's server:

```bash
hugo --baseURL http://localhost:1414/ && pagefind --site public --serve   # http://localhost:1414/
```

`tools/verify.py` fails if any original page or image is missing, if any page's text or inline markup differs from the archive, or if a link or `#anchor` does not resolve.

### Deploying

Every push to `main` builds, verifies, indexes for search and publishes the site through GitHub Actions. In the repository's Pages settings, the source must be **GitHub Actions**.

## Licensing

- **The book**: the text, images and original stylesheet are Copyright © 2002-2010 Calum Benson, Adam Elman, Seth Nickell, colin z robertson. They are licensed under the GNU Free Documentation License, Version 1.1 or any later version, with no Invariant Sections, no Front-Cover Texts and no Back-Cover Texts. See [COPYING](COPYING) and the [legal notice](https://bluesabre.github.io/gnome-2-hig-book/index-info.html).
- **Icons**: the social and search icons in `layouts/partials/icon.html` are from [Font Awesome Free](https://fontawesome.com) 6.7.2, Copyright 2024 Fonticons, Inc., licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **The modernization**: the Hugo configuration and templates, `assets/css/site.css`, the scripts in `tools/`, the dev container and the workflow are Copyright © 2026 Sean Davis, under the [MIT License](LICENSE-MIT).

## Modifications

Changes from the archived GNOME 2.32.0 HIG Book, made by Sean Davis in 2026:

- Converted the pages from DocBook-generated HTML to Markdown, built with Hugo. The text is unchanged.
- Moved the stylesheet from every page into one CSS file and removed the gnome.org site header, footer and scripts.
- Placed the contents sidebar beside the text rather than below it.
- Navigation: previous/next links follow the book order and always show a title, and section contents link to each section's heading.
- Restyled to match [seand.xyz](https://seand.xyz/): its header, footer, fonts and colours, with a light and a dark theme.
- Page titles end in " - GNOME HIG 2.2.1", except the home page's, which is already the book's name.
- Added a description, a canonical link, Open Graph tags and schema.org data (the book, the page and its breadcrumb trail) to every page, from `layouts/partials/metadata.html` and `[params.book]` in `hugo.toml`.
- Added search: the search button and modal of seand.xyz, over a [Pagefind](https://pagefind.app/) index of the book text. The last two results run the same search on the whole of bluesabre.github.io (the portfolio, whose search covers the book too) and on seand.xyz. A link with `?s=<words>` opens it with that search, and every page points browsers to the host-wide OpenSearch description at bluesabre.github.io/opensearch.xml, which searches the portfolio and this book.
- Added [llms.txt](https://bluesabre.github.io/gnome-2-hig-book/llms.txt), a guide to the book's pages for language models, and [llms-full.txt](https://bluesabre.github.io/gnome-2-hig-book/llms-full.txt), the whole book's text in reading order as Markdown.
