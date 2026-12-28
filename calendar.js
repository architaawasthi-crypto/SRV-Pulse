/* Draws the monthly engagement calendar as a picture. */
(() => {
const LOGO = 'M75.8 78.2L75.8 84.5L75.0 84.5L75.0 78.2C75.0 77.0 74.1 76.1 72.9 76.1C71.8 76.1 70.8 77.0 70.8 78.2L70.8 84.5L70.1 84.5L70.1 78.2C70.1 77.0 69.1 76.1 68.0 76.1C66.8 76.1 65.9 77.0 65.9 78.2L65.9 84.5L65.1 84.5L65.1 78.2C65.1 76.6 66.4 75.3 68.0 75.3C69.0 75.3 70.0 75.9 70.5 76.7C71.0 75.9 71.9 75.3 72.9 75.3C74.5 75.3 75.8 76.6 75.8 78.2z M85.0 75.3L89.6 75.3L89.6 76.1L85.0 76.1C83.0 76.1 81.4 77.6 81.2 79.5L89.6 79.5L89.6 80.3L81.2 80.3C81.4 82.2 83.0 83.7 85.0 83.7L89.6 83.7L89.6 84.5L85.0 84.5C82.4 84.5 80.4 82.4 80.4 79.9C80.4 77.3 82.4 75.3 85.0 75.3z M103.3 79.9C103.3 82.4 101.3 84.5 98.7 84.5L94.2 84.5L94.2 79.5L94.9 79.5L94.9 83.7L98.7 83.7C100.8 83.7 102.5 82.0 102.5 79.9C102.5 77.8 100.8 76.1 98.7 76.1L94.2 76.1L94.2 75.3L98.7 75.3C101.3 75.3 103.3 77.3 103.3 79.9z M109.4 76.1L109.4 83.7L110.2 83.7L110.2 84.5L107.9 84.5L107.9 83.7L108.7 83.7L108.7 76.1L107.9 76.1L107.9 75.3L110.2 75.3L110.2 76.1L109.4 76.1z M119.9 75.3L125.1 84.5L124.2 84.5L119.9 77.0L115.7 84.5L114.8 84.5L119.9 75.3z M48.3 14.0C50.7 14.0 52.9 12.7 54.0 10.6L56.3 6.2L16.7 6.3C7.5 6.3 0.0 13.8 0.0 23.0C0.0 32.0 7.2 39.3 16.1 39.6L16.1 39.6L16.2 39.6C16.4 39.6 16.5 39.6 16.7 39.6L39.4 39.6C44.4 39.6 48.4 43.6 48.4 48.6C48.4 53.5 44.4 57.5 39.4 57.5L2.0 57.6L4.3 61.9C5.3 64.0 7.5 65.3 9.8 65.3L39.2 65.3L39.4 65.3C48.6 65.3 56.1 57.8 56.1 48.6C56.1 39.4 48.6 31.9 39.4 31.9L16.5 31.9C11.7 31.8 7.7 27.8 7.7 23.0C7.7 18.0 11.7 14.0 16.7 14.0L22.5 14.0L48.3 14.0z M105.8 31.9L74.1 31.9L74.1 31.5L74.1 31.5L74.1 14.0L105.8 14.0C110.8 14.0 114.8 18.0 114.8 23.0C114.8 27.9 110.8 31.9 105.8 31.9zM122.5 23.0C122.5 13.8 115.0 6.3 105.8 6.3L66.4 6.3L66.3 57.3C66.3 59.7 67.6 61.8 69.7 62.9L74.1 65.2L74.1 39.6L101.3 39.6L116.8 65.2L119.4 61.0C120.6 59.0 120.5 56.5 119.3 54.4L110.0 39.1C117.2 37.2 122.5 30.7 122.5 23.0z M189.8 10.0L162.3 60.3L134.7 9.5C133.5 7.5 131.3 6.2 129.0 6.2L124.0 6.3L154.3 61.9C155.4 64.0 157.6 65.3 160.0 65.2L164.6 65.2C167.0 65.3 169.2 64.0 170.3 61.9L198.7 10.0L189.8 10.0z M200.0 0.0L185.7 8.2L200.0 16.5L200.0 0.0z';
/* The same SRV red every month. Only the drawings change. */
const DARK = '#8f0206', MAIN = '#c40205';
const LOOKS = {
  christmas: 'Christmas', fireworks: 'New Year fireworks', kites: 'Kites',
  hearts: 'Hearts', holi: 'Holi colours', spring: 'Spring leaves',
  summer: 'Summer sun', monsoon: 'Monsoon', marigold: 'Marigold festive', diwali: 'Diwali'
};
const MONTHLY = ['fireworks', 'hearts', 'holi', 'spring', 'summer', 'monsoon', 'monsoon', 'kites', 'marigold', 'marigold', 'diwali', 'christmas'];
const KINDS = { festive: ['Festive / Recognised Day', '#fdf0c6', '#f5cf74', '#0b1560', '#c8102e', '#ffc93c'], friday: ['Fun Friday', '#e9f7ca', '#c6e38c', '#0b1560', '#c8102e', '#c9e59a'], hr: ['HR Initiatives / Awareness', '#2f7bff', '#0050e0', '#ffffff', '#ffd23f', '#0b61ff'] };
const ICONS = {
  Cake: 'M11 3h2v5h-2zM6 4h2v4H6zM16 4h2v4h-2zM4 9h16a2 2 0 0 1 2 2v3c-2 1.5-3-.5-5-.5s-3 2-5 2-3-2-5-2-3 2-5 .5v-3a2 2 0 0 1 2-2zM2 16c2 1.2 3.5-.5 5-.5s3 2 5 2 3.5-2 5-2 3 1.7 5 .5v5H2z',
  Layers: 'M12 2l10 5-10 5L2 7zM4.5 11L12 14.8 19.5 11 22 12.300l-10 5-10-5zM4.5 16L12 19.8 19.5 16 22 17.300l-10 5-10-5z',
  Rocket: 'M21 3c-6 0-10 3-12.5 7L4 11l-1.5 3 4 .5 3 3 .5 4L13 20l1-4.500C18 13 21 9 21 3zM15 7a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM5.5 16C4 17 3.5 19 3.5 20.5 5 20.5 7 20 8 18.500z',
  Heart: 'M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.5-10 13z',
  Trophy: 'M7 3h10v2h4v3c0 3-2 4.5-4.5 4.700A5.5 5.5 0 0 1 13 15.400V18h4v3H7v-3h4v-2.600a5.5 5.5 0 0 1-3.5-2.700C5 12.5 3 11 3 8V5h4zM5 7v1c0 1.5.8 2.3 2 2.600V7zM19 7h-2v3.600c1.2-.3 2-1.1 2-2.600z',
  Ribbon: 'M12 2c-3 0-4.5 1.8-4.5 4.2 0 2 1 3.8 2.6 6.300L5 20.5 8.5 22 12 15.8 15.5 22l3.5-1.5-5.1-8c1.6-2.5 2.6-4.3 2.6-6.300C16.5 3.8 15 2 12 2zM12 4.500c1.3 0 1.9.7 1.9 1.9 0 1-.6 2.2-1.9 4.2-1.3-2-1.9-3.2-1.9-4.2 0-1.2.6-1.9 1.9-1.900z',
  People: 'M12 4a3.3 3.3 0 1 1 0 6.600A3.3 3.3 0 0 1 12 4zM5 7a2.6 2.6 0 1 1 0 5.200A2.6 2.6 0 0 1 5 7zM19 7a2.6 2.6 0 1 1 0 5.200A2.6 2.6 0 0 1 19 7zM6.5 20v-3.500c0-3 2.5-4.8 5.5-4.800s5.5 1.8 5.5 4.800V20zM.8 20v-3c0-2.3 1.7-3.8 4.2-3.8.5 0 .9.1 1.3.2A6 6 0 0 0 5 17v3zM23.2 20v-3c0-2.3-1.7-3.8-4.2-3.8-.5 0-.9.1-1.3.2A6 6 0 0 1 19 17v3z',
  Gift: 'M3 8h8v4H3zM13 8h8v4h-8zM4 13h7v8H4zM13 13h7v8h-7zM11.5 7C6 7 5.5 2 8.5 2 10.5 2 11.7 4 12 5.5 12.3 4 13.5 2 15.5 2c3 0 2.5 5-3 5z',
  Tree: 'M12 1l1.5 3H16l-1.5 1L19 10h-2.500l4 5H17l5 5h-8v3h-4v-3H2l5-5H3.500l4-5H5l4.5-5L8 4h2.500z',
  Sparkle: 'M12 1l2 7.500L20 4l-4.5 6L23 12l-7.5 2L20 20l-6-4.500L12 23l-2-7.500L4 20l4.5-6L1 12l7.5-2L4 4l6 4.500z',
  Book: 'M2 4c4-1.5 7-1 9.3.8V20C9 18.3 6 17.8 2 19zM22 4c-4-1.5-7-1-9.3.8V20c2.3-1.7 5.3-2.2 9.3-1z',
  Ball: 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zM12 7.500L8 10.4 9.5 15h5l1.5-4.600z',
  Music: 'M9 3l12-2v15a3.5 3 0 1 1-2.5-2.900V6.500L11.5 7.700V19A3.5 3 0 1 1 9 16.100z',
  Food: 'M5 2h1.500v6H8V2h1.500v6H11V2h1.200v8a3 3 0 0 1-2.2 2.900V22H7v-9.100A3 3 0 0 1 4 10V2zM16 2c3 1 4.5 5 4.5 11H18v9h-3V2z',
  Star: 'M12 1.500l3.2 7 7.6.8-5.7 5.1 1.6 7.500L12 18l-6.7 3.9 1.6-7.500L1.2 9.300l7.6-.8z'
};
const GUESS = [[/tree|christmas|xmas/, 'Tree'], [/giv|donat|gift|santa|charity/, 'Gift'], [/health|yoga|wellness|check ?up|blood|medical/, 'Heart'], [/cancer|awareness/, 'Ribbon'], [/launch|orbit/, 'Rocket'], [/spotlight|award|recogni|r ?& ?r|winner/, 'Trophy'], [/book|read/, 'Book'], [/policy|episode|training|session|workshop|learn/, 'Layers'], [/townhall|town hall|referral|nominat|team|connect|meet/, 'People'], [/cricket|sport|game|match|tournament|badminton|carrom/, 'Ball'], [/music|dance|garba|karaoke|sing/, 'Music'], [/lunch|food|potluck|dinner|breakfast/, 'Food'], [/birthday|foundation|anniversary|cake/, 'Cake'], [/celebrat|new year|rewind|diwali|festival|holi|eid|day/, 'Sparkle']];
const iconFor = n => (GUESS.find(([r]) => r.test(n.toLowerCase())) || [0, 'Star'])[1];

/* ---------- Decorations ---------- */
function art(c, look) {
  const gold = '#ffd98a', cream = '#fff2cf', at = (x, y, k, f, r = 0) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, k); f(); c.restore(); };
  const blob = (x, y, r, col, a = 1) => { c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.globalAlpha = 1; };
  const shape = (d, col) => { c.fillStyle = col; c.fill(new Path2D(d)); }, line = (d, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke(new Path2D(d)); };
  const spark = (x, y, r, col = gold) => at(x, y, r, () => shape('M0-1L.18-.18 1 0 .18.18 0 1-.18.18-1 0-.18-.18z', col));
  const burst = (x, y, r, col) => { c.strokeStyle = col; c.lineWidth = 3; c.lineCap = 'round'; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, q = i % 2 ? .75 : 1; c.beginPath(); c.moveTo(x + Math.cos(a) * r * .3, y + Math.sin(a) * r * .3); c.lineTo(x + Math.cos(a) * r * q, y + Math.sin(a) * r * q); c.stroke(); blob(x + Math.cos(a) * r * (q + .12), y + Math.sin(a) * r * (q + .12), 3, cream); } };
  const flake = (x, y, r) => { for (let i = 0; i < 3; i++) at(x, y, r, () => line('M0-1V1M-.25-.8L0-.55 .25-.8M-.25 .8L0 .55 .25 .8', '#ffffffcc', .13), i * Math.PI / 3); };
  const tree = (x, y, k, col) => at(x, y, k, () => { shape('M-4 0h8v12h-8z', '#7a4312'); shape('M0-100L22-66H12L32-38H18L44 0H-44L-18-38H-32L-12-66H-22z', col); [[0, -74], [-10, -50], [12, -44], [-20, -14], [2, -22], [24, -10]].forEach(([a, b]) => blob(a, b, 3.5, cream)); spark(0, -104, 13, '#fff0a8'); });
  const gift = (x, y, k) => at(x, y, k, () => { shape('M-60-52H60V40H-60z', '#d0121d'); shape('M-68-74H68V-46H-68z', '#ec2a33'); shape('M-12-74H12V40H-12z', gold); shape('M0-74C-50-74-58-120-26-118-10-117 0-96 0-74 0-96 10-117 26-118 58-120 50-74 0-74z', gold); shape('M-8-78C-32-80-38-104-24-104-14-103-9-90-8-78zM8-78C32-80 38-104 24-104 14-103 9-90 8-78z', '#c98a1c'); });
  const pine = (x, y, k, r) => at(x, y, k, () => { line('M0 0L0-110', '#5b3a16', 4); for (let i = 0; i < 10; i++) { const h = -8 - i * 11, q = 34 - i * 1.6; line(`M0 ${h}L${-q} ${h - 20}M0 ${h}L${q} ${h - 20}`, i % 2 ? '#2f7d3a' : '#1f5e2b', 5); } }, r);
  const kite = (x, y, k, a, b, r) => at(x, y, k, () => { shape('M0-60L42 0 0 60-42 0z', a); shape('M0-60L42 0H0zM0 60L-42 0H0z', b); line('M0-60V60M-42 0H42', '#ffffffaa', 2); line('M0 60C20 80-20 100 0 122', cream, 3); shape('M0 84l12-6v14zM0 84l-12-6v14zM0 112l10-6v12zM0 112l-10-6v12z', gold); }, r);
  const heart = (x, y, k, col, r = 0) => at(x, y, k, () => shape('M0 30C-34 6-40-8-40-20A20 20 0 0 1 0-26 20 20 0 0 1 40-20C40-8 34 6 0 30z', col), r);
  const splash = (x, y, r, col) => { blob(x, y, r, col, .85); for (let i = 0; i < 11; i++) { const a = i * .57, d = r * (1.05 + (i % 3) * .28); blob(x + Math.cos(a) * d, y + Math.sin(a) * d, r * (.26 - (i % 4) * .045), col, .85); } };
  const leaf = (x, y, k, col, r) => at(x, y, k, () => { shape('M0 0C-30-20-30-60 0-90 30-60 30-20 0 0z', col); line('M0 0V-76', '#ffffff88', 2.5); }, r);
  const flower = (x, y, k, col) => at(x, y, k, () => { for (let i = 0; i < 6; i++) at(0, 0, 1, () => { c.fillStyle = col; c.beginPath(); c.ellipse(0, -18, 10, 16, 0, 0, 7); c.fill(); }, i * Math.PI / 3); blob(0, 0, 9, '#ffcf3f'); });
  const cloud = (x, y, k, col) => at(x, y, k, () => { c.fillStyle = col; c.beginPath(); c.arc(-34, 0, 24, 0, 7); c.arc(-6, -18, 32, 0, 7); c.arc(30, -4, 26, 0, 7); c.rect(-34, 0, 64, 24); c.fill(); });
  const marigold = (x, y, r) => { for (let q = 3; q > 0; q--) for (let i = 0; i < 6 + q * 3; i++) { const a = i * Math.PI * 2 / (6 + q * 3) + q; blob(x + Math.cos(a) * r * q * .27, y + Math.sin(a) * r * q * .27, r * .26, ['#ffd23f', '#ffae1a', '#f78a0c'][q - 1]); } blob(x, y, r * .22, '#ffe88a'); };
  const garland = (x1, x2, y, sag, r) => { const n = Math.round((x2 - x1) / (r * 1.7)); for (let i = 0; i <= n; i++) { const t = i / n, px = x1 + (x2 - x1) * t, py = y + sag * 4 * t * (1 - t); i % 4 === 3 ? leaf(px, py + r, r / 48, '#3f9a4a', Math.PI) : marigold(px, py, r); } };
  const diya = (x, y, k) => at(x, y, k, () => { const g = c.createRadialGradient(0, -44, 4, 0, -44, 70); g.addColorStop(0, '#ffe9a0cc'); g.addColorStop(1, '#ffb84000'); c.fillStyle = g; c.fillRect(-80, -120, 160, 150); shape('M0-76C16-52 14-34 0-30-14-34-16-52 0-76z', '#ffb52e'); shape('M0-60C8-46 7-37 0-34-7-37-8-46 0-60z', '#fff3b8'); shape('M-58-26C-40-32 40-32 58-26 50 14 26 24 0 24S-50 14-58-26z', '#c65a1c'); shape('M-58-26C-40-34 40-34 58-26 40-18-40-18-58-26z', '#f0a040'); [-32, -11, 11, 32].forEach(q => blob(q, -2, 4, cream)); });
  const lantern = (x, y, k, col) => at(x, y, k, () => { line('M0-120V-50', gold, 3); shape('M-14-52H14L36-22V16L14 44H-14L-36 16V-22z', col); shape('M-36-22H36V-14H-36zM-36 8H36V16H-36z', gold); [-10, 0, 10].forEach(q => line(`M${q} 46V78`, gold, 3)); });
  if (look === 'christmas') { c.fillStyle = '#ffffff33'; c.beginPath(); c.ellipse(1070, 205, 300, 62, 0, 0, 7); c.fill(); tree(905, 142, 1.12, '#1f7a3b'); tree(985, 154, .85, '#2c9a4d'); tree(1262, 146, 1, '#1f7a3b'); gift(1180, 132, .42); gift(1098, 146, .3); [[835, 48, 11], [1060, 40, 13], [1150, 70, 10], [1330, 62, 13], [1040, 98, 9]].forEach(p => flake(...p)); }
  if (look === 'fireworks') { burst(900, 80, 52, '#ffd34d'); burst(1040, 62, 40, '#ff7aa2'); burst(1160, 104, 56, '#7fe0ff'); burst(1282, 64, 38, '#b8ff9e'); [[970, 130, 11], [1090, 130, 9], [1240, 140, 11], [845, 140, 9]].forEach(p => spark(...p)); }
  if (look === 'kites') { kite(900, 70, .75, '#ff9d2e', '#fff', .3); kite(1040, 88, .62, '#fff', '#2fae63', -.25); kite(1168, 66, .74, '#4fb3e8', '#ffd34d', .2); kite(1288, 92, .58, '#2fae63', '#fff', -.3); cloud(970, 150, .6, '#ffffff33'); cloud(1230, 156, .7, '#ffffff33'); }
  if (look === 'hearts') { heart(890, 92, 1.1, '#ffd1df', -.2); heart(985, 62, .7, '#ff8fb1', .2); heart(1085, 104, 1.3, '#fff', .05); heart(1190, 60, .8, '#ffb3c9', -.15); heart(1286, 104, 1.05, '#ff8fb1', .2); [[940, 142, 9], [1140, 146, 9], [1240, 140, 9]].forEach(p => spark(...p)); }
  if (look === 'holi') { splash(890, 88, 34, '#ffce2e'); splash(1000, 78, 40, '#ff8fc0'); splash(1110, 100, 32, '#35d0ba'); splash(1205, 72, 38, '#5aa9ff'); splash(1300, 104, 30, '#6fd34a'); }
  if (look === 'spring') { [[880, 150, .9, -.4], [900, 150, 1.1, .1], [1100, 156, 1, -.2], [1125, 156, .8, .4], [1300, 150, 1, .2]].forEach(([x, y, k, r]) => leaf(x, y, k, '#a8e08a', r)); flower(985, 92, 1.2, '#ffb3cf'); flower(1040, 128, .8, '#fff'); flower(1210, 86, 1.25, '#fff'); flower(1252, 132, .8, '#ffd76a'); }
  if (look === 'summer') { for (let i = 0; i < 12; i++) at(1080, 92, 1, () => shape('M-8-52H8L0-78z', '#ffe08a'), i * Math.PI / 6); blob(1080, 92, 44, '#ffd23f'); cloud(930, 118, 1, '#ffffffdd'); cloud(1235, 104, 1.15, '#ffffffdd'); }
  if (look === 'monsoon') { cloud(915, 72, 1, '#dcecff'); cloud(1245, 76, 1.1, '#dcecff'); [860, 890, 920, 950, 1195, 1225, 1255, 1285].forEach((x, i) => line(`M${x} ${112 + i % 2 * 12}l-8 20`, '#9fd6ff', 4)); at(1080, 118, 1, () => { shape('M-72 0C-68-56-36-80 0-80S68-56 72 0C60-12 48-12 36 0 24-12 12-12 0 0-12-12-24-12-36 0-48-12-60-12-72 0z', '#ffd23f'); shape('M-36 0C-34-44-18-74 0-80 18-74 34-44 36 0 24-12 12-12 0 0-12-12-24-12-36 0z', '#ff9d2e'); line('M0 0V40C0 54 18 54 18 40', cream, 5); }); }
  if (look === 'marigold') { garland(840, 1090, 26, 26, 15); garland(1090, 1335, 26, 26, 15); diya(1090, 150, .62); marigold(960, 132, 24); marigold(1220, 132, 24); [[900, 120, 9], [1290, 120, 9]].forEach(p => spark(...p)); }
  if (look === 'diwali') { lantern(890, 88, .7, '#ff8a2a'); lantern(1290, 88, .7, '#ff5d8f'); diya(1000, 146, .75); diya(1090, 136, .95); diya(1182, 146, .75); [[950, 60, 12], [1050, 40, 9], [1140, 46, 11], [1232, 64, 9]].forEach(p => spark(...p)); }
  [[22, 60], [1650, 150], [20, 150]].forEach(([x, y]) => spark(x, y, 9));
  return () => {
    const x = 1552, y = 858; c.beginPath(); c.rect(0, 0, 1670, 861); c.clip();
    if (look === 'christmas') { pine(1452, 846, .7, -1.2); pine(1618, 800, 1, .25); pine(1500, 850, .8, -.7); gift(1560, 826, .85); blob(1478, 838, 18, '#f0502a'); spark(1472, 832, 6, cream); }
    else if (look === 'fireworks') { burst(1550, 790, 56, '#f0a92a'); burst(1470, 835, 30, '#ff5d8f'); }
    else if (look === 'kites') { kite(1560, 770, .85, '#ff9d2e', '#2fae63', .3); }
    else if (look === 'hearts') { heart(x, 812, 1.5, '#e6396f', .1); heart(1470, 838, .8, '#ff8fb1', -.2); }
    else if (look === 'holi') { splash(1560, 806, 36, '#ff4f8b'); splash(1480, 836, 20, '#ffce2e'); splash(1606, 846, 16, '#35d0ba'); }
    else if (look === 'spring') { leaf(1500, y, 1, '#5fb86a', -.7); leaf(1600, y, 1, '#3f9a4a', .6); flower(x, 814, 1.7, '#ff8fb8'); }
    else if (look === 'summer') { for (let i = 0; i < 12; i++) at(x, 806, .8, () => shape('M-8-52H8L0-78z', '#ffc23a'), i * Math.PI / 6); blob(x, 806, 36, '#ffd23f'); }
    else if (look === 'monsoon') { cloud(x, 806, 1.1, '#a9cdf0'); [1520, 1552, 1584].forEach(q => line(`M${q} 840l-7 16`, '#2f6fa8', 4)); }
    else if (look === 'marigold') { marigold(1520, 836, 28); marigold(1586, 826, 36); leaf(1470, 852, .6, '#3f9a4a', -1); }
    else { diya(1560, 832, 1.05); diya(1466, 846, .6); }
  };
}

