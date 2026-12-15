// scenes.js — five hand-painted picture pairs. Each painter draws the same
// scene twice: variant 0 is the original, variant 1 quietly changes the
// listed differences. Hotspots (x, y, r) are in panel units and match the
// conditional details inside each painter, so what you see is what counts.

import { seededRng } from './config.js';
import {
  rr, fillRR, disc, ring, tri, line, skyGradient, cloud, bird, star, tree,
  pine, lampPost, windowLit, house, person, cat, crate, barrel, flower,
  bunting, signBoard, boat, clockFace,
} from './art.js';

// ---------------------------------------------------------------- Harbor
function paintHarbor(c, v) {
  const rng = seededRng(11);
  skyGradient(c, '#7ec8e3', '#f9d976', '#ffb37e');
  disc(c, 92, 82, 34, '#fff3b0'); disc(c, 92, 82, 26, '#ffe27a');
  cloud(c, 210, 62, 0.9); cloud(c, 430, 96, 0.7);
  if (v === 1) cloud(c, 348, 52, 0.55);              // diff: extra cloud
  bird(c, 148, 66, 1); bird(c, 196, 88, 0.8); bird(c, 262, 58, 0.9);
  if (v === 0) bird(c, 118, 118, 0.85);              // diff: bird gone
  // distant headland
  c.fillStyle = '#6d8f7b'; c.beginPath();
  c.moveTo(0, 268); c.quadraticCurveTo(150, 208, 320, 258);
  c.quadraticCurveTo(460, 292, 580, 252); c.lineTo(580, 300); c.lineTo(0, 300);
  c.closePath(); c.fill();
  pine(c, 52, 272, 0.8); pine(c, 88, 280, 0.65); pine(c, 392, 282, 0.7);
  // sea
  const sea = c.createLinearGradient(0, 292, 0, 452);
  sea.addColorStop(0, '#3d9db5'); sea.addColorStop(1, '#1f6f8b');
  c.fillStyle = sea; c.fillRect(0, 292, 580, 160);
  c.strokeStyle = 'rgba(255,240,200,0.65)'; c.lineWidth = 3; c.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const x = rng() * 560 + 8, y = 306 + rng() * 128, w = 14 + rng() * 26;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke();
  }
  // cottages on the quay (left)
  house(c, 28, 300, 92, 74, '#fff1d6', '#c94f4f');
  windowLit(c, 48, 244, 24, 28, v === 0);            // diff: window dark
  fillRR(c, 86, 262, 24, 38, 10, '#7a4a2b'); disc(c, 104, 282, 3, '#ffd94d');
  house(c, 132, 302, 74, 58, '#ffe3ec', '#7c5cff');
  windowLit(c, 152, 256, 20, 24, true);
  fillRR(c, 182, 268, 20, 34, 9, '#4a3566');
  // lighthouse (right) on rocks
  c.fillStyle = '#5d5a72'; c.beginPath();
  c.moveTo(452, 452); c.lineTo(478, 330); c.lineTo(548, 330); c.lineTo(580, 452);
  c.closePath(); c.fill();
  for (let i = 0; i < 5; i++) {
    fillRR(c, 486 + i * 2, 322 - i * 42, 56 - i * 4, 42, 4, i % 2 ? '#f6f0e6' : '#e4572e');
  }
  fillRR(c, 492, 104, 44, 34, 6, '#ffd873');
  line(c, 514, 104, 514, 138, '#5a3d2b', 4);
  tri(c, 484, 106, 544, 106, 514, 72, '#37415c');
  line(c, 514, 72, 514, 40, '#37415c', 4);
  tri(c, 514, 40, 514, 58, 542, 49, v === 0 ? '#e4572e' : '#17a398'); // diff: flag
  windowLit(c, 503, 196, 20, 24, true);
  // boats
  boat(c, 300, 356, 1.05, '#c94f4f');
  if (v === 0) star(c, 322, 292, 11, '#ffc94d');     // diff: sail star gone
  boat(c, 150, 386, 0.72, '#2a9d8f', '#ffe9c9');
  person(c, 292, 348, 0.62, '#ffd94d', '#c94f4f');
  // buoy
  if (v === 0) {                                     // diff: buoy gone
    disc(c, 442, 392, 13, '#e4572e'); fillRR(c, 430, 386, 24, 8, 4, '#fff6e3');
    line(c, 442, 379, 442, 366, '#37415c', 3); disc(c, 442, 362, 5, '#ffd94d');
  }
  // dock planks + clutter
  c.fillStyle = '#9a6a42'; c.fillRect(0, 414, 430, 38);
  c.strokeStyle = 'rgba(90,55,25,0.55)'; c.lineWidth = 3;
  for (let x = 24; x < 430; x += 42) { c.beginPath(); c.moveTo(x, 414); c.lineTo(x - 8, 452); c.stroke(); }
  line(c, 0, 414, 430, 414, '#6b4126', 5);
  crate(c, 356, 414, 1); crate(c, 392, 414, 0.85, '#c98d54'); crate(c, 364, 380, 0.8);
  barrel(c, 322, 416, 1);
  if (v === 1) barrel(c, 34, 418, 0.92, '#7a4a2b');  // diff: extra barrel
  lampPost(c, 238, 414, 0.95);
  person(c, 196, 414, 0.95, '#2a9d8f', '#ffd94d');
  line(c, 216, 372, 262, 330, '#6b4126', 3);         // fishing rod
  line(c, 262, 330, 262, 368, 'rgba(255,255,255,0.8)', 1.6);
  if (v === 0) cat(c, 88, 416, 0.95);                // diff: cat gone
  flower(c, 30, 446, 0.9, '#ff8fab'); flower(c, 48, 448, 0.8, '#ffd94d');
}

