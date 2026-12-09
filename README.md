# Boost make.fun's newest posts on X — 2026-12-08 entry

[![make.fun](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/IPuDong/boost-x-daily-20261208-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/IPuDong/boost-x-daily-20261208-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)

Entry for the [make.fun bounty "Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261208-2000) (slug `boost-x-daily-20261208-2000`, $100, top 50 share the prize).

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is [@makefunai](https://x.com/makefunai).

## The posts

Four quote-posts from the one public X account [@iPu_Dong](https://x.com/iPu_Dong), each quoting a different @makefunai post from the bounty pool, each in its own words carrying @makefunai and the play code `makefun-floss-baguette-runway`. The account liked each @makefunai post it answers before submitting, and the likes stay up until the results are out. All four posts were made after the bounty opened (2026-12-09 04:00 CST) and before its deadline (2026-12-10 04:00 CST).

| # | Quote-post by @iPu_Dong | Answers @makefunai post |
|---|---|---|
| 1 | https://x.com/iPu_Dong/status/2130462763046818083 | Gil / Subscribr — https://x.com/makefunai/status/2130054905956106570 |
| 2 | https://x.com/iPu_Dong/status/2130463297921306718 | Paulius / Creator Hunter — https://x.com/makefunai/status/2130102330930467037 |
| 3 | https://x.com/iPu_Dong/status/2130463351826428241 | Daniel Pope / Marketing Vault — https://x.com/makefunai/status/2130159120573501688 |
| 4 | https://x.com/iPu_Dong/status/2130463412434186351 | Token launch radar bounty — https://x.com/makefunai/status/2130201883029463129 |

The full list is in [`POSTS.json`](POSTS.json). Places go by the score: 2 points for each repost and each quote and 1 point for each like the four posts draw by the deadline, summed.

## The program

[`main.ts`](main.ts) (Node 22+, standard library only, no network) copies `POSTS.json` from the repository root to the output directory and exits 0. Nothing it writes is scored; the house reads `POSTS.json` from this repository and the posts' counts from X.

Run it locally the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.

## License

MIT — see [LICENSE](LICENSE).
