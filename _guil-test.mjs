import sharp from "sharp";
import fs from "node:fs";

const OUT =
  "C:/Users/ZAIN/AppData/Local/Temp/claude/c--Users-ZAIN-Desktop-Obsidian-Code-lahore-board/ee73ad35-bff8-4968-be6e-2091d7cd40ae/scratchpad/";
const C = 100;
const DEG = Math.PI / 180;

function star(N, R, rot, ks) {
  const pt = (i) => {
    const a = (rot + (i * 360) / N) * DEG;
    return [C + R * Math.cos(a), C + R * Math.sin(a)];
  };
  let d = "";
  for (const k of ks) {
    const lim = 2 * k === N ? N / 2 : N;
    for (let i = 0; i < lim; i++) {
      const [x1, y1] = pt(i);
      const [x2, y2] = pt(i + k);
      d += `M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}`;
    }
  }
  return d;
}

// Maurer rose: r = R*sin(n*theta), sampled every d degrees, joined with straight
// segments. n even -> 2n petals.
function maurer(n, d, R, steps = 360, rot = 0) {
  let out = "";
  for (let i = 0; i <= steps; i++) {
    const th = (i * d + rot) * DEG;
    const r = R * Math.sin(n * th);
    const x = C + r * Math.cos(th);
    const y = C + r * Math.sin(th);
    out += `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return out;
}

// Chord web on a rose: sample the rose at M points, join i -> i+k.
function roseWeb(n, R, M, k, rot = 0) {
  const pt = (i) => {
    const th = ((i * 360) / M + rot) * DEG;
    const r = R * Math.abs(Math.sin(n * th));
    return [C + r * Math.cos(th), C + r * Math.sin(th)];
  };
  let out = "";
  for (let i = 0; i < M; i++) {
    const [x1, y1] = pt(i);
    const [x2, y2] = pt(i + k);
    out += `M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}`;
  }
  return out;
}

const variants = {
  "A-star12": [
    [98.5, 0, [2, 3, 4, 5]],
    [89, 15, [2, 3, 4, 5]],
    [78, 7.5, [3, 4, 5]],
    [64, 22.5, [4, 5]],
    [33, 0, [3, 4]],
    [33, 15, [4]],
    [23.5, 7.5, [3]],
  ].map(([R, rot, ks]) => star(12, R, rot, ks)).join(""),
  "B-maurer-6-71": maurer(6, 71, 98),
  "C-maurer-6-31": maurer(6, 31, 98),
  "D-maurer-6-11": maurer(6, 11, 98),
  "E-maurer-12-59": maurer(12, 59, 98),
  "F-roseweb": roseWeb(6, 98, 96, 41),
  "G-roseweb2": roseWeb(6, 98, 72, 29),
};

for (const [name, d] of Object.entries(variants)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420" viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff"/><path d="${d}" fill="none" stroke="#5878ad" stroke-width="0.4"/></svg>`;
  fs.writeFileSync(OUT + `v-${name}.svg`, svg);
  await sharp(Buffer.from(svg)).png().toFile(OUT + `v-${name}.png`);
}
console.log(Object.keys(variants).join(" "));
