# devlog: a site that shows my work without exposing anyone else’s

Project details. Since 12 Nov 2026, active. AI-assisted.

How the site you are reading is made: design, tools, decisions, deploy pipeline and tests.

## Overview

**5.7 KB** JavaScript on the home page

**under 11 KB** CSS after compression

**9** steps in every deploy

**23** decisions on record

**4** workflows

**3** languages

## [Posts](https://atkd1890.github.io/2026/en/posts/)[2 posts`/posts`](https://atkd1890.github.io/2026/en/posts/)

13 Nov [First version of the devlog: rebuilt with Eleventy, three languages, search in every post](https://atkd1890.github.io/2026/en/posts/eleventy-rebuild/)

12 Nov [Building a GitHub-native portfolio when most of my work is private](https://atkd1890.github.io/2026/en/posts/github-native-portfolio/)

## [Decisions and lessons](https://atkd1890.github.io/2026/en/decisions/devlog/)[`/decisions/devlog`](https://atkd1890.github.io/2026/en/decisions/devlog/)

The agent proposes and builds, a human decides and reviews. Every big choice is written down with the price it carries.

Newest

[25 Project status and git tree read from GitHub 27 Dec](https://atkd1890.github.io/2026/en/decisions/devlog/#d25)[24 Commits and pull requests are read once a week, for three jobs 27 Dec](https://atkd1890.github.io/2026/en/decisions/devlog/#d24)[23 Fewer GitHub Actions minutes, every check kept 27 Dec](https://atkd1890.github.io/2026/en/decisions/devlog/#d23)

Had to change

4 Dec Public repo, the code was part of the show Private repo, only the built site is public

5 Dec Every commit had to use a noreply email Only the author name is checked, since the repo is private

5 Dec Waiting for GitHub’s built-in auto-merge A workflow of its own waits for CI, then merges

## Design

Code

#d0c2fe #c8baf6

Design

#f8be97 #f0b68f

Game

#fdb8b4 #f7afab

Produce

#e7baed #dfb2e5

Writing

#e0cb8b #d8c384

Manga

#f8b6d4 #efaecc

Film

#a6d1fd #9ac9fa

Automation

#9bdeb9 #93d6b1

Video

#86dde7 #7ed4de

Shop

#bfd699 #b7ce92

Background

#f1f0ed #202022

Text

#29292b #e9e7e2

Muted text

#62615e #a6a49f

Lines

#d4d2cd #3c3c3f

Soft fill

#e5e3df #2b2b2e

The first code is the light theme, the second one the dark theme. Each field keeps one colour on every page.

Archivo, one typeface for the whole site

40 1771 commits

24 New home page

18 Body text, line height 1.5

15 Notes, labels, dates

Four pieces used everywhere

Code a label, always with text one square, one commit a node on a git branch a chip pin, hollow means empty

## Architecture

Eleventy builds static pages, and plain CSS only reads colours and sizes from the Design section above. The site calls no AI model at run time. Posts drafted by an agent are labelled AI-assisted.

Framework **Eleventy** 3.2

Language **TypeScript** 7.1 **Node** 22.23

Tests **Playwright** 1.66 **axe** 4.14 **Lighthouse** 13.9

Clean code **Prettier** 3.10 **ESLint** 10.17 **Stylelint** 18.3 **html-validate** 11.30

Diagrams, search **Mermaid** 12.4 **Pagefind** 1.6

Share images **Playwright** 1.66

Hosting **GitHub Actions** **GitHub Pages**

Made with **Claude Code** **mise**

Read from GitHub: languages, manifests and workflows of the repo.

## Code

Total commits from 12 Nov to 31 Dec: 81 0 50 100 81

12 Nov 7 Dec 31 Dec

Total commits of devlog.

Straight to main 31 Dec 1 commit

**PR 74** docs 28 Dec 1 commit

**PR 73** fix 28 Dec 1 commit

**PR 70** chore 28 Dec 1 commit

**PR 69** docs 28 Dec 1 commit

**PR 68** fix 28 Dec 1 commit

**PR 67** feature 28 Dec 13 commits

**PR 65** feature 28 Dec 1 commit

**Dec 2026** (the rest), 22 PRs 96 commits

**Nov 2026**, 18 PRs 60 commits

**main**

Every branch is a pull request merged into main, a hollow dot is one still open, a dot on main is commits pushed straight to it. Older work is folded by month.

## Tests

**196** unit tests

**53** e2e scenarios

**≥ 95** Lighthouse score, anything lower fails

## Deploy pipeline

Read from the Deploy workflow file. If a step fails, it stops there.

push to main, daily

1. **check** npm run check
2. **Build** npm run build
3. **check-data** node scripts/check-data.js
4. **og** npm run og
5. **budget** npm run budget
6. **Yearly snapshots** snapshots branch
7. **Leak guard** node scripts/leak-guard.js
8. **Publish** atkd1890.github.io
9. **Live site** node scripts/check-live.js

GitHub Pages

checks code build adds files measures the build blocks leaks publishes

| Workflow, Jobs | When it runs |
| --- | --- |
| CI check, gitleaks, auto-merge | pull request |
| Deploy gitleaks, build | push, daily, by hand |
| Monitor links | Monday 09:41 JST, by hand |
| Snapshot snapshot | every 31 Dec, 12:00 JST, by hand |

## Status

Deploy

Latest: 31 Dec, 10:43, green

97 of 100 runs were green, 2 cancelled. All 1 failures were on 28 Dec.

CI

Latest: 31 Dec, 09:08, green

89 of 100 runs were green, 3 cancelled. 8 failures, the last one on 27 Dec.

Monitor

Latest: 28 Dec, 16:21, green

92 of 96 runs were green. All 4 failures were on 13 Nov and 14 Nov.

Snapshot

Latest: 27 Dec, 22:11, green

1 of 1 runs were green.

Each cell is one run, from 12 Nov until now: green, failed, cancelled. Japan time.

## Packages just updated

31 Dec 1 package

28 Dec Eleventy 3.2.0

27 Dec Stylelint 18.3.0 and 1 more

25 Dec Playwright 1.66.1, html-validate 11.30.0, Lighthouse 13.9.1 and 2 more

23 Dec 1 package

17 updates, 44 packages since 8 Nov, from pull requests opened by Dependabot.