/* ---------- The calendar ---------- */
function draw(canvas, { month, items, look }) {
  const K = 1.5, W = 1670, H = 942; canvas.width = W * K; canvas.height = H * K;
  const c = canvas.getContext('2d'); c.scale(K, K);
  const [Y, M] = month.split('-').map(Number), key = LOOKS[look] ? look : MONTHLY[M - 1], dark = DARK, main = MAIN;
  const font = (s, w = 700, i = '') => { c.font = `${i} ${w} ${s}px Figtree, "Segoe UI", sans-serif`; };
  const say = (t, x, y, col, s, w = 700, al = 'left', i = '') => { font(s, w, i); c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(t, x, y); return c.measureText(t).width; };
  const box = (x, y, w, h, r, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  const g = c.createRadialGradient(760, 90, 60, 835, 470, 1000); g.addColorStop(0, main); g.addColorStop(1, dark); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.globalAlpha = .1; c.fillStyle = '#fff'; [[1500, 40, 260], [140, 60, 190], [700, 20, 170]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }); c.globalAlpha = 1;
  const corner = art(c, key);
  /* heading */
  c.save(); c.translate(92, 76); c.rotate(-.12); c.strokeStyle = '#fff'; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); c.roundRect(-34, -28, 68, 62, 10); c.moveTo(-34, -8); c.lineTo(34, -8); c.moveTo(-16, -38); c.lineTo(-16, -22); c.moveTo(16, -38); c.lineTo(16, -22); c.stroke(); c.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(-17 + i % 3 * 17, 6 + (i > 2) * 15, 4, 0, 7); c.fill(); } c.restore();
  const name = new Date(Date.UTC(Y, M - 1, 1)).toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' }).toUpperCase(), w = say(name, 176, 46, '#fff', 66, 900); say(String(Y), 176 + w + 20, 46, '#ffe9a6', 66, 900);
  say('Employee Engagement Calendar  •  SRV Media', 178, 96, '#fff', 30, 700);
  c.fillStyle = '#fdeeb4'; c.beginPath(); c.moveTo(166, 126); for (let i = 0; i <= 12; i++) c.lineTo(166 + i * 48.5, 121 + (i * 7 % 5)); c.lineTo(752, 134); c.lineTo(741, 146); c.lineTo(749, 162); for (let i = 12; i >= 0; i--) c.lineTo(166 + i * 48, 167 + (i * 5 % 4)); c.lineTo(174, 152); c.lineTo(162, 142); c.closePath(); c.fill();
  say('Engage    •    Connect    •    Celebrate', 456, 145, dark, 28, 800, 'center', 'italic');
  c.save(); c.translate(1356, 40); c.scale(1.2, 1.2); c.fillStyle = '#fff'; c.fill(new Path2D(LOGO)); c.restore();
  /* panel */
  c.shadowColor = '#0006'; c.shadowBlur = 18; box(20, 180, 1630, 740, 26, '#fff'); c.shadowBlur = 0; c.shadowColor = 'transparent';
  const X = 38, CW = 1594 / 7, T = 236, open = items.filter(a => !a.day), B = open.length ? 818 : 860, days = new Date(Date.UTC(Y, M, 0)).getUTCDate(), off = (new Date(Date.UTC(Y, M - 1, 1)).getUTCDay() + 6) % 7, R = Math.ceil((off + days) / 7), RH = (B - T) / R;
  box(X, 194, 1594, 42, [18, 18, 0, 0], main); ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'].forEach((d, i) => { say(d, X + CW * (i + .5), 216, '#fff', 23, 800, 'center'); if (i) { c.fillStyle = '#ffffff99'; c.fillRect(X + CW * i, 194, 1.5, 42); } });
  c.strokeStyle = '#3b4a9c'; c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i <= 7; i++) { c.moveTo(X + CW * i, T); c.lineTo(X + CW * i, B); } for (let i = 1; i <= R; i++) { c.moveTo(X, T + RH * i); c.lineTo(X + 1594, T + RH * i); } c.stroke();
  const wrap = (t, max) => { const out = []; let l = ''; t.split(/\s+/).forEach(q => { const n = l ? l + ' ' + q : q; if (l && c.measureText(n).width > max) { out.push(l); l = q; } else l = n; }); out.push(l); return out; };
  function card(a, x, y, cw, ch) {
    const k = KINDS[a.kind] || KINDS.festive, gr = c.createLinearGradient(x, y, x, y + ch); gr.addColorStop(0, k[1]); gr.addColorStop(1, k[2]); box(x, y, cw, ch, 13, gr);
    const is = Math.min(46, ch - 12, cw * .23), tx = x + is + 14, tw = cw - is - 20; c.save(); c.translate(x + 8, y + (ch - is) / 2); c.scale(is / 24, is / 24); c.fillStyle = k[4]; c.fill(new Path2D(ICONS[a.icon] || ICONS[iconFor(a.name)]), 'evenodd'); c.restore();
    const note = [a.place && `(${a.place})`, a.tentative && '(Tentative)'].filter(Boolean); let s = 22, lines;
    for (; s > 8; s -= .5) {
      font(s, 800); const n = wrap(a.name, tw); let fits = n.every(l => c.measureText(l).width <= tw); font(s * .86, 600, 'italic'); const p = note.flatMap(q => wrap(q, tw)); fits = fits && p.every(l => c.measureText(l).width <= tw);
      lines = [...n.map(t => [t, s, 0]), ...p.map(t => [t, s * .86, 1])]; if (fits && lines.reduce((q, l) => q + l[1] * 1.13, 0) <= ch - 8) break;
    }
    let ty = y + (ch - lines.reduce((q, l) => q + l[1] * 1.13, 0)) / 2; lines.forEach(([t, z, it]) => { say(t, tx + tw / 2, ty + z * .58, k[3], z, it ? 600 : 800, 'center', it ? 'italic' : ''); ty += z * 1.13; });
  }
  let lastBusy = false;
  for (let d = 1; d <= days; d++) {
    const i = off + d - 1, x = X + CW * (i % 7), y = T + RH * Math.floor(i / 7), here = items.filter(a => a.day && +a.day.slice(8) === d);
    say(String(d), x + 14, y + 19, here.length ? '#e0101c' : '#0b1560', 27, 800);
    if (here.length && i >= R * 7 - 2) lastBusy = true;
    const top = here.length > 1 ? 34 : 33, h = (RH - top - 5 - (here.length - 1) * 3) / here.length; here.forEach((a, n) => card(a, x + 5, y + top + n * (h + 3), CW - 10, h));
  }
  if (open.length) { box(X, B + 1, 1594, 41, 0, '#fff7dd'); let t = 'Dates to be confirmed:  ' + open.map(a => a.name + (a.place ? ` (${a.place})` : '')).join('   •   '), s = 23; for (font(s, 700); s > 12 && c.measureText(t).width > 1560; font(s, 700)) s -= .5; say(t, X + 16, B + 22, '#0b1560', s, 700); }
  /* key */
  box(30, 861, 1610, 54, [0, 0, 20, 20], '#fdeaec'); let lx = 98;
  Object.values(KINDS).forEach((k, i) => { if (i) { c.fillStyle = '#e0101c'; c.fillRect(lx - 34, 876, 2, 26); } box(lx, 871, 35, 35, 8, k[5]); lx += 50 + say(k[0], lx + 50, 889, '#0b1560', 22, 600) + 72; });
  say('Same Team  •  Bigger Dreams', 1160, 889, dark, 25, 800, 'left', 'italic');
  if (!lastBusy && !(R * 7 - off - days < 2 && open.length)) { c.save(); corner(); c.restore(); }
}
window.SRVCalendar = { draw, iconFor, icons: Object.keys(ICONS), kinds: Object.entries(KINDS).map(([k, v]) => [k, v[0], v[2]]), looks: Object.entries(LOOKS), defaultLook: m => MONTHLY[+m.slice(5) - 1] };
})();
