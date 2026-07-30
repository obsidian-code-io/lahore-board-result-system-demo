import sharp from "sharp";

const SRC = "./docs/with QR Code.jpg.jpeg";
const { data, info } = await sharp(SRC).raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels: ch } = info;

function patch(x, y, r = 3) {
  const rs = [], gs = [], bs = [];
  for (let dy = -r; dy <= r; dy++)
    for (let dx = -r; dx <= r; dx++) {
      const yy = Math.min(H - 1, Math.max(0, y + dy));
      const xx = Math.min(W - 1, Math.max(0, x + dx));
      const i = (yy * W + xx) * ch;
      rs.push(data[i]); gs.push(data[i + 1]); bs.push(data[i + 2]);
    }
  const m = (a) => a.sort((p, q) => p - q)[Math.floor(a.length / 2)];
  return [m(rs), m(gs), m(bs)];
}

const TOK = [
  [".", [255, 255, 255]],
  ["1", [238, 243, 250]],
  ["2", [216, 227, 240]],
  ["3", [198, 211, 229]],
  ["4", [148, 171, 206]],
];
function tok(x, y) {
  const c = patch(x, y);
  let best = null;
  for (const [s, t] of TOK) {
    const d = (c[0] - t[0]) ** 2 + (c[1] - t[1]) ** 2 + (c[2] - t[2]) ** 2;
    if (!best || d < best[1]) best = [s, d];
  }
  return best[1] > 700 ? "X" : best[0];
}

const [S, X0, X1, Y0, Y1] = process.argv.slice(2).map(Number);
let h = "     ";
for (let x = X0; x < X1; x += S) h += String(Math.floor(x / 100) % 10);
console.log(h);
for (let y = Y0; y < Y1; y += S) {
  let row = String(y).padStart(4) + " ";
  for (let x = X0; x < X1; x += S) row += tok(x + (S >> 1), y + (S >> 1));
  console.log(row);
}
