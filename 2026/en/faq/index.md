# FAQ

Ten questions someone might ask when opening this site for the first time.

## About my work

### Why are there almost no public repos?

Most of the work sits in private repos, company repos, or under contracts that do not allow publishing. This site shows their numbers, not their code.

Based on: [decision 2](https://atkd1890.github.io/2026/en/decisions/devlog/#d2) [decision 15](https://atkd1890.github.io/2026/en/decisions/devlog/#d15)

### So what can I trust?

Numbers with a source. Commits, dates, languages and pipelines are read straight from GitHub at build time; nobody types them in.

Based on: [decision 17](https://atkd1890.github.io/2026/en/decisions/devlog/#d17)

### What is a codename?

A stand-in for the real name of a client project, because of the contract. The registry file rejects real names, and every deploy runs a scan to make sure none got through.

Based on: [decision 3](https://atkd1890.github.io/2026/en/decisions/devlog/#d3) [decision 15](https://atkd1890.github.io/2026/en/decisions/devlog/#d15)

## About this site

### Are the posts written by a human or by AI?

Both. The agent proposes and drafts, a human decides and reviews. Posts drafted by the agent are labelled AI-assisted.

### How fresh are the numbers?

They are read again once a day, and every time a change is merged.

Based on: [decision 1](https://atkd1890.github.io/2026/en/decisions/devlog/#d1)

### Why no server or database?

So there is nothing to look after. Search, share images and diagrams are all made at build time, and GitHub just serves static files.

Based on: [decision 1](https://atkd1890.github.io/2026/en/decisions/devlog/#d1) [decision 8](https://atkd1890.github.io/2026/en/decisions/devlog/#d8)

### Does the site track readers?

There is no analytics script. The browser blocks any script that is not the site’s own.

Based on: [decision 8](https://atkd1890.github.io/2026/en/decisions/devlog/#d8)

## Reuse and contact

### Can I reuse the posts and code?

Yes. Posts are CC BY 4.0, just credit the source. Code in posts is MIT.

### Can my agent read this site?

Yes, there is a machine-readable version and no key is needed. See [API for AI](https://atkd1890.github.io/2026/en/api/).

### How do I get in touch?

Email [hi@atkd1890.me](mailto:hi@atkd1890.me).