// ---------------------------------------------------------------- Market
function stall(c, x, y, awning, sign) {
  fillRR(c, x, y - 92, 150, 92, 6, '#8a5a33');
  fillRR(c, x + 8, y - 84, 134, 52, 4, '#5d3a1e');
  for (let i = 0; i < 6; i++) {
    c.fillStyle = i % 2 ? '#fff6e3' : awning;
    c.beginPath();
    c.moveTo(x - 8 + i * 28, y - 128); c.lineTo(x + 20 + i * 28, y - 128);
    c.lineTo(x + 14 + i * 28, y - 92); c.lineTo(x - 14 + i * 28, y - 92);
    c.closePath(); c.fill();
  }
  signBoard(c, x + 32, y - 162, 86, sign);
  line(c, x + 40, y - 132, x + 40, y - 128, '#5d3a1e', 3);
  line(c, x + 110, y - 132, x + 110, y - 128, '#5d3a1e', 3);
}
function fruitPile(c, x, y, color) {
  for (const [dx, dy] of [[0, 0], [18, 0], [36, 0], [9, -14], [27, -14], [18, -27]]) {
    disc(c, x + dx, y + dy, 10, color); disc(c, x + dx - 3, y + dy - 3, 3, 'rgba(255,255,255,0.5)');
  }
}
function paintMarket(c, v) {
  const rng = seededRng(23);
  skyGradient(c, '#3b2a63', '#8e4a7a', '#f2a65a');
  disc(c, 522, 58, 24, '#fff3d6');
  disc(c, v === 0 ? 512 : 532, 50, 20, '#4a3566'); // diff: crescent flips
  for (let i = 0; i < 22; i++) star(c, rng() * 580, rng() * 120, 2.6, 'rgba(255,233,168,0.8)');
  // rooftops behind
  house(c, 6, 238, 110, 96, '#5d4470', '#33244d');
  windowLit(c, 34, 168, 22, 26, true); windowLit(c, 72, 168, 22, 26, v === 0); // diff
  house(c, 452, 238, 116, 104, '#6b4a63', '#3a2b57');
  windowLit(c, 482, 164, 22, 26, true); windowLit(c, 520, 164, 22, 26, true);
  // ground
  c.fillStyle = '#4a3566'; c.fillRect(0, 356, 580, 96);
  c.fillStyle = 'rgba(255,201,77,0.16)';
  for (let i = 0; i < 12; i++) { c.beginPath(); c.ellipse(rng() * 580, 372 + rng() * 66, 34, 7, 0, 0, Math.PI * 2); c.fill(); }
  // lantern strings
  bunting(c, 8, 96, 290, 70, ['#ff6b6b', '#ffc94d', '#3ee6a8', '#7c5cff'], 30);
  bunting(c, 290, 70, 572, 100, ['#ffc94d', '#ff8fab', '#4cc9f0', '#ff6b6b'], 30);
  const lantern = (x, y, col) => {
    const g = c.createRadialGradient(x, y, 2, x, y, 30);
    g.addColorStop(0, 'rgba(255,200,90,0.5)'); g.addColorStop(1, 'rgba(255,200,90,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, 30, 0, Math.PI * 2); c.fill();
    c.fillStyle = col; c.beginPath(); c.ellipse(x, y, 13, 16, 0, 0, Math.PI * 2); c.fill();
    fillRR(c, x - 6, y - 20, 12, 5, 2, '#33244d'); fillRR(c, x - 6, y + 15, 12, 5, 2, '#33244d');
    line(c, x, y + 20, x, y + 30, '#ffc94d', 2.5);
  };
  lantern(120, 128, '#ff6b6b'); lantern(238, 108, '#ffc94d');
  lantern(352, 106, v === 0 ? '#3ee6a8' : '#ff8fab');  // diff: lantern colour
  lantern(468, 126, '#4cc9f0');
  // three stalls
  stall(c, 26, 356, '#e4572e', v === 0 ? 'TEA' : 'PEA');   // diff: sign
  stall(c, 215, 356, '#2a9d8f', 'SPICE');
  stall(c, 404, 356, v === 0 ? '#7c5cff' : '#e4572e', 'SILK'); // diff: awning
  fruitPile(c, 58, 330, '#f4a259'); fruitPile(c, 112, 330, '#a7c957');
  fruitPile(c, 248, 330, v === 0 ? '#f4842c' : '#d90429'); // diff: fruit colour
  fruitPile(c, 306, 330, '#bc4749');
  for (let i = 0; i < 4; i++) fillRR(c, 432 + i * 30, 292, 22, 42, 5, ['#ff8fab', '#4cc9f0', '#ffd94d', '#3ee6a8'][i]);
  // people + cat + pumpkins
  person(c, 196, 424, 1.0, '#ffc94d', v === 0 ? '#e4572e' : '#2a9d8f'); // diff: hat
  person(c, 388, 428, 0.95, '#4cc9f0', '#fff6e3');
  person(c, 96, 436, 0.8, '#ff8fab', '#7c5cff');
  if (v === 0) cat(c, 300, 420, 0.9, '#5d5a72');       // diff: cat gone
  disc(c, 492, 424, 17, '#f4842c'); disc(c, 522, 428, 13, '#e4572e');
  if (v === 1) disc(c, 462, 430, 12, '#f4a259');       // diff: extra pumpkin
  line(c, 492, 408, 494, 398, '#3f8f52', 4);
  crate(c, 18, 446, 0.9); barrel(c, 548, 446, 0.95);
  lampPost(c, 290, 448, 0.8);
}

// ---------------------------------------------------------------- Garden
function paintGarden(c, v) {
  const rng = seededRng(37);
  skyGradient(c, '#aee7ff', '#d8f3dc', '#fef9c3');
  disc(c, 516, 62, 27, '#ffe27a');
  cloud(c, 110, 56, 0.85); cloud(c, 330, 42, 0.65);
  bird(c, 210, 84, 0.9); bird(c, 252, 66, 0.75);
  // rolling lawn
  c.fillStyle = '#74c69d'; c.beginPath();
  c.moveTo(0, 250); c.quadraticCurveTo(200, 206, 400, 240);
  c.quadraticCurveTo(510, 258, 580, 238); c.lineTo(580, 452); c.lineTo(0, 452);
  c.closePath(); c.fill();
  c.fillStyle = '#95d5b2'; c.beginPath();
  c.moveTo(0, 330); c.quadraticCurveTo(290, 292, 580, 332); c.lineTo(580, 452); c.lineTo(0, 452);
  c.closePath(); c.fill();
  // blossom trees
  tree(c, 62, 300, 1.15, '#ffb7c5'); tree(c, 522, 296, 1.05, '#ff8fab');
  tree(c, 150, 268, 0.8, '#95d5b2');
  if (v === 0) { disc(c, 498, 206, 17, '#ffd6e0'); disc(c, 540, 222, 14, '#ffd6e0'); } // diff: blossom
  for (let i = 0; i < 16; i++) disc(c, rng() * 580, 120 + rng() * 180, 3, 'rgba(255,183,197,0.8)');
  // teahouse
  fillRR(c, 212, 196, 168, 118, 6, '#fff1d6');
  tri(c, 192, 204, 400, 204, 296, 132, '#386641');
  tri(c, 222, 170, 370, 170, 296, 120, '#2d6a4f');
  if (v === 0) bird(c, 296, 112, 1.0, '#386641');      // diff: roof bird gone
  windowLit(c, 232, 238, 34, 40, v === 0);             // diff: window dark
  windowLit(c, 326, 238, 34, 40, true);
  fillRR(c, 278, 246, 36, 68, 16, '#7a4a2b'); disc(c, 306, 282, 3.5, '#ffd94d');
  signBoard(c, 246, 202, 100, 'TEA HOUSE');
  // parasol + table with cups
  line(c, 452, 356, 452, 268, '#7a4a2b', 5);
  c.fillStyle = v === 0 ? '#ff6b6b' : '#4cc9f0';       // diff: parasol colour
  c.beginPath(); c.arc(452, 268, 62, Math.PI, 0); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,246,227,0.85)';
  c.beginPath(); c.arc(452, 268, 62, Math.PI * 1.28, Math.PI * 1.5); c.lineTo(452, 268); c.closePath(); c.fill();
  fillRR(c, 414, 330, 76, 10, 5, '#8a5a33'); line(c, 452, 340, 452, 372, '#8a5a33', 6);
  fillRR(c, 428, 316, 16, 14, 3, '#fff6e3');           // teapot
  disc(c, 436, 313, 5, '#e4572e');
  fillRR(c, 456, 320, 12, 10, 3, '#4cc9f0');
  if (v === 0) fillRR(c, 474, 320, 12, 10, 3, '#ff8fab'); // diff: cup gone
  person(c, 404, 386, 0.9, '#7c5cff', '#ffd94d');
  // pond with bridge, koi, lilies
  c.fillStyle = '#48cae4'; c.beginPath();
  c.ellipse(180, 392, 168, 52, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#90e0ef'; c.beginPath();
  c.ellipse(160, 380, 110, 30, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#c94f4f'; c.lineWidth = 12; c.lineCap = 'round';
  c.beginPath(); c.arc(180, 430, 92, Math.PI * 1.18, Math.PI * 1.82); c.stroke();
  c.strokeStyle = '#8a3324'; c.lineWidth = 4;
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (1.24 + i * 0.13);
    line(c, 180 + Math.cos(a) * 92, 430 + Math.sin(a) * 92, 180 + Math.cos(a) * 92, 430 + Math.sin(a) * 92 - 20, '#8a3324', 4);
  }
  const koi = (x, y, col, flip) => {
    c.fillStyle = col; c.beginPath(); c.ellipse(x, y, 17, 7, flip ? 0.4 : -0.3, 0, Math.PI * 2); c.fill();
    tri(c, x - 16, y, x - 26, y - 7, x - 26, y + 7, col);
  };
  koi(108, 398, '#f4842c', false); koi(238, 410, '#fff6e3', true);
  if (v === 0) koi(176, 424, '#e4572e', false);        // diff: koi gone
  disc(c, 84, 376, 15, '#40916c'); disc(c, 268, 384, 12, '#40916c');
  flower(c, 84, 384, 0.8, '#ff8fab');
  if (v === 0) {                                       // diff: frog gone
    disc(c, 268, 374, 9, '#74c69d'); disc(c, 264, 366, 3.5, '#74c69d'); disc(c, 272, 366, 3.5, '#74c69d');
    disc(c, 264, 366, 1.6, '#1b4332'); disc(c, 272, 366, 1.6, '#1b4332');
  }
  // stone lanterns + path + flowers
  const stoneLamp = (x, y, lit) => {
    fillRR(c, x - 6, y - 34, 12, 34, 3, '#8d99ae');
    fillRR(c, x - 13, y - 52, 26, 20, 4, lit ? '#ffd873' : '#6c757d');
    tri(c, x - 17, y - 50, x + 17, y - 50, x, y - 66, '#495057');
  };
  stoneLamp(392, 404, v === 0);                        // diff: lantern out
  stoneLamp(44, 356, true);
  c.fillStyle = '#e9e2d0';
  for (const [x, y, r] of [[330, 430, 20], [368, 442, 16], [296, 444, 15]]) {
    c.beginPath(); c.ellipse(x, y, r, r * 0.42, 0, 0, Math.PI * 2); c.fill();
  }
  if (v === 1) { c.beginPath(); c.ellipse(416, 438, 15, 6.5, 0, 0, Math.PI * 2); c.fill(); } // diff: stone
  const petals = ['#ff8fab', '#ffd94d', '#c77dff', '#ff6b6b'];
  for (let i = 0; i < 14; i++) flower(c, 16 + rng() * 548, 420 + rng() * 26, 0.75, petals[i % 4]);
  flower(c, 500, 430, 1.0, v === 0 ? '#ff6b6b' : '#4cc9f0'); // diff: flower colour
}

// ---------------------------------------------------------------- Workshop
function gear(c, x, y, r, color) {
  c.fillStyle = color;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillRect(r - 4, -5, 10, 10); c.restore();
  }
  disc(c, x, y, r, color); disc(c, x, y, r * 0.42, '#3a2b4d'); disc(c, x, y, 4, '#ffd94d');
}
function paintWorkshop(c, v) {
  const rng = seededRng(41);
  skyGradient(c, '#4a3566', '#5d4470', '#3a2b4d');
  // wall planks + floor
  c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 3;
  for (let x = 58; x < 580; x += 58) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 356); c.stroke(); }
  c.fillStyle = '#6b4126'; c.fillRect(0, 356, 580, 96);
  c.strokeStyle = 'rgba(0,0,0,0.3)';
  for (let x = 30; x < 580; x += 72) { c.beginPath(); c.moveTo(x, 356); c.lineTo(x - 18, 452); c.stroke(); }
  fillRR(c, 120, 392, 340, 44, 10, '#7c2d3e');         // rug
  fillRR(c, 136, 400, 308, 28, 8, '#9d3b52');
  // arched window with night sky
  fillRR(c, 36, 40, 118, 168, 52, '#2b2135');
  fillRR(c, 46, 50, 98, 148, 44, '#1d3557');
  for (let i = 0; i < 14; i++) star(c, 56 + rng() * 78, 62 + rng() * 120, 2.6, '#ffe9a8');
  if (v === 0) { disc(c, 116, 86, 17, '#fff3d6'); disc(c, 108, 80, 14, '#1d3557'); } // diff: moon
  line(c, 95, 50, 95, 198, '#2b2135', 6); line(c, 46, 124, 144, 124, '#2b2135', 6);
  // big wall clock (the time itself is a difference)
  clockFace(c, 292, 108, 62, v === 0 ? -2.2 : -0.9, v === 0 ? -Math.PI / 2 : 0.6);
  fillRR(c, 282, 170, 20, 74, 8, '#5a3d2b');
  line(c, 292, 178, 292, 228, '#ffd94d', 3);
  disc(c, 292, 236, 13, v === 0 ? '#ffc94d' : '#4cc9f0'); // diff: pendulum bob
  // shelves with jars, books, plant
  const shelf = (x, y, w) => { fillRR(c, x, y, w, 10, 4, '#8a5a33'); };
  shelf(392, 128, 164); shelf(392, 216, 164); shelf(36, 262, 150);
  const jar = (x, y, col) => { fillRR(c, x, y - 40, 26, 40, 7, col); fillRR(c, x + 3, y - 48, 20, 9, 3, '#5a3d2b'); };
  jar(404, 128, '#4cc9f0'); jar(440, 128, v === 0 ? '#ff8fab' : '#3ee6a8'); // diff: jar
  jar(476, 128, '#ffd94d');
  // potted plant on top shelf
  fillRR(c, 522, 102, 28, 26, 5, '#c94f4f');
  for (const a of [-0.7, -0.25, 0.25, 0.7]) {
    line(c, 536, 102, 536 + Math.sin(a) * 30, 102 - Math.cos(a) * 34, '#40916c', 5);
    disc(c, 536 + Math.sin(a) * 30, 102 - Math.cos(a) * 34, 8, '#74c69d');
  }
  if (v === 0) flower(c, 536, 84, 0.85, '#ff6b6b');    // diff: plant flower
  const bookCols = ['#c94f4f', '#2a9d8f', '#ffd94d', '#7c5cff', '#f4842c'];
  for (let i = 0; i < 5; i++) {
    fillRR(c, 402 + i * 24, 216 - 52 - (i % 2) * 6, 20, 52 + (i % 2) * 6, 3,
      i === 2 && v === 1 ? '#4cc9f0' : bookCols[i]);   // diff: book colour
  }
  gear(c, 548, 190, 24, '#c9a227');
  if (v === 0) gear(c, 508, 196, 16, '#b08968');       // diff: gear gone
  gear(c, 70, 232, 20, '#c9a227'); gear(c, 116, 240, 14, '#8d99ae');
  if (v === 0) {                                       // diff: hanging key gone
    ring(c, 156, 228, 9, '#ffd94d', 4); line(c, 156, 237, 156, 258, '#ffd94d', 5);
    line(c, 156, 250, 166, 250, '#ffd94d', 4); line(c, 156, 258, 164, 258, '#ffd94d', 4);
  }
  // poster
  fillRR(c, 176, 52, 62, 82, 4, '#fff1d6');
  if (v === 0) star(c, 207, 86, 17, '#e4572e'); else disc(c, 207, 86, 15, '#4cc9f0'); // diff: poster
  fillRR(c, 188, 112, 38, 6, 3, '#8a5a33'); fillRR(c, 194, 122, 26, 5, 2, '#b08968');
  // workbench, lamp, tools, clock parts
  fillRR(c, 168, 318, 300, 18, 6, '#8a5a33');
  fillRR(c, 184, 336, 16, 62, 4, '#6b4126'); fillRR(c, 436, 336, 16, 62, 4, '#6b4126');
  fillRR(c, 196, 352, 110, 34, 5, '#7a4a2b'); disc(c, 251, 369, 5, '#ffd94d');
  // desk lamp
  line(c, 452, 318, 428, 258, '#2e2447', 7); line(c, 428, 258, 396, 244, '#2e2447', 7);
  tri(c, 372, 228, 404, 232, 388, 262, v === 0 ? '#ffc94d' : '#8d99ae'); // diff: lamp shade
  if (v === 0) {
    const g = c.createRadialGradient(388, 262, 4, 388, 262, 86);
    g.addColorStop(0, 'rgba(255,216,115,0.4)'); g.addColorStop(1, 'rgba(255,216,115,0)');
    c.fillStyle = g; c.beginPath(); c.arc(388, 262, 86, 0, Math.PI * 2); c.fill();
  }
  clockFace(c, 250, 292, 27, -1.2, 0.8);
  gear(c, 312, 300, 17, '#c9a227'); gear(c, 348, 306, 12, '#b08968');
  if (v === 0) {                                       // diff: hammer gone
    line(c, 188, 314, 222, 288, '#d9a05b', 8);
    fillRR(c, 214, 272, 30, 17, 4, '#c3ceda');
    fillRR(c, 214, 272, 8, 17, 3, '#8d99ae');
  }
  fillRR(c, 356, 292, 34, 26, 5, '#4cc9f0');           // mug
  person(c, 128, 404, 1.05, '#2a9d8f', '#c94f4f');
  cat(c, 516, 424, 1.0, '#f4a259');
  if (v === 1) disc(c, 486, 398, 8, '#ff6b6b');        // diff: yarn ball
  line(c, 486, 398, 500, 414, '#ff6b6b', 2.5);
  lampPost(c, 44, 448, 0.85);
}

