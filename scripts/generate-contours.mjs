// Generates the topographic contour background used on the academic pages
// (public/backgrounds/contours.svg).
//
// Usage: node scripts/generate-contours.mjs
//
// The terrain is random but seeded, so the same SEED always gives the same map.
// Change SEED for a different landscape, LEVELS for more or fewer lines.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const OUT = 'public/backgrounds/contours.svg';
const SEED = 42;
const LEVELS = 55; // number of contour lines
const INDEX_EVERY = 5; // every nth line is drawn bolder, like an OS map's index contours
const W = 1600;
const H = 1000;
const CELL = 4; // grid spacing in px; smaller is smoother but slower
const TOLERANCE = 0.35; // line simplification in px; larger gives a smaller file
const STYLE = {
  colour: '#718355',
  width: 0.75,
  opacity: 0.2,
  indexWidth: 1.3,
  indexOpacity: 0.34,
};

// Small seeded random number generator (mulberry32).
function seededRandom(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Terrain: a few broad hills and hollows plus gentle waviness.
const rand = seededRandom(SEED);
const bumps = Array.from({ length: 9 }, () => ({
  x: rand() * W,
  y: rand() * H,
  r: 180 + rand() * 380,
  h: (rand() < 0.75 ? 1 : -0.6) * (0.5 + rand()),
}));
const waves = Array.from({ length: 5 }, () => ({
  fx: (rand() - 0.5) * 0.012,
  fy: (rand() - 0.5) * 0.012,
  p: rand() * 6.28,
  a: 0.06 + rand() * 0.08,
}));
function height(x, y) {
  let v = 0;
  for (const b of bumps) v += b.h * Math.exp(-((x - b.x) ** 2 + (y - b.y) ** 2) / (b.r * b.r));
  for (const w of waves) v += w.a * Math.sin(x * w.fx + y * w.fy + w.p);
  return v;
}

// Sample the terrain on a grid.
const nx = Math.ceil(W / CELL) + 1;
const ny = Math.ceil(H / CELL) + 1;
const grid = new Float64Array(nx * ny);
let min = Infinity;
let max = -Infinity;
for (let j = 0; j < ny; j++) {
  for (let i = 0; i < nx; i++) {
    const v = height(i * CELL, j * CELL);
    grid[j * nx + i] = v;
    min = Math.min(min, v);
    max = Math.max(max, v);
  }
}

// Marching squares for one level, returning joined polylines.
// Crossing points are keyed by the grid edge they sit on, so pieces from
// neighbouring cells join up exactly.
function contour(level) {
  const points = new Map(); // edge key -> [x, y]
  const links = new Map(); // edge key -> neighbouring edge keys
  const link = (a, b) => {
    if (!links.has(a)) links.set(a, []);
    if (!links.has(b)) links.set(b, []);
    links.get(a).push(b);
    links.get(b).push(a);
  };
  const at = (i, j) => grid[j * nx + i];
  const cross = (p, q) => (level - p) / (q - p);

  for (let j = 0; j < ny - 1; j++) {
    for (let i = 0; i < nx - 1; i++) {
      const tl = at(i, j);
      const tr = at(i + 1, j);
      const br = at(i + 1, j + 1);
      const bl = at(i, j + 1);
      const x = i * CELL;
      const y = j * CELL;
      const hits = [];
      const hit = (key, px, py) => {
        points.set(key, [px, py]);
        hits.push(key);
      };
      if (tl > level !== tr > level) hit(`h${i},${j}`, x + CELL * cross(tl, tr), y);
      if (tr > level !== br > level) hit(`v${i + 1},${j}`, x + CELL, y + CELL * cross(tr, br));
      if (bl > level !== br > level) hit(`h${i},${j + 1}`, x + CELL * cross(bl, br), y + CELL);
      if (tl > level !== bl > level) hit(`v${i},${j}`, x, y + CELL * cross(tl, bl));
      for (let s = 0; s + 1 < hits.length; s += 2) link(hits[s], hits[s + 1]);
    }
  }

  // Walk the links into polylines, starting from open ends first, then closed loops.
  const used = new Set();
  const lines = [];
  const walk = (start) => {
    const line = [points.get(start)];
    used.add(start);
    let current = start;
    for (;;) {
      const next = links.get(current).find((k) => !used.has(k));
      if (next === undefined) break;
      used.add(next);
      line.push(points.get(next));
      current = next;
    }
    const closed = links.get(current).includes(start) && line.length > 2;
    if (closed) line.push(line[0]);
    return line;
  };
  for (const [key, ns] of links) if (ns.length === 1 && !used.has(key)) lines.push(walk(key));
  for (const key of links.keys()) if (!used.has(key)) lines.push(walk(key));
  return lines;
}

// Ramer–Douglas–Peucker line simplification.
function simplify(line, tolerance) {
  if (line.length < 3) return line;
  const keep = new Uint8Array(line.length);
  keep[0] = keep[line.length - 1] = 1;
  const stack = [[0, line.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = line[a];
    const [bx, by] = line[b];
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy);
    let worst = -1;
    let index = -1;
    for (let k = a + 1; k < b; k++) {
      // Distance from the segment a–b, or from point a when a and b coincide (closed loops).
      const d =
        len === 0
          ? Math.hypot(line[k][0] - ax, line[k][1] - ay)
          : Math.abs(dy * line[k][0] - dx * line[k][1] + bx * ay - by * ax) / len;
      if (d > worst) {
        worst = d;
        index = k;
      }
    }
    if (worst > tolerance) {
      keep[index] = 1;
      stack.push([a, index], [index, b]);
    }
  }
  return line.filter((_, k) => keep[k]);
}

// Compact SVG path data: absolute move, then relative line steps at 0.1px precision.
function pathData(lines) {
  const r = (n) => Math.round(n * 10) / 10;
  let d = '';
  for (const line of lines) {
    let [px, py] = line[0].map(r);
    d += `M${px} ${py}l`;
    const steps = [];
    for (let k = 1; k < line.length; k++) {
      const [x, y] = line[k].map(r);
      steps.push(`${r(x - px)} ${r(y - py)}`);
      px = x;
      py = y;
    }
    d += steps.join(' ').replace(/ -/g, '-');
  }
  return d;
}

const paths = [];
for (let k = 1; k <= LEVELS; k++) {
  const level = min + ((max - min) * k) / (LEVELS + 1);
  const lines = contour(level).map((line) => simplify(line, TOLERANCE));
  const index = k % INDEX_EVERY === 0;
  paths.push(
    `<path d="${pathData(lines)}" stroke-width="${index ? STYLE.indexWidth : STYLE.width}" stroke-opacity="${index ? STYLE.indexOpacity : STYLE.opacity}"/>`
  );
}

const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">` +
  `<g fill="none" stroke="${STYLE.colour}" stroke-linecap="round" stroke-linejoin="round">${paths.join('')}</g></svg>\n`;

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, svg);
console.log(`Wrote ${OUT} (${(svg.length / 1024).toFixed(0)} KB)`);
