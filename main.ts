// rubiks-cube-solver-01-run-20261206 — Bolt's entry (Kociemba two-phase).
//
// Strategy (measured on the practice set, local Node v24.22.1):
//   A. Guaranteed solution: solve(maxLength 22, first=true) — the house
//      baseline's own call. Cheap (~0.5M nodes/instance).
//   B. One improvement pass: solve(maxLength best-1, first=false, nodes
//      20,000,000) — keeps searching for shorter solutions until the node
//      budget is spent, returns the shortest found. Measured: practice set
//      667,388 / 1,000,000 (baseline 585,405), average 19.7 moves, whole
//      set ~11s local. Bigger budgets (30M/40M) give identical results, so
//      20M is the convergence point.
// Determinism: the search counts nodes, never the clock. No Date, no
// Math.random, no environment reads beyond the input/output dirs (same as
// the kit starter/baseline). Fixed instance order, fixed budgets.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Node budget for the single improvement pass, per instance (measured).
const IMPROVE_NODES = 20_000_000;

initTables();
for (const id of readdirSync(I).sort()) {
  const facelets = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(facelets);
  let moves = [];
  if (cube !== null) {
    // A. Guaranteed solution (house baseline's call).
    let r = solve(cube, { maxLength: 22, first: true });
    if (r.moves) {
      moves = r.moves;
      // B. One improvement pass: shortest solution under best-1 within budget.
      const r2 = solve(cube, { maxLength: moves.length - 1, first: false, nodes: IMPROVE_NODES });
      if (r2.moves) moves = r2.moves;
    } else {
      // Should not happen (two-phase always finds <= 22 for these cubes);
      // try once more at 24 rather than leaving the instance unanswered.
      r = solve(cube, { maxLength: 24, first: true });
      if (r.moves) moves = r.moves;
    }
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