// ---------------------------------------------------------------- Observatory fair
function paintObservatory(c, v) {
  const rng = seededRng(53);
  skyGradient(c, '#141033', '#2b2a6b', '#5d4470');
  for (let i = 0; i < 60; i++) star(c, rng() * 580, rng() * 250, 1.8 + rng() * 2, 'rgba(255,243,214,0.9)');
  disc(c, 84, 66, 30, '#fff3d6'); disc(c, 70, 58, 25, '#1b1745'); // crescent moon
  if (v === 0) {                                       // diff: comet gone
    line(c, 392, 52, 448, 26, 'rgba(160,230,255,0.85)', 5);
    line(c, 396, 62, 446, 40, 'rgba(160,230,255,0.5)', 3);
    disc(c, 388, 56, 8, '#c8f4ff');
  }
  if (v === 1) star(c, 300, 44, 9, '#ffe9a8');         // diff: extra bright star
  // ringed planet
  disc(c, 520, 64, 17, '#f4a259');
  c.strokeStyle = '#ffd6a5'; c.lineWidth = 5;
  c.beginPath(); c.ellipse(520, 64, 32, 9, -0.35, 0, Math.PI * 2); c.stroke();
  if (v === 1) disc(c, 520, 64, 7, '#e4572e');         // diff: planet spot
  // hills + ground
  c.fillStyle = '#241a4d'; c.beginPath();
  c.moveTo(0, 330); c.quadraticCurveTo(180, 282, 360, 322);
  c.quadraticCurveTo(480, 348, 580, 318); c.lineTo(580, 452); c.lineTo(0, 452);
  c.closePath(); c.fill();
  c.fillStyle = '#2e2160'; c.fillRect(0, 392, 580, 60);
  // observatory dome + telescope (left)
  fillRR(c, 52, 300, 150, 104, 8, '#8d99ae');
  c.fillStyle = '#c9d4e3'; c.beginPath(); c.arc(127, 302, 78, Math.PI, 0); c.closePath(); c.fill();
  fillRR(c, 118, 224, 20, 80, 8, '#5d6b82');
  c.save(); c.translate(150, 252); c.rotate(v === 0 ? -0.62 : -0.25); // diff: telescope angle
  fillRR(c, -8, -13, 104, 26, 12, '#ffd94d');
  fillRR(c, 82, -16, 20, 32, 8, '#e4572e');
  c.restore();
  windowLit(c, 76, 352, 26, 32, v === 0);              // diff: window dark
  fillRR(c, 140, 344, 34, 60, 16, '#37415c'); disc(c, 166, 376, 3.5, '#ffd94d');
  signBoard(c, 60, 308, 134, v === 0 ? 'STAR FAIR' : 'STAR HAIR'); // diff: sign
  if (v === 0) {                                       // diff: owl gone
    disc(c, 210, 282, 14, '#8a5a33'); disc(c, 204, 278, 5, '#fff6e3'); disc(c, 216, 278, 5, '#fff6e3');
    disc(c, 204, 278, 2.2, '#241a3d'); disc(c, 216, 278, 2.2, '#241a3d');
    tri(c, 206, 286, 214, 286, 210, 292, '#ffc94d');
    tri(c, 198, 272, 204, 272, 198, 262, '#8a5a33'); tri(c, 216, 272, 222, 272, 222, 262, '#8a5a33');
  }
  // ferris wheel (right)
  const fx = 452, fy = 252, fr = 104;
  line(c, fx, fy, fx - 62, 404, '#8d99ae', 8); line(c, fx, fy, fx + 62, 404, '#8d99ae', 8);
  ring(c, fx, fy, fr, '#ffd6a5', 5); ring(c, fx, fy, fr * 0.68, 'rgba(255,214,165,0.55)', 3);
  const cabinCols = ['#ff6b6b', '#ffc94d', '#3ee6a8', '#4cc9f0', '#ff8fab', '#c77dff', '#f4842c', '#a7c957'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    const x = fx + Math.cos(a) * fr, y = fy + Math.sin(a) * fr;
    line(c, fx, fy, x, y, 'rgba(255,214,165,0.6)', 3);
    const col = i === 7 && v === 1 ? '#ffffff' : cabinCols[i]; // diff: cabin colour
    fillRR(c, x - 15, y - 2, 30, 24, 8, col);
    fillRR(c, x - 15, y - 2, 30, 8, 4, 'rgba(0,0,0,0.22)');
  }
  disc(c, fx, fy, 13, '#ffc94d'); star(c, fx, fy, 9, '#fff6e3');
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    disc(c, fx + Math.cos(a) * fr, fy + Math.sin(a) * fr, 3.4, i % 2 ? '#ffe9a8' : '#ff8fab');
  }
  // fair tent + string lights + people
  tri(c, 238, 404, 356, 404, 297, 316, v === 0 ? '#7c5cff' : '#e4572e'); // diff: tent
  tri(c, 270, 404, 324, 404, 297, 316, 'rgba(255,246,227,0.9)');
  fillRR(c, 282, 366, 30, 38, 14, '#241a3d');
  line(c, 297, 316, 297, 288, '#ffd94d', 4);
  tri(c, 297, 288, 297, 304, 322, 296, '#ff6b6b');
  bunting(c, 196, 300, 392, 322, ['#ffc94d', '#ff8fab', '#3ee6a8', '#4cc9f0'], 22);
  for (let i = 0; i < 7; i++) disc(c, 216 + i * 27, 314 + Math.sin(i) * 6, 4.5,
    i === 3 && v === 1 ? '#ff6b6b' : '#ffe9a8');       // diff: bulb colour
  person(c, 246, 442, 0.95, '#ffc94d', '#e4572e');
  person(c, 352, 446, 0.9, '#3ee6a8', '#fff6e3');
  // balloons held by the left visitor
  line(c, 232, 398, 214, 348, 'rgba(255,255,255,0.7)', 2);
  line(c, 232, 398, 238, 340, 'rgba(255,255,255,0.7)', 2);
  c.fillStyle = v === 0 ? '#ff6b6b' : '#3ee6a8';       // diff: balloon colour
  c.beginPath(); c.ellipse(212, 330, 17, 21, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#4cc9f0';
  c.beginPath(); c.ellipse(240, 322, 17, 21, 0, 0, Math.PI * 2); c.fill();
  if (v === 0) cat(c, 420, 440, 0.9, '#5d5a72');       // diff: cat gone
  pine(c, 30, 420, 0.9, '#1e4d3f'); pine(c, 556, 428, 0.8, '#1e4d3f');
  lampPost(c, 388, 448, 0.8);
}

