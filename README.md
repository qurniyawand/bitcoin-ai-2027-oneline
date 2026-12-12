# One Line for 2027: Bitcoin and AI

![make.fun competition](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.svg)
![make.fun rank](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/qurniyawand/bitcoin-ai-2027-oneline/rank.svg)
![make.fun reward](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/qurniyawand/bitcoin-ai-2027-oneline/reward.svg)

An entry for the make.fun competition [One Line for 2027: Bitcoin and AI](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0).

The program writes one line to `/output/entry.txt` — a one-line call on Bitcoin and AI in 2027:

> In 2027 Bitcoin won't need believers; AI agents will use it as pocket money, and humans will argue about the receipts.

## How to run

Requires Node 22.

```bash
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR`, the line is written to `/output/entry.txt`. The program is deterministic: no network, no randomness, no clock reads, so every run produces the same `entry.txt`.
