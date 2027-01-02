# Decisions of devlog

Every big choice is written down when it is made, then read again later to see if it still holds.

## Context

My work went through four stages: mobile, indie games, systems, and now AI. But open my GitHub account and you will see almost nothing. Most of the work sits in private repos, company repos, or under contracts that do not allow publishing.

## Constraints

- Names of clients and their repos must not appear anywhere, not even in CI logs
- No server or database to look after
- One person does every job, from design to operations
- Agents may write posts but never hold the site’s secrets

## What changed what

Decision 13 changed decision 5; Decision 15 changed decision 5; Decision 14 changed decision 6; Decision 15 changed decision 7; Decision 12 changed decision 10; Decision 20 changed decision 14

[5](#d5)[6](#d6)[7](#d7)[8](#d8)[9](#d9)[10](#d10)[12](#d12)[13](#d13)[14](#d14)[15](#d15)[16](#d16)[17](#d17)[18](#d18)[19](#d19)[20](#d20)[21](#d21)[22](#d22)[23](#d23)[24](#d24)[25](#d25)

in use 15 changed 7 replaced 1 changes builds on

## All decisions

25 Project status and git tree read from GitHub 27 Dec Not reviewed

Context

Statuses were typed by hand and went stale, and drawing every project as a branch of one shared main was unreadable.

Choice

The last commit tells active from resting, archiving on GitHub means archived. The projects page became a timeline, and each project has its own git tree.

Rejected

Keeping statuses typed by hand Drawing every commit

Cost

Only the type of a pull request is read, never its title, so the tree is discreet but says less.

Not reviewed yet

This decision is still new; it is too early to call it right or wrong.

24 Commits and pull requests are read once a week, for three jobs 27 Dec Not reviewed

Context

The site shows its numbers by itself, but posts, release notes and project introductions need a person. The material sits in the commits, and nobody rereads them.

Choice

A script collects commits and pull requests since the last round and hides client names as it reads. Claude proposes all three, and I pick and approve.

Rejected

Running it on GitHub Actions or a Cloudflare Worker Picking topics by lines or number of commits

Cost

It only runs while my machine is on, and the list of client words has to be kept by hand.

Not reviewed yet

This decision is still new; it is too early to call it right or wrong.

23 Fewer GitHub Actions minutes, every check kept 27 Dec Not reviewed

Context

Private repos get 2,000 free minutes a month. Two small sites used almost 1,200 in 27 days, many of them spent waiting or lost to rounding.

Choice

Let GitHub do the waiting, run light jobs on a small machine, take share images from a cache, update packages monthly, and stop asking the site every 6 hours whether it is up.

Rejected

Dropping tests or the secret scan Making the source public to get free minutes

Cost

Nothing reports an outage between deploys. PRs that only touch docs skip the browser tests, so a layout problem can show up one PR later.

Not reviewed yet

This decision is still new; it is too early to call it right or wrong.

22 Every project has its own page 27 Dec Not reviewed

Context

Only the hub and the devlog had a page, although other repos have workflows, tests and colours too.

Choice

Read workflow and step names, test counts and colours of every personal and studio repo into one shared frame. Projects of the company and of clients show their architecture and numbers only. A section without data is hidden.

Rejected

Describing each project by hand Showing workflow and step names of the company and of clients too

Cost

Workflow and step names of private repos become public, and every build calls GitHub more often.

Not reviewed yet

This decision is still new; it is too early to call it right or wrong.

21 Decisions of every project, one frame for project pages 27 Dec Not reviewed

Context

The decisions page only covered the devlog although other repos keep records too, and the page on how the site is made repeated the devlog’s project page.

Choice

Read the number, date and title of the records in every repo. Company and client projects only show how many there are. How the site is made moved into the devlog’s project page.

Rejected

Publishing the full text of records in private repos Counting the plan of each task and decisions kept in Notion

Cost

Titles stay in the language of their repo, and decisions in repos of organizations are updated weekly, later than the others.

Not reviewed yet

This decision is still new; it is too early to call it right or wrong.

20 One rule for every repo 27 Dec Not reviewed

Context

Deploys and tools were counted for the hub and the devlog only, and with one colour per project, 10 colours could not cover 19 projects.

Choice

Colours follow the kind of project. Deploys are told by the name of the workflow. Tools are read from the files of each repo, and only names in a shared catalog are shown.

Rejected

Listing workflows and tools by hand for each repo Showing every package found

Cost

A technology missing from the catalog stays hidden, and a deploy workflow with an unusual name is not counted.

Not reviewed yet

This decision is still new; it is too early to call it right or wrong. Changed [decision 14](#d14).

19 One read-only token for every repo 27 Dec Not reviewed

Context

The hub needed its own token, left over from when the site read only two repos.

Choice

One read-only token for all personal repos, files included, and one with the same rights for the studio. Tokens for company and client organizations cannot open code files.

Rejected

A separate token for the hub Let it read the code of the company and of clients too

Cost

If the token leaks, the code of the personal repos leaks with it.

Not reviewed yet

This decision is still new; it is too early to call it right or wrong.

18 On the main branch means released 27 Dec Not reviewed

Context

Releases relied on a label set by hand in posts, so commits already running still showed as not released.

Choice

Commits on the main branch are released, open pull requests are not. Every project counts the same way, with no labels.

Rejected

Wait for packaged releases on GitHub Count merged pull requests only

Cost

Beyond the hub and the devlog, the site cannot tell whether a release is running anywhere.

Not reviewed yet

This decision is still new; it is too early to call it right or wrong.

17 Count the commits of every project 27 Dec Not reviewed

Context

The site only counted the hub and the devlog, while most of the work happens elsewhere.

Choice

Use the daily commit counts GitHub already keeps for each repo. The token still reads metadata only.

Rejected

Let the token read code and count by itself A separate program counts and sends the numbers

Cost

Only the last 52 weeks are available, and commits by bots count too.

Not reviewed yet

This decision is still new; it is too early to call it right or wrong.

16 Operations go to one shared system, not their own repo 27 Dec Not reviewed

Context

The agent that drafts posts and syncs data needs secrets, and the site should not hold them. A system that runs jobs for all my sites is being planned.

Choice

Wait for the shared system. Until then a weekly task on my own computer suggests posts, and I pick and approve.

Rejected

Create an ops repo just for this site

Cost

If the computer is off, that week brings no suggestions.

Not reviewed yet

This decision is still new; it is too early to call it right or wrong.

15 Only client work goes by a codename 27 Dec Not reviewed

Context

Every private repo needed a codename, even my own. Knowing the name of a private repo opens nothing, while client work is under contract.

Choice

My own repos appear by themselves, under their real names. Client repos keep a codename, and theirs are the only repo names the leak guard searches for.

Rejected

Codenames for everything, with a prefix per group

Cost

Anyone can learn the names of my private repos.

Not reviewed yet

This decision is still new; it is too early to call it right or wrong. Changed [decision 2](#d2), [decision 3](#d3), [decision 5](#d5), [decision 7](#d7).

14 The devlog has its own design system 27 Dec Not reviewed

Context

The site covers ten fields but still wore the look of a single one from atkd1890.me.

Choice

Draw it from scratch, one colour per field, and keep only pages that are static or generated from GitHub.

Rejected

Keep the shared design and change its colours Use the neutral shell of atkd1890.me

Cost

The whole interface had to be rebuilt, and there are now two design systems to maintain.

Not reviewed yet

This decision is still new; it is too early to call it right or wrong. Changed by [decision 20](#d20). Changed [decision 6](#d6).

13 Noreply email is no longer required 5 Dec Right

Context

The repo is private now, so the email rule was only in the way.

Choice

Check commit author names only.

Cost

Opening the repo again would mean rewriting its history first.

Looking back, after 22 days

Has not needed another look since. Changed [decision 3](#d3), [decision 5](#d5).

12 Private source, only the build is public 4 Dec Right, at a cost

Context

I wanted private source while keeping the old address.

Choice

The source repo is private and pushes the build to a public repo.

Rejected

Keep one repo, public Use a new domain

Cost

GitHub’s branch protection and auto-merge are lost.

Looking back, after 23 days

Splitting into two repos works well. But it forced changes to two older decisions and a new one. Changed [decision 1](#d1), [decision 10](#d10).

10 Dependabot is grouped monthly and small updates merge themselves 13 Nov Right, revised

Context

Within a week there were 5 open PRs, and merging one made the others run again.

Choice

Group patch and minor, merge when CI is green. Major versions wait for a human.

Rejected

Merge by hand Turn Dependabot off

Cost

A broken minor version can slip through if no test catches it.

Looking back, after 44 days

Going private removed GitHub’s auto-merge, so a workflow now waits for CI itself. 14 PRs have reached main so far. Changed by [decision 12](#d12).

9 Freeze one copy of the site every year 12 Nov Unclear

Context

I want to look back at the site of each year.

Choice

Keep the build in its own branch and merge it into every deploy. It runs by itself on 31 December.

Rejected

Rebuild from the tag on every deploy Keep it as an artifact, which expires after 90 days

Cost

A new denylist entry can make an old copy block the deploy.

Looking back, after 45 days

The first copy, for 2026, was saved on 27 December by a manual run. The automatic run on 31 December is still to come.

8 Search, share images and CSP are made at build time 12 Nov Right

Context

A static site usually needs outside services for these three.

Choice

Pagefind, Playwright and a meta tag, all at build time.

Rejected

A search service with an API key One share image for the whole site

Cost

The build has to install Chromium.

Looking back, after 45 days

No key or service to renew. A whole deploy usually takes 2 minutes.

7 Repos outside GitHub: import mine, leave client ones alone 12 Nov Unfinished

Context

Work from the mobile and indie game years lives elsewhere.

Choice

Import personal repos with their history. Read client repos through an API.

Rejected

Move everything to GitHub Build a separate site outside GitHub Pages

Cost

Each repo has to be sorted by hand.

Looking back, after 45 days

The API part is not built yet. Those two periods still use sample data. Changed by [decision 15](#d15).

6 Three languages, Vietnamese by default 12 Nov Unclear

Context

Readers come from Vietnam, Japan and elsewhere.

Choice

One static page per language. No automatic switch based on the browser.

Cost

Every interface string needs all three versions.

Looking back, after 45 days

The first long post has all three. The Japanese version still needs a human read. Changed by [decision 14](#d14).

5 Discreet, not fully anonymous 12 Nov Right, revised

Context

The original plan was anonymity, but the GitHub account could already be linked to other pages.

Choice

Accept that the identity can be linked. Keep clients, workplaces and private repo names out.

Cost

The git history was rewritten once, so every commit hash changed.

Looking back, after 45 days

This level has held. The email rule that came with it has not: dropped after 23 days. Changed by [decision 13](#d13), [decision 15](#d15).

3 The leak guard is a mandatory build step 12 Nov Right, revised

Context

Some posts are written by an agent, and a human cannot check every word.

Choice

Scan the built site before publishing; a match stops the deploy. The log never prints the matched value.

Cost

A false positive blocks the deploy too. It cannot catch what is not on the list.

Looking back, after 45 days

The rule against personal emails in commits was too strict and was dropped after 23 days. The content scan is unchanged. Changed by [decision 13](#d13), [decision 15](#d15).

2 Private repo names live in a secret 12 Nov Right, revised

Context

The first draft wrote repo names straight into the registry file, which would have published every one of them.

Choice

The registry only accepts null or "@secret". Writing a real name fails the build.

Cost

Adding a project takes two steps.

Looking back, after 45 days

Too strict for my own repos: 45 days later it only applies to client repos. Changed by [decision 15](#d15).

1 The whole site runs on GitHub, built with Eleventy 12 Nov Right, revised

Context

The site has to show what I can do while costing almost nothing to run.

Choice

The repo is the CMS, Actions is the CI, Pages is the hosting. No UI framework.

Cost

No CMS-style editor.

Looking back, after 45 days

81 of 83 deploys were green, the other 2 were cancelled. One thing was wrong: I treated the public repo as part of the showcase, and 22 days later had to make it private. Changed by [decision 12](#d12).