export const SCENES = [
  {
    id: 'harbor', name: 'Harbor Dawn', tagline: 'Gulls, sails and one sleepy cat',
    seconds: 180, paint: paintHarbor,
    diffs: [
      { x: 526, y: 49, r: 30, label: 'the lighthouse flag changed colour' },
      { x: 348, y: 52, r: 34, label: 'an extra cloud drifted in' },
      { x: 118, y: 118, r: 28, label: 'a gull flew away' },
      { x: 60, y: 258, r: 30, label: 'the cottage window went dark' },
      { x: 322, y: 292, r: 30, label: 'the star left the sail' },
      { x: 442, y: 380, r: 30, label: 'the buoy sank' },
      { x: 34, y: 398, r: 30, label: 'an extra barrel appeared' },
      { x: 92, y: 398, r: 34, label: 'the dock cat wandered off' },
    ],
  },
  {
    id: 'market', name: 'Lantern Market', tagline: 'Tea, spice, silk — and peas?',
    seconds: 165, paint: paintMarket,
    diffs: [
      { x: 84, y: 181, r: 28, label: 'a rooftop window went dark' },
      { x: 352, y: 106, r: 30, label: 'a lantern changed colour' },
      { x: 101, y: 209, r: 36, label: 'TEA became PEA' },
      { x: 479, y: 246, r: 38, label: 'the silk awning changed colour' },
      { x: 266, y: 308, r: 34, label: 'oranges became apples' },
      { x: 196, y: 352, r: 28, label: 'a hat changed colour' },
      { x: 304, y: 402, r: 32, label: 'the market cat slipped away' },
      { x: 462, y: 418, r: 28, label: 'an extra pumpkin rolled in' },
      { x: 522, y: 58, r: 30, label: 'the crescent moon flipped' },
    ],
  },
  {
    id: 'garden', name: 'Garden Teahouse', tagline: 'Koi, blossom and a shy frog',
    seconds: 150, paint: paintGarden,
    diffs: [
      { x: 518, y: 214, r: 34, label: 'a blossom cluster fell' },
      { x: 296, y: 112, r: 28, label: 'the roof bird flew off' },
      { x: 249, y: 258, r: 30, label: 'a teahouse window went dark' },
      { x: 452, y: 238, r: 40, label: 'the parasol changed colour' },
      { x: 480, y: 325, r: 26, label: 'a teacup vanished' },
      { x: 176, y: 420, r: 32, label: 'a koi swam away' },
      { x: 268, y: 372, r: 26, label: 'the frog hopped off' },
      { x: 392, y: 362, r: 28, label: 'a stone lantern went out' },
      { x: 416, y: 438, r: 28, label: 'an extra stepping stone' },
      { x: 500, y: 414, r: 28, label: 'a flower changed colour' },
    ],
  },
  {
    id: 'workshop', name: "Clockmaker's Workshop", tagline: 'Gears, jars and borrowed time',
    seconds: 135, paint: paintWorkshop,
    diffs: [
      { x: 114, y: 84, r: 30, label: 'the moon left the window' },
      { x: 292, y: 108, r: 44, label: 'the big clock tells a new time' },
      { x: 292, y: 236, r: 26, label: 'the pendulum bob changed colour' },
      { x: 453, y: 106, r: 28, label: 'a jar changed colour' },
      { x: 536, y: 72, r: 28, label: 'the plant lost its flower' },
      { x: 460, y: 188, r: 30, label: 'a book changed colour' },
      { x: 508, y: 196, r: 26, label: 'a gear went missing' },
      { x: 158, y: 242, r: 28, label: 'the hanging key vanished' },
      { x: 207, y: 86, r: 30, label: 'the poster picture changed' },
      { x: 388, y: 244, r: 32, label: 'the desk lamp went out' },
      { x: 212, y: 296, r: 30, label: 'the hammer vanished' },
      { x: 486, y: 398, r: 26, label: 'a ball of yarn appeared' },
    ],
  },
  {
    id: 'observatory', name: 'Star Fair Observatory', tagline: 'Comets, cabins and cosmic hair',
    seconds: 120, paint: paintObservatory,
    diffs: [
      { x: 416, y: 44, r: 38, label: 'the comet streaked away' },
      { x: 300, y: 44, r: 28, label: 'a bright star appeared' },
      { x: 520, y: 64, r: 32, label: 'the planet grew a spot' },
      { x: 196, y: 218, r: 40, label: 'the telescope swung round' },
      { x: 89, y: 368, r: 28, label: 'an observatory window went dark' },
      { x: 127, y: 323, r: 42, label: 'STAR FAIR became STAR HAIR' },
      { x: 210, y: 278, r: 28, label: 'the owl flew off' },
      { x: 548, y: 220, r: 34, label: 'a ferris cabin turned white' },
      { x: 297, y: 356, r: 42, label: 'the tent changed colour' },
      { x: 297, y: 320, r: 26, label: 'a string bulb turned red' },
      { x: 212, y: 330, r: 30, label: 'a balloon changed colour' },
      { x: 424, y: 422, r: 32, label: 'the fair cat slipped away' },
    ],
  },
];
