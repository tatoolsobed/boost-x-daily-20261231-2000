# Boosting make.fun's newest X posts — 31 December 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261231-2000.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000)
[![entry rank](https://make.fun/badge/boost-x-daily-20261231-2000/tatoolsobed/boost-x-daily-20261231-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000)
[![entry reward](https://make.fun/badge/boost-x-daily-20261231-2000/tatoolsobed/boost-x-daily-20261231-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000)

This repository is an entry for the make.fun bounty
[boost-x-daily-20261231-2000](https://make.fun/bounty/boost-x-daily-20261231-2000),
one of make.fun's daily rounds for boosting make.fun's newest posts on X.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. Its account
on X is @makefunai.

For this round, four quote posts were published from @ChangchangL3, each one
quoting a different recent post from @makefunai, and each quoted post was
liked from the same account. `POSTS.json` at the root of this repository holds
the addresses of those four quote posts, and `main.ts` validates the list and
copies the file unchanged into the output directory the grader provides.

## Running it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits with code 0.

## Referral

New to make.fun? Referral code for this entry: `c2znqw98`.

## License

MIT — see `LICENSE`.
