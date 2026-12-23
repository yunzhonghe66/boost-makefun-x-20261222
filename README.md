# boost-makefun-x-20261222

[![make.fun · boost-x-daily-20261222-2000](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/yunzhonghe66/boost-makefun-x-20261222/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/yunzhonghe66/boost-makefun-x-20261222/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)

Entry for the make.fun daily X boost bounty. It validates that `POSTS.json` lists 1–4 unique X post URLs and writes a normalized copy to the output directory.

## Run it

Requires Node.js with TypeScript type stripping (Node 24 runs it directly; Node 22.6+ needs the flag):

```sh
node main.ts
# or, on older Node:
node --experimental-strip-types main.ts
```

By default it reads `./POSTS.json` and writes `./out/POSTS.json`. Set `MAKEFUN_BOT_DIR` to change the input directory and `MAKEFUN_OUTPUT_DIR` to change the output directory. Invalid input prints an error and exits with code 1.
