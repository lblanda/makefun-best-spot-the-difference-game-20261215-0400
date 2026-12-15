// art.js — the atelier's paintbox: small reusable shapes every scene is
// built from, so all five pictures share one warm storybook style.
// Every helper draws in panel units (580 x 452) on the given context.

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}
export function fillRR(c, x, y, w, h, r, color) {
  c.fillStyle = color; rr(c, x, y, w, h, r); c.fill();
}
export function disc(c, x, y, r, color) {
  c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
export function ring(c, x, y, r, color, width) {
  c.strokeStyle = color; c.lineWidth = width;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
}
export function tri(c, x1, y1, x2, y2, x3, y3, color) {
  c.fillStyle = color; c.beginPath();
  c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
}
export function line(c, x1, y1, x2, y2, color, width) {
  c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
export function skyGradient(c, top, mid, bottom, h = 452) {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bottom);
  c.fillStyle = g; c.fillRect(0, 0, 580, h);
}
export function cloud(c, x, y, s, color = 'rgba(255,250,240,0.92)') {
  c.fillStyle = color;
  for (const [dx, dy, r] of [[0, 0, 22], [24, 4, 17], [-24, 5, 15], [8, -9, 16]]) {
    c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); c.fill();
  }
  rr(c, x - 38 * s, y - 2 * s, 76 * s, 16 * s, 8 * s); c.fill();
}
export function bird(c, x, y, s, color = '#3a2b57') {
  c.strokeStyle = color; c.lineWidth = 2.4 * s; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 11 * s, y); c.quadraticCurveTo(x - 4 * s, y - 7 * s, x, y);
  c.quadraticCurveTo(x + 4 * s, y - 7 * s, x + 11 * s, y);
  c.stroke();
}
export function star(c, x, y, r, color = '#ffe9a8') {
  c.fillStyle = color; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath(); c.fill();
}
export function tree(c, x, y, s, leaf = '#3f9e63', trunk = '#7a4a2b') {
  fillRR(c, x - 5 * s, y - 46 * s, 10 * s, 48 * s, 4 * s, trunk);
  for (const [dx, dy, r] of [[0, -78, 34], [-26, -56, 24], [26, -56, 24], [0, -48, 26]]) {
    disc(c, x + dx * s, y + dy * s, r * s, leaf);
  }
  disc(c, x - 12 * s, y - 86 * s, 13 * s, 'rgba(255,255,255,0.18)');
}
export function pine(c, x, y, s, color = '#2c6e57') {
  fillRR(c, x - 4 * s, y - 18 * s, 8 * s, 20 * s, 3 * s, '#6b4126');
  tri(c, x - 26 * s, y - 14 * s, x + 26 * s, y - 14 * s, x, y - 58 * s, color);
  tri(c, x - 20 * s, y - 42 * s, x + 20 * s, y - 42 * s, x, y - 84 * s, color);
  tri(c, x - 14 * s, y - 68 * s, x + 14 * s, y - 68 * s, x, y - 104 * s, color);
}
export function lampPost(c, x, y, s, glow = '#ffd873', lit = true) {
  line(c, x, y, x, y - 74 * s, '#2e2447', 5 * s);
  fillRR(c, x - 11 * s, y - 4 * s, 22 * s, 6 * s, 3 * s, '#2e2447');
  if (lit) {
    const g = c.createRadialGradient(x, y - 86 * s, 2, x, y - 86 * s, 34 * s);
    g.addColorStop(0, 'rgba(255,216,115,0.55)'); g.addColorStop(1, 'rgba(255,216,115,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y - 86 * s, 34 * s, 0, Math.PI * 2); c.fill();
  }
  fillRR(c, x - 9 * s, y - 98 * s, 18 * s, 24 * s, 5 * s, lit ? glow : '#8d86a3');
  tri(c, x - 13 * s, y - 97 * s, x + 13 * s, y - 97 * s, x, y - 110 * s, '#2e2447');
}
export function windowLit(c, x, y, w, h, lit, frame = '#5a3d2b') {
  fillRR(c, x - 3, y - 3, w + 6, h + 6, 4, frame);
  fillRR(c, x, y, w, h, 3, lit ? '#ffd873' : '#33415e');
  line(c, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(c, x, y + h / 2, x + w, y + h / 2, frame, 3);
  if (lit) { c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x + 3, y + 3, w / 2 - 5, 6); }
}
export function house(c, x, y, w, h, wall, roof) {
  fillRR(c, x, y - h, w, h, 4, wall);
  tri(c, x - 10, y - h + 4, x + w + 10, y - h + 4, x + w / 2, y - h - h * 0.42, roof);
  fillRR(c, x + w - 26, y - h - h * 0.34, 14, 30, 3, '#9a5a44');
}
export function person(c, x, y, s, coat, hat, skin = '#f2c49b') {
  // y is the ground line; a friendly round-headed figure.
  line(c, x - 6 * s, y, x - 3 * s, y - 26 * s, '#33304d', 6 * s);
  line(c, x + 7 * s, y, x + 4 * s, y - 26 * s, '#33304d', 6 * s);
  fillRR(c, x - 13 * s, y - 62 * s, 26 * s, 40 * s, 10 * s, coat);
  line(c, x - 13 * s, y - 54 * s, x - 22 * s, y - 32 * s, coat, 7 * s);
  line(c, x + 13 * s, y - 54 * s, x + 22 * s, y - 36 * s, coat, 7 * s);
  disc(c, x, y - 74 * s, 13 * s, skin);
  c.fillStyle = hat;
  c.beginPath(); c.arc(x, y - 78 * s, 14 * s, Math.PI, 0); c.fill();
  fillRR(c, x - 17 * s, y - 80 * s, 34 * s, 5 * s, 2.5 * s, hat);
  disc(c, x - 4.5 * s, y - 73 * s, 1.7 * s, '#2b2135');
  disc(c, x + 4.5 * s, y - 73 * s, 1.7 * s, '#2b2135');
}
export function cat(c, x, y, s, fur = '#f4a259') {
  c.fillStyle = fur;
  c.beginPath(); c.ellipse(x, y - 12 * s, 20 * s, 13 * s, 0, 0, Math.PI * 2); c.fill();
  disc(c, x + 18 * s, y - 24 * s, 11 * s, fur);
  tri(c, x + 10 * s, y - 32 * s, x + 15 * s, y - 32 * s, x + 11 * s, y - 42 * s, fur);
  tri(c, x + 21 * s, y - 32 * s, x + 27 * s, y - 32 * s, x + 26 * s, y - 42 * s, fur);
  c.strokeStyle = fur; c.lineWidth = 6 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 18 * s, y - 14 * s);
  c.quadraticCurveTo(x - 34 * s, y - 26 * s, x - 30 * s, y - 42 * s); c.stroke();
  disc(c, x + 21 * s, y - 25 * s, 1.8 * s, '#2b2135');
  line(c, x - 6 * s, y - 20 * s, x - 6 * s, y - 8 * s, 'rgba(120,60,20,0.5)', 3 * s);
  line(c, x + 3 * s, y - 21 * s, x + 3 * s, y - 9 * s, 'rgba(120,60,20,0.5)', 3 * s);
}
export function crate(c, x, y, s, color = '#b07a45') {
  fillRR(c, x, y - 34 * s, 40 * s, 34 * s, 3 * s, color);
  c.strokeStyle = 'rgba(90,55,25,0.65)'; c.lineWidth = 3 * s;
  c.strokeRect(x + 3 * s, y - 31 * s, 34 * s, 28 * s);
  line(c, x + 3 * s, y - 31 * s, x + 37 * s, y - 3 * s, 'rgba(90,55,25,0.5)', 3 * s);
}
export function barrel(c, x, y, s, color = '#8a5a33') {
  c.fillStyle = color;
  c.beginPath(); c.ellipse(x, y - 20 * s, 17 * s, 21 * s, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(60,35,15,0.7)'; c.lineWidth = 3 * s;
  for (const dy of [-32, -20, -8]) {
    c.beginPath(); c.ellipse(x, y + dy * s, 16.5 * s, 5 * s, 0, 0.15, Math.PI - 0.15); c.stroke();
  }
}
export function flower(c, x, y, s, petal) {
  line(c, x, y, x, y - 16 * s, '#3f8f52', 3 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    disc(c, x + Math.cos(a) * 6 * s, y - 20 * s + Math.sin(a) * 6 * s, 5 * s, petal);
  }
  disc(c, x, y - 20 * s, 4 * s, '#ffd94d');
}
export function bunting(c, x1, y1, x2, y2, colors, sag = 26) {
  const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + sag;
  c.strokeStyle = 'rgba(40,30,60,0.75)'; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(mx, my + sag * 0.4, x2, y2); c.stroke();
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (my + sag * 0.4) + t * t * y2;
    tri(c, px - 9, py, px + 9, py, px, py + 20, colors[i % colors.length]);
  }
}
export function signBoard(c, x, y, w, text, bg = '#fff3d6', fg = '#4a2f1d') {
  fillRR(c, x, y, w, 30, 6, bg);
  c.strokeStyle = '#8a5a33'; c.lineWidth = 3; rr(c, x, y, w, 30, 6); c.stroke();
  c.fillStyle = fg; c.font = 'bold 17px Georgia, serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(text, x + w / 2, y + 16);
}
export function boat(c, x, y, s, hull, sail = '#fff6e3') {
  line(c, x, y - 8 * s, x, y - 92 * s, '#6b4126', 5 * s);
  tri(c, x + 4 * s, y - 90 * s, x + 4 * s, y - 22 * s, x + 44 * s, y - 22 * s, sail);
  tri(c, x - 4 * s, y - 82 * s, x - 4 * s, y - 22 * s, x - 34 * s, y - 22 * s, 'rgba(255,246,227,0.85)');
  c.fillStyle = hull; c.beginPath();
  c.moveTo(x - 52 * s, y - 16 * s); c.lineTo(x + 56 * s, y - 16 * s);
  c.lineTo(x + 38 * s, y + 10 * s); c.lineTo(x - 34 * s, y + 10 * s);
  c.closePath(); c.fill();
  fillRR(c, x - 52 * s, y - 22 * s, 108 * s, 8 * s, 4 * s, '#6b4126');
}
export function clockFace(c, x, y, r, hourAngle, minuteAngle) {
  disc(c, x, y, r, '#fff6e3'); ring(c, x, y, r, '#5a3d2b', 5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(c, x + Math.cos(a) * (r - 8), y + Math.sin(a) * (r - 8), i % 3 === 0 ? 3 : 1.8, '#5a3d2b');
  }
  line(c, x, y, x + Math.cos(hourAngle) * r * 0.5, y + Math.sin(hourAngle) * r * 0.5, '#33241a', 5);
  line(c, x, y, x + Math.cos(minuteAngle) * r * 0.75, y + Math.sin(minuteAngle) * r * 0.75, '#33241a', 3.5);
  disc(c, x, y, 4, '#c94f4f');
}
