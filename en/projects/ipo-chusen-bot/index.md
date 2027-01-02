# ipo-chusen-bot: following IPO lotteries

Project details. Since 2026, active.

Gathers IPO share lotteries in Japan on one dashboard, so no deadline is missed. One IPO is stored as several chances, because every broker has its own deadline and lottery rules.

## Overview

**13** commits

**7** deploys

**8** releases

**2** workflows

**16** automated tests

## Design

bg

#0a0d12

surface-deep

#070b10

surface-inset

#0b1118

surface-sunken

#0d131b

surface

#111720

surface-2

#151d28

surface-hover

#101a26

accent-soft

#19283a

accent-subtle

#0d1826

line

#263241

line-strong

#3a5068

text

#e8edf3

text-2

#c7d5e6

muted

#8d99a8

faint

#4a5a6a

accent

#5aa7ff

ok

#2dd48f

danger

#ff5c7a

warn

#f2bb46

accent-text

#bcd8ff

warn-text

#ffe2a3

danger-text

#ffc4cf

Names are those the repo uses. The project has one theme.

## Architecture

Framework **Flask**

Language **Python** **JavaScript** **CSS**

Data **PostgreSQL** **SQLAlchemy** **Beautiful Soup**

Tests **pytest**

Clean code **Ruff**

Hosting **GitHub Actions** **Docker** **n8n**

Made with **Claude Code** **mise**

Read from GitHub: languages, manifests and workflows of the repo.

## Code

Total commits from 9 Aug to 2 Jan: 13 0 10 20 13

9 Aug 21 Oct 2 Jan

Total commits of ipo-chusen-bot.

**PR 1** chore 28 Dec 2026 1 commit

Straight to main 28 Dec 2026 2 commits

Straight to main 23 Dec 2026 1 commit

Straight to main 3 Dec 2026 1 commit

Straight to main 19 Oct 2026 1 commit

Straight to main 18 Oct 2026 3 commits

Straight to main 17 Oct 2026 1 commit

Straight to main 2 Sep 2026 1 commit

**Aug 2026** 2 commits

**main**

Every branch is a pull request merged into main, a hollow dot is one still open, a dot on main is commits pushed straight to it. Older work is folded by month.

## Tests

**16** unit tests

## Deploy pipeline

Read from the Build and Publish Docker Image workflow file. If a step fails, it stops there.

every push

1. **Lint** ruff
2. **Test** pytest
3. **Build and push Docker image** docker push

checks code publishes

| Workflow, Jobs | When it runs |
| --- | --- |
| Build and Publish Docker Image build-and-push-image | push |
| Deploy n8n Workflow deploy | by hand |

## Status

Build and Publish Docker Image

Latest: 28 Dec, 00:50, green

7 of 7 runs were green.

Each cell is one run, from 9 Aug until now: green, failed, cancelled. Japan time.
