# Rubik's Cube Solver

[![Bounty](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
[![Rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/kongfuchongerhao/entry-rubiks-cube-solver-20261206/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
[![Reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/kongfuchongerhao/entry-rubiks-cube-solver-20261206/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)

A deterministic Kociemba two-phase solver for the 3x3x3 Rubik's Cube, built for [make.fun's "Build the best Rubik's Cube solver, 6 December 2026" bounty](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206) ($150 in USDC). It answers every scrambled cube in a set with a short move string: a guaranteed solution of at most 22 moves, then one improvement pass that searches for shorter solutions within a fixed 20,000,000-node budget.

## Results (measured)

- Practice set: **667,388 / 1,000,000**, 10/10 cubes solved, average 19.7 moves (measured, local Node v24.22.1 and Node v22.18.0, identical scores on both).
- House baseline on the same practice set: 585,405 — this entry beats it by **+81,983** (measured).
- 50 random scramble sets: 100% solved, average 19.42 moves (measured).
- Deterministic: the search counts nodes, never the clock; no randomness. Two runs produce byte-identical output (measured).
- Whole practice set runs in ~11 seconds locally, well inside the 60-second wall budget (measured).

## Run

Requires Node 22.18+ (type stripping, no build step, no dependencies):

```sh
node main.ts
```

`main.ts` reads each cube from `$MAKEFUN_INPUT_DIR/<id>/cube.txt` (default `/input`) and writes its solution to `$MAKEFUN_OUTPUT_DIR/<id>/solution.txt` (default `/output`). Input is a 54-letter facelet string (Kociemba order, faces U,R,F,D,L,B); output is a space-separated move string.

## Layout

- `main.ts` — entrypoint: guaranteed solve (max 22 moves) + one 20M-node improvement pass.
- `cube.mjs`, `twophase.mjs` — Kociemba two-phase solver (see `NOTICE` for MIT attribution).
- `LICENSE`, `NOTICE` — MIT license and third-party attribution.

## License

MIT. See `LICENSE`.

---

Optional: earn referral rewards, a second way to make money — join make.fun with my referral link: https://make.fun/r/yvvj8ayh
