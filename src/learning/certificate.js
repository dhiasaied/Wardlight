import { certificateRef, certificateTitle } from './progress.js';
import { annex, core, courseById, isCore } from '../data/courses.js';

export const CERT_W = 2000;
export const CERT_H = 1414;
const DISPLAY = '"Familjen Grotesk Variable", sans-serif';
const TEXT = '"Atkinson Hyperlegible Next Variable", sans-serif';

function wrap(ctx, text, max) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > max) { lines.push(line); line = word; } else line = next;
  }
  return [...lines, line];
}

/** Draws the house with its lamps. Lit rooms are the courses this certificate covers. */
function house(ctx, x, y, s, lit) {
  const r = (a, b, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x + a * s, y + b * s, w * s, h * s); };
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.moveTo(x - 4 * s, y + 30 * s); ctx.lineTo(x + 50 * s, y); ctx.lineTo(x + 104 * s, y + 30 * s); ctx.fill();
  r(0, 30, 100, 70, '#FFFFFF');
  r(43, 3, 14, 14, lit.all ? '#FFC738' : '#8FA3BC');
  const rooms = [['m1', 8, 38], ['m3', 38, 38], ['m4', 68, 38], ['m2', 8, 69], ['hall', 38, 69], ['m5', 68, 69]];
  for (const [id, a, b] of rooms) r(a, b, 24, id === 'hall' ? 31 : 24, lit[id] || id === 'hall' ? '#FFC738' : '#2C4163');
}

/** The annex: two floors of four rooms, in the order they stand in. */
function annexHouse(ctx, x, y, s, id) {
  const r = (a, b, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x + a * s, y + b * s, w * s, h * s); };
  r(-4, 22, 108, 7, '#FFFFFF'); r(0, 30, 100, 70, '#FFFFFF');
  ['m9', 'm10', 'm11', 'm13', 'm6', 'm7', 'm8', 'm12'].forEach((k, i) => r(6 + (i % 4) * 22.7, i < 4 ? 37 : 69, 20, 25, k === id ? '#FFC738' : '#2C4163'));
}

export async function drawCertificate(canvas, { id, name, at, preview }) {
  await Promise.all([
    document.fonts.load(`700 80px ${DISPLAY}`, name), document.fonts.load(`500 80px ${DISPLAY}`), document.fonts.load(`400 40px ${TEXT}`, name), document.fonts.load(`700 40px ${TEXT}`),
  ]);
  canvas.width = CERT_W; canvas.height = CERT_H;
  const ctx = canvas.getContext('2d'); ctx.direction = 'ltr'; // the certificate is in English on every page
  const colour = id === 'programme' ? '#13213F' : courseById[id].colour.solid;
  ctx.fillStyle = '#FBFCFA'; ctx.fillRect(0, 0, CERT_W, CERT_H);
  ctx.fillStyle = colour; ctx.fillRect(0, 0, 560, CERT_H);
  const lit = id === 'programme' ? { all: true, ...Object.fromEntries(core.map((c) => [c.id, true])) } : { [id]: true };
  if (id === 'programme' || isCore(id)) house(ctx, 120, 150, 3.2, lit); else annexHouse(ctx, 120, 150, 3.2, id);
  ctx.fillStyle = '#FFFFFF'; ctx.textBaseline = 'alphabetic';
  ctx.font = `700 74px ${DISPLAY}`; ctx.fillText('Wardlight', 118, 610);
  ctx.font = `400 32px ${TEXT}`;
  ['A training house for', 'sociosanitary care'].forEach((t, i) => ctx.fillText(t, 120, 664 + i * 44));
  ctx.font = `400 28px ${TEXT}`;
  ctx.fillText('Reference', 120, 1220);
  ctx.font = `700 34px ${TEXT}`; ctx.fillText(preview ? 'Preview only' : certificateRef(name, id, at), 120, 1266);

  const left = 680; const width = CERT_W - left - 120;
  ctx.fillStyle = '#13213F';
  ctx.font = `500 46px ${DISPLAY}`; ctx.fillText('Certificate of completion', left, 215);
  let size = 128;
  do { ctx.font = `700 ${size}px ${DISPLAY}`; size -= 6; } while (ctx.measureText(name).width > width && size > 40);
  ctx.fillText(name, left, 400);
  ctx.fillStyle = colour; ctx.fillRect(left, 446, 180, 10);
  ctx.fillStyle = '#13213F';
  ctx.font = `400 38px ${TEXT}`; ctx.fillText(id === 'programme' ? 'completed the five core courses and passed the final exam of' : 'completed every lesson and passed the assessment of', left, 545);
  ctx.font = `700 66px ${DISPLAY}`;
  let y = 640;
  for (const line of wrap(ctx, certificateTitle(id), width)) { ctx.fillText(line, left, y); y += 78; }
  const minutes = id === 'programme' ? core.reduce((n, c) => n + c.minutes, 0) : courseById[id].minutes;
  const lessons = id === 'programme' ? core.reduce((n, c) => n + c.lessons.length, 0) : courseById[id].lessons.length;
  ctx.font = `400 34px ${TEXT}`;
  y += 26;
  const facts = [['Lessons', String(lessons)], ['Guided study', minutes >= 90 ? `${Math.floor(minutes / 60)} h ${minutes % 60} min` : `${minutes} min`], ['Date', new Date(at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })]];
  facts.forEach(([k, v], i) => {
    const x = left + i * 330;
    ctx.fillStyle = '#46566B'; ctx.font = `400 28px ${TEXT}`; ctx.fillText(k, x, y);
    ctx.fillStyle = '#13213F'; ctx.font = `700 38px ${TEXT}`; ctx.fillText(v, x, y + 50);
  });
  ctx.fillStyle = '#46566B'; ctx.font = `400 26px ${TEXT}`;
  wrap(ctx, 'This certificate confirms training completed on Wardlight. It is not an accredited professional qualification and does not replace hands-on first aid training.', width)
    .forEach((t, i) => ctx.fillText(t, left, 1230 + i * 36));
  return canvas;
}
