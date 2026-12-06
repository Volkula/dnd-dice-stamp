import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../geom2d.js', import.meta.url), 'utf8');
const start = src.indexOf('export function insetLoop');
const body = src.slice(start).replace('export function', 'function');
const insetLoop = new Function(`${body}; return insetLoop;`)();

const round = (points) => points && points.map((p) => p.map((n) => Math.round(n * 1000) / 1000));
const square = round(insetLoop([[-5, -5], [5, -5], [5, 5], [-5, 5]], 1));
const expected = [[-4, -4], [4, -4], [4, 4], [-4, 4]];
if (JSON.stringify(square) !== JSON.stringify(expected)) {
  throw new Error(`square inset ${JSON.stringify(square)}`);
}
const wide = insetLoop([[-1, -1], [1, -1], [1, 1], [-1, 1]], 3);
if (wide !== null) {
  throw new Error('a rim wider than the face should fail');
}
const same = insetLoop([[0, 0], [4, 0], [4, 2], [0, 2]], 0);
if (!same || same[0][0] !== 0 || same[1][0] !== 4) throw new Error('zero rim should keep the loop');
const tri = insetLoop([[0, 0], [6, 0], [3, 4]], 0.5);
if (!tri || tri.length !== 3) throw new Error('triangle inset failed');
console.log('inset ok');
