# kaitori-arb-bot: shop prices against buyback prices

Project details. Since 2026, active.

A bot that compares online shop prices with buyback prices in Japan by JAN code, takes off points, adds shipping, and reports over Telegram when the profit is enough. The flow runs end to end, but most price sources still return made-up test numbers.

## Overview

**10** commits

**4** deploys

**7** releases

**2** workflows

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

Hosting **GitHub Actions** **Docker** **n8n**

Made with **Claude Code** **mise**

Read from GitHub: languages, manifests and workflows of the repo.

## Code

Total commits from 8 Aug to 2 Jan: 10 0 5 10 10

8 Aug 21 Oct 2 Jan

Total commits of kaitori-arb-bot.

**PR 1** chore 28 Dec 2026 1 commit

Straight to main 28 Dec 2026 2 commits

Straight to main 23 Dec 2026 1 commit

Straight to main 3 Dec 2026 1 commit

Straight to main 19 Oct 2026 1 commit

Straight to main 17 Oct 2026 1 commit

Straight to main 9 Aug 2026 2 commits

Straight to main 8 Aug 2026 1 commit

**main**

Every branch is a pull request merged into main, a hollow dot is one still open, a dot on main is commits pushed straight to it. Older work is folded by month.

## Deploy pipeline

Read from the Build and Publish Docker Image workflow file. If a step fails, it stops there.

every push

1. **Build and push Docker image** docker push

publishes

| Workflow, Jobs | When it runs |
| --- | --- |
| Build and Publish Docker Image build-and-push-image | push |
| Deploy n8n Workflow deploy | by hand |

## Status

Build and Publish Docker Image

Latest: 28 Dec, 00:50, green

4 of 4 runs were green.

Each cell is one run, from 8 Aug until now: green, failed, cancelled. Japan time.
