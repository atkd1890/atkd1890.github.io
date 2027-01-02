---
title: Building a GitHub-native portfolio when most of my work is private
date: 2026-11-12
updated: 2026-12-28
field: code
lang: en
ai_assisted: true
license: CC-BY-4.0
---

My work has gone through four eras: mobile, indie games, systems, and now AI. Yet if you open my GitHub account, you will find almost nothing. Most of the work sits in private repos, company repos, or under contracts that keep it private.

The usual portfolio is a list of public repos with a few lines each. That doesn't work for me. So the question from day one was: **how do you show what you can do when most of the evidence can't be shown?**

This site, this devlog, is the answer. This post explains how it is designed.

## Key points

- **GitHub plays every role**: the repo is the CMS, the API is the data source, Actions is the CI, Pages is the host. No server, no database.
- **Private by design**: the site shows only what is declared; private projects appear under codenames; real repo names live in a secret; every build passes a "leak guard" before it goes live.
- **Evidence in tiers**, from aggregate numbers up to real code, instead of a list of repos.
- **Built like a team**: unit tests, end-to-end tests, accessibility and performance-budget checks gate every merge. The latest numbers are on [How is this site made?](https://atkd1890.github.io/2026/en/colophon/)
- **Light**: the home page ships a few KB of JavaScript, in 3 languages, light and dark, with a search box on ⌘K.

## Four principles

Before writing any code, I settled on four principles. Every later decision traces back to them.

1. **Show only what is declared.** The site never lists repos on its own. A project appears only when it is added to a single declaration file, `showcase.yml`.
2. **Private projects get codenames.** Real repo names never appear on the site, in its code, or in CI logs.
3. **Private repos contribute numbers only.** Not a single line of code leaves a private repo.
4. **Real code is new code.** The code people can read is work that was public from the start: extracted libraries and small tools.

## Evidence in tiers

Instead of a list of repos, each project is presented at an "evidence tier", from weakest to strongest:

| Tier | Form | Reveals |
| --- | --- | --- |
| Numbers | Languages, contributions per year, a heatmap | Numbers only |
| Project cards | Codename, era, domain, role, stack, years | Approved metadata |
| Project details | Context, constraints, architecture, decisions, results in numbers | Thinking, not code |
| Excerpts | Short code rewritten to show a pattern | Skill, not IP |
| Demos | Videos, playable builds | Product, not source |
| Open source, tools | Extracted libraries, single-file HTML tools | Real code |

A freelance project for a client might stop at the card tier: domain, scale, role. A design system shared across all my repos can go as far as a full project page. Each tier reveals a little more, and I choose the tier per project.

## GitHub plays every role

The whole site runs on things GitHub already provides. There is nothing to operate.

Architecture: issues and PRs are the CMS, Actions checks and builds, the API supplies numbers, Pages serves the site

Architecture: issues and PRs are the CMS, Actions checks and builds, the API supplies numbers, Pages serves the site

- **The CMS is the repo.** A post idea is an issue. A draft is a pull request. Merging publishes. Every content change is a reviewable diff.
- **The data source is the GitHub API.** Once a day, Actions reads the numbers over GraphQL and rebuilds the site, so the home page stays current without anyone pressing a button.
- **The CI is Actions.** Every pull request has to pass every gate: formatting, types, unit tests, end-to-end tests, accessibility, the performance budget, a secret scan, and the leak guard.
- **The host is Pages**: Actions builds in a private repo and pushes only the built HTML to a public one.

The generator is [Eleventy](https://www.11ty.dev/) with Nunjucks and plain CSS. There is no UI framework; JavaScript exists only where something is interactive, and loads only on the pages that use it.

## Private by design

This is the most important part of the system. Data from private repos passes through several layers before it reaches any HTML:

reads processes build can block publishes

GitHub API **Read metadata** languages, dates, contributions showcase.yml **Attach codenames** real names live in a secret **whitelist()** keeps allowed fields only Markdown **Build** Eleventy, Mermaid, Pagefind HTML, RSS, OG images denylist in a secret **Leak guard** scans HTML, images, commit authors logs show file:line only **Deploy** on every merge and every day GitHub Pages

### Codenames, with real names in a secret

The project declaration file is committed with the site's code. If it held real repo names, it would itself be the leak. So the `repo` field accepts only two values:

```
- codename: signal-desk
  repo: '@secret' # or null. Never a real name.
  era: ai
  domain: Signal bot for personal finance
  evidence: [card, case-study]
```

The table that maps codenames to real repos lives in a GitHub secret. The schema validator rejects anything else, so a real name typed by mistake fails the build immediately.

### Read-only tokens, one per owner

To read numbers from private repos, the site needs read-only tokens. Repos in my personal account share one, which can also read files to pick up tool versions. Repos in company and client organizations get their own: it sees repo names, languages, dates, CI runs and pull requests, but **cannot open code files**. Contributions per year come from the public contribution calendar, which already counts private work as plain numbers.

That is still enough to know how many commits each project gets per day, because GitHub keeps that count itself. If a token ever leaked, the most to lose is the code in my personal account, not the source code in those organizations.

### A whitelist before any template

All API data goes through a `whitelist()` function that rebuilds the payload from allowed fields only, and every number is keyed by codename before a template sees it. An unexpected field in an API response cannot travel any further.

### The leak guard

The last layer runs on the output itself: the whole built HTML, the Markdown files a pull request changes, and even commit author metadata. It blocks:

- **private repo names**, matched as whole tokens, so an ordinary word in prose is never blocked by mistake;
- **a denylist** (employers, clients, personal contact details), matched case-insensitively and **diacritic-insensitively**, so "Nguyễn" and "nguyen" count as the same;
- **EXIF** in images, because a photo can carry GPS coordinates;
- **commit author names** that match the denylist.

The denylist lives in a secret, and when the guard blocks something it prints only the file, the line and the rule number, **never the matched value**, because logs are the easiest thing to copy somewhere else. On every CI run it also plants a "canary" string in a throwaway build to prove it still catches it.

You can try it right here, with a fake denylist:

**Blocked:** rule 1 (denylist entry), rule 2 (denylist entry).

| Rule | Kind | Fake value |
| --- | --- | --- |
| 1 | denylist entry | Acme Holdings |
| 2 | denylist entry | Nguyễn Văn A |
| 3 | denylist entry | 090-1234-5678 |
| 4 | client repo name | secret-billing-api |

Try dropping the accents, changing the case, or putting `secret-billing-api` in the middle of a sentence: the result stays the same.

## Numbers without leaking anything

The [Stats](https://atkd1890.github.io/2026/en/stats/) page shows only numbers: contributions over the last 12 months, active days, commits and deploys per day, and what runs behind the site. Every chart has a text description for screen readers.

When there is no token (for example, a pull request from a fork), the build uses a snapshot of aggregate numbers only. The site never crashes for lack of data.

## Craft

An engineer's portfolio should be built with the care of a product. A few details:

- **A design of its own**: a warm gray base, one typeface (Archivo), and 10 pastel colours. Each field and each project keeps the same colour on every page.
- **Charts drawn at build time** in HTML and SVG, so no page needs JavaScript to show them.
- **A ⌘K search box** to go anywhere, plus the `g h`, `g b`, `/` and `?` shortcuts.
- **Three languages**: Vietnamese by default, English at `/en/`, Japanese at `/ja/`. The language switch goes to the same page in the other language, even with JavaScript turned off.
- **Accessibility, checked automatically**: axe runs on the pages in light and dark, and a test reads the colour tokens to make sure every text/background pair meets WCAG AA contrast.
- **Light**: CI enforces a budget for JavaScript, CSS and HTML; going over it blocks the merge.

## Built like a team, by one person

This site exists to show that one person can cover every role, not just writing code. So every task on the roadmap is tagged with a role (design, engineering, DevOps, QA, security, marketing, PM), and each role has its own definition of done.

In practice, every change goes through a pull request and merges only when all checks are green. Every decision with lasting impact is written down as an ADR: why GitHub-native, why repo names live in a secret, why the leak guard is mandatory, why the tokens are read-only, the privacy level, and the three languages. They are all on the [Decisions](https://atkd1890.github.io/2026/en/decisions/) page.

## Working with AI

Most of the code and docs of this site were built together with Claude Code, with a clear split of roles: the agent proposes and implements, a human decides and reviews. Decisions about privacy, about what gets shown, and about tone always stay with the human.

The boundary is written down as a rule: the site never calls an AI model and holds no agent secrets. The future blog-writing agent will live in a separate private repo and will only be allowed to open pull requests, passing through exactly the same gates as every other change. Any post drafted by an agent, like this one, carries an "AI-assisted" badge at the top.

## What's next

- **Project details** for each project, following the frame of context, constraints, architecture, decisions, results and lessons.
- **A blog agent** for TILs, links and weekly build logs, each post a pull request waiting for review.
- **A benchmark series**: every new AI model builds the same small game prototype from one fixed spec and is scored against the same rubric.

To follow along, the feed is at [/en/feed.xml](https://atkd1890.github.io/2026/en/feed.xml).

