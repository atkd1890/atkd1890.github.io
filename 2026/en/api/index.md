# API for AI

Everything on this site has a machine-readable version. All static files: no key, no sign-up, rebuilt on every deploy.

## Endpoints

GET /llms.txt

```
# atkd1890.io
> Devlog of one person doing every job: code, design, games, music, stories, films.

## Posts
- [Building a GitHub-native portfolio when most of my work is private](/2026/en/posts/github-native-portfolio/index.md)

## Data
- [Posts](/2026/en/api/posts.json)
- [Projects](/2026/en/api/projects.json)
- [Decisions](/2026/en/api/decisions.json)
- [Releases](/2026/en/api/releases.json)
- [Stats](/2026/en/api/stats.json)

## Rules
- Credit the original post with a link (CC BY 4.0)
- Client projects go by codenames, do not guess the real names
```

## Paste this to your agent

```
Read https://atkd1890.github.io/2026/llms.txt, then answer from the files listed there. Credit the original post with a link.
```

## What agents should know

- Client projects go by codenames, do not guess the real names
- null means no data yet, not zero
- Content is CC BY 4.0, credit the source when quoting

## Freshness and languages

- Rebuilt every day, stats.json has the time of the last build
- English and Japanese versions add /en or /ja at the start of the path
- Every page has a tag pointing to its Markdown version
