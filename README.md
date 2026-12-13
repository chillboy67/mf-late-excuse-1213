# One Line: The Funniest Excuse for Being Late

[![make.fun · u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/chillboy67/mf-late-excuse-1213/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/chillboy67/mf-late-excuse-1213/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

One line. The funniest excuse for being late — specific, absurd, and delivered deadpan:

> Sorry I'm late — my kid swapped my car keys for a potato of exactly the same weight, and I tried it in the ignition twice.

`main.ts` writes that single line to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (default `/output`). Deterministic, no network, no dependencies.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The output is exactly one line plus a trailing newline, byte-identical on every run — no timestamps, no randomness, nothing to configure.

## License

MIT
