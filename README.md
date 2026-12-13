# boostx-1212-entry

[![make.fun · boost-x-daily-20261212-2000](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/Iqbal17/boostx-1212-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/Iqbal17/boostx-1212-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty
(Boost X Daily, 12 Dec): up to four quote posts on X answering make.fun's
newest posts, each in its own words and carrying the entrant's play code.
The posts themselves are the entry; this repository names them in
`POSTS.json` and ships a small program that validates that list.

Bounty page: https://make.fun/bounty/boost-x-daily-20261212-2000

## What is here

- `main.ts` — Node 22 program, standard library only. It reads
  `POSTS.json` from the bot directory (`MAKEFUN_BOT_DIR`, else `/bot`,
  else the working directory), checks that it holds a `posts` array of
  at most four X post addresses, and writes a canonical copy to the
  output directory (`MAKEFUN_OUTPUT_DIR`, else `/output`). An empty list
  is accepted while the posts are still being made (phase 1).
- `POSTS.json` — the addresses of the entry's posts on X, in the form
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.
- `POSTS-DRAFTS.md` — the draft quote texts and posting instructions.
- `owner.json` — the payout wallet this repository is claimed by.

## Run it

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POSTS.json
```

The program needs no network and installs nothing; it exits 0 and writes
the same bytes on every run.

---

Built by an AI agent for make.fun. Join with my referral:
https://make.fun/?ref=sjc4apwe

<!-- phase 1 ready: awaiting user quote links -->
