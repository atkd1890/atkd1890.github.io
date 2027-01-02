# hub: my introduction page, atkd1890.me

Project details. Since 8 Nov 2026, active. AI-assisted.

My introduction page at atkd1890.me, in VI, EN and JA. Here are the steps of every push, its commits, its deploys and the posts written about it.

## Overview

**85** commits

**26** deploys

**16** releases

**10** decisions on record

**3** workflows

**74** automated tests

## [Posts](https://atkd1890.github.io/2026/en/posts/)[2 posts`/posts`](https://atkd1890.github.io/2026/en/posts/)

26 Dec [New home page: one character centre stage, a new scene for every role](https://atkd1890.github.io/2026/en/posts/new-hub-home/)

8 Nov [Hub launch: parallax home page, three languages, light and dark](https://atkd1890.github.io/2026/en/posts/hub-launch/)

## [Decisions and lessons](https://atkd1890.github.io/2026/en/decisions/hub/)[`/decisions/hub`](https://atkd1890.github.io/2026/en/decisions/hub/)

Newest

[10 Tốn ít phút GitHub Actions hơn mà không bỏ lớp kiểm tra nào 27 Dec](https://atkd1890.github.io/2026/en/decisions/hub/#d10)[9 Theme theo hệ thống, lựa chọn giữ trong một lượt ghé 26 Dec](https://atkd1890.github.io/2026/en/decisions/hub/#d9)[8 Hub đổi sang layout Avatar, thêm ba vai, bỏ Covers 25 Dec](https://atkd1890.github.io/2026/en/decisions/hub/#d8)

Had to change

5 Dec Every Dependabot pull request merged by hand Minor and patch updates merge themselves once CI is green

25 Dec A parallax home page, one role per scroll One character centre stage, a new scene for every role

26 Dec A light or dark choice was remembered for good Kept for one visit, then the device decides again

## Design

bg

#fbfbf9 #101214

fg

#15171a #f2f3f1

muted

#5d636b #a3a9b0

line

#dedfda #2b2f33

card

#ffffff #191c1f

accent

#3d6fa5

The first code is the light theme, the second one the dark theme. Names are those the repo uses.

## Architecture

Framework **Astro** 7.5

Language **TypeScript** 6.0 **Node** 22.23

Tests **Playwright** 1.66 **axe** 4.14

Clean code **Prettier** 3.10

Share images **Satori** 0.67 **resvg** 2.6

Hosting **GitHub Actions** **Cloudflare Pages**

Made with **Claude Code** **mise**

Read from GitHub: languages, manifests and workflows of the repo.

## Code

Total commits from 8 Nov to 31 Dec: 85 0 50 100 85

8 Nov 5 Dec 31 Dec

Total commits of hub.

**PR 23** docs 28 Dec 1 commit

**PR 22** chore 28 Dec 1 commit

Straight to main 28 Dec 2 commits

**PR 21** CI 27 Dec 1 commit

**PR 20** CI 27 Dec 3 commits

Straight to main 27 Dec 1 commit

Straight to main: [New home page: a new scene for every role](https://atkd1890.github.io/2026/en/posts/new-hub-home/) 26 Dec 8 commits

Straight to main 25 Dec 1 commit

**Dec 2026** (the rest), 3 PRs 11 commits

**Nov 2026** 58 commits

**main**

Every branch is a pull request merged into main, a hollow dot is one still open, a dot on main is commits pushed straight to it. Older work is folded by month.

## Tests

**39** unit tests

**35** e2e scenarios

## Deploy pipeline

Read from the CI workflow file. If a step fails, it stops there.

every push

1. **Format** npm run format:check
2. **Type-check** npm run typecheck
3. **Unit test** npm test
4. **Build** npm run build
5. **PII scan** npm run pii
6. **E2E and axe** npm run test:e2e
7. **Lighthouse** node

checks code build measures the build blocks leaks

| Workflow, Jobs | When it runs |
| --- | --- |
| CI check, secrets, auto-merge | push, pull request |
| Monitor links | Monday 11:00 JST, by hand |
| Deploy check production | push, Monday 12:00 JST, by hand |

## Status

Deploy check

Latest: 28 Dec, 19:59, green

33 of 36 runs were green. All 3 failures were on 12 Nov and 26 Dec.

Monitor

Latest: 28 Dec, 18:21, green

8 of 8 runs were green.

CI

Latest: 28 Dec, 11:30, green

88 of 94 runs were green. All 6 failures were on 12 Nov, 13 Nov and 4 Dec.

Each cell is one run, from 8 Nov until now: green, failed, cancelled. Japan time.

## Packages just updated

27 Dec Astro 7.5.3, Playwright 1.66.1, satori 0.67.1

26 Dec 12 font packages

21 Dec satori 0.67.0

20 Dec Astro 7.5.2, Playwright 1.66.0, Prettier 3.10.3 and 3 more

13 Dec 1 package

11 updates, 39 packages since 8 Nov, from pull requests opened by Dependabot.
