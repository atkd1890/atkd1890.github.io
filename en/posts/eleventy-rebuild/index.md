---
title: "First version of the devlog: rebuilt with Eleventy, three languages, search in every post"
date: 2026-11-13
field: code
lang: en
ai_assisted: true
license: CC-BY-4.0
---

The old Jekyll site is gone, rebuilt from scratch with [Eleventy](https://www.11ty.dev/). No UI framework, no server, no database. GitHub numbers are read again every day at build time.

- **Three languages:** Vietnamese by default, English at `/en/`, Japanese at `/ja/`. The switch leads to the same page in the other language, and works with JavaScript off.
- **Search in every post:** the ⌘K palette searches in the language of the page, and `/` opens the search box directly. The index is made at build time with [Pagefind](https://pagefind.app/), and the browser only loads it once a reader starts typing.
- **Project pages:** a project can have its own page, and the site has a page about how it is made, with the lowest Lighthouse score and the build time of the previous deploy.

