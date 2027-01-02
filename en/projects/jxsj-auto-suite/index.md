# jxsj-auto-suite: automation for the game Kiếm Thế

Project details. Since 2016, active.

Automation for the PC game Kiếm Thế, being rewritten as version 2. The decisions live in a C# app that can be tested outside the game; what runs inside is a thin layer of Lua, and the two talk through files.

## Overview

**12** commits

**3** releases

**2** workflows

**11** automated tests

## Architecture

Framework **.NET**

Language **Python** **C#** **Lua**

Tests **xUnit**

Hosting **GitHub Actions**

Made with **Claude Code** **mise**

Read from GitHub: languages, manifests and workflows of the repo.

## Code

Total commits from 22 Dec to 2 Jan: 12 0 10 20 12

22 Dec 28 Dec 2 Jan

Total commits of jxsj-auto-suite.

Straight to main 28 Dec 2026 2 commits

Straight to main 23 Dec 2026 3 commits

Straight to main 22 Dec 2026 7 commits

Straight to main 5 Aug 2018 1 commit

Straight to main 1 Mar 2017 1 commit

Straight to main 9 Feb 2017 1 commit

Straight to main 16 Jan 2017 1 commit

Straight to main 26 Jul 2016 1 commit

**main**

Every branch is a pull request merged into main, a hollow dot is one still open, a dot on main is commits pushed straight to it. Older work is folded by month.

## Tests

**11** unit tests

## Deploy pipeline

Read from the CI workflow file. If a step fails, it stops there.

every push

1. **Build solution** dotnet build
2. **Run unit tests** dotnet test

checks code build

| Workflow, Jobs | When it runs |
| --- | --- |
| CI dotnet, lua-and-schemas | push, pull request |
| Release Windows Bundle build-release | tag v*, by hand |

## Status

CI

Latest: 28 Dec, 01:31, green

9 of 9 runs were green.

Each cell is one run, from 22 Dec until now: green, failed, cancelled. Japan time.
