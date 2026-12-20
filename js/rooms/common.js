// Shared drawing helpers for rooms.
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const ART = { on: false };
export function backdrop(id, top, bottom, extra = '') {
  if (ART.on) return `<defs>${extra}</defs><rect width="1600" height="900" fill="#000" opacity=".18"/>`;
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>${extra}</defs><rect width="1600" height="900" fill="url(#${id})"/>`;
}
export function txt(x, y, s, { size = 22, fill = '#f3ece2', anchor = 'middle', cls = '', op = 1, weight = 400 } = {}) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" opacity="${op}" font-weight="${weight}" class="${cls}">${esc(s)}</text>`;
}
export function vignette(strength = 0.75) {
  return `<defs><radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${strength}"/></radialGradient></defs><rect width="1600" height="900" fill="url(#vig)" pointer-events="none"/>`;
}
export const rand = (a, b) => a + Math.random() * (b - a);
export const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// pipe-tile helpers: bits N=1 E=2 S=4 W=8
export const rotMask = (m, n = 1) => { for (let i = 0; i < ((n % 4) + 4) % 4; i++) m = ((m << 1) | (m >> 3)) & 15; return m; };
export const DIRS = [[1, -1, 0], [2, 0, 1], [4, 1, 0], [8, 0, -1]]; // bit, dRow, dCol
export const opp = b => ({ 1: 4, 4: 1, 2: 8, 8: 2 }[b]);
export function pipePath(mask, s, color, w = 26) {
  const h = s / 2; let d = '';
  if (mask & 1) d += `M${h} ${h} L${h} 0 `;
  if (mask & 2) d += `M${h} ${h} L${s} ${h} `;
  if (mask & 4) d += `M${h} ${h} L${h} ${s} `;
  if (mask & 8) d += `M${h} ${h} L0 ${h} `;
  return `<path d="${d}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
}
// flood from an entry; returns {order:[[r,c,depth]], exits:[[r,c,bit]]}
export function flood(grid, startR, startC, entryBit) {
  const R = grid.length, C = grid[0].length, seen = new Set(), order = [], exits = [];
  const q = [[startR, startC, entryBit, 0]];
  while (q.length) {
    const [r, c, inBit, dep] = q.shift();
    if (r < 0 || c < 0 || r >= R || c >= C) continue;
    const m = grid[r][c];
    if (!(m & inBit)) continue;
    const k = r + ',' + c; if (seen.has(k)) continue; seen.add(k); order.push([r, c, dep]);
    for (const [bit, dr, dc] of DIRS) {
      if (!(m & bit) || bit === inBit) continue;
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= R || nc >= C) exits.push([r, c, bit]);
      else if (grid[nr][nc] & opp(bit)) q.push([nr, nc, opp(bit), dep + 1]);
    }
  }
  return { order, exits, seen };
}
