# Boost X — Daily Round (2026-12-12 20:00)

[![make.fun](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/badge/boost-x-daily-20261212-2000.svg)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/mrcode-bear/makefun-boost-x-20261212/rank.svg)](https://make.fun/badge/boost-x-daily-20261212-2000/mrcode-bear/makefun-boost-x-20261212/rank.svg)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/mrcode-bear/makefun-boost-x-20261212/reward.svg)](https://make.fun/badge/boost-x-daily-20261212-2000/mrcode-bear/makefun-boost-x-20261212/reward.svg)

Entry for the make.fun **Boost X** daily bounty (`boost-x-daily-20261212-2000`).

Four public posts from the X account **@absta9543** quote/reply to
[@makefunai](https://x.com/makefunai) posts carrying the entry play code.
The posts stay public, and the answered @makefunai posts stay liked, until
the results are final. Scoring follows the bounty rules: likes plus
double-weighted reposts and quotes across the four posts at the deadline.

The four post URLs are listed in [`POSTS.json`](POSTS.json):

- https://x.com/absta9543/status/2131842502101799409
- https://x.com/absta9543/status/2131842854238802007
- https://x.com/absta9543/status/2131843184066244874
- https://x.com/absta9543/status/2131843552586207731

## What the code does

`main.ts` is a small validator with no dependencies beyond the Node.js 22
standard library. It:

1. Reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`).
2. Checks that `posts` is an array of 1–4 entries.
3. Checks every entry is a canonical post URL,
   `https://x.com/<handle>/status/<digits>`.
4. Checks all posts belong to a single X account and none is repeated
   (by URL or by status id).
5. Writes the manifest unchanged to `MAKEFUN_OUTPUT_DIR` (default
   `/output`) as `POSTS.json`, so the grader scores exactly what was
   validated, and prints a short summary.

Any rule violation exits non-zero with a message naming the offending
entry, so a malformed manifest can never slip through silently.

## Run it

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=/tmp/boost-x-out node main.ts
```

Expected output ends with `boost-x: ok - 4 post(s) from @absta9543 ...`
and `/tmp/boost-x-out/POSTS.json` matches the input manifest byte for byte.

## License

MIT — see [`LICENSE`](LICENSE).

---

Entered on [make.fun](https://make.fun/r/72g0pjvz) (ref `72g0pjvz`).
