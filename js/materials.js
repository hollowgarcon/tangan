// TANGAN — physically-styled materials for SVG components.
// Each material = surface grain (procedural noise) + bevelled diffuse/specular lighting + a cast shadow,
// lit by the room's own light colour so props sit inside the painting instead of on top of it.
// Lighting uses distant lights, so translating an element keeps the light direction correct;
// rotating parts are wrapped (see wrapMat) so their highlights stay fixed while they turn.

const M = {
  //            grainFreq       grain  oct bevel surf  kd    ks   exp  shadow
  stone:  { f: '0.035 0.06',   g: .7,  o: 5, b: 5,  s: 5,  kd: .9,  ks: .3,  e: 10, sh: .8 },
  iron:   { f: '0.05 0.4',     g: .35, o: 3, b: 3,  s: 4,  kd: .9, ks: .9,  e: 24, sh: .75 },
  rust:   { f: '0.06',         g: .7,  o: 5, b: 3,  s: 4,  kd: .9,  ks: .45, e: 14, sh: .75 },
  brass:  { f: '0.04 0.6',     g: .22, o: 2, b: 3,  s: 5,  kd: .85,  ks: 1.6, e: 30, sh: .7 },
  copper: { f: '0.05 0.5',     g: .3,  o: 3, b: 3,  s: 5,  kd: .85,  ks: 1.2, e: 22, sh: .7 },
  wood:   { f: '0.012 0.35',   g: .45, o: 4, b: 3,  s: 3,  kd: 1.1,  ks: .35, e: 16, sh: .7 },
  paper:  { f: '0.04',         g: .22, o: 3, b: 1,  s: .6, kd: 1.25, ks: .05, e: 6,  sh: .55 },
  ivory:  { f: '0.4',          g: .08, o: 2, b: 4,  s: 3,  kd: 1.15, ks: .8,  e: 28, sh: .55 },
  cloth:  { f: '0.7 0.05',     g: .22, o: 3, b: 0,  s: 0,  kd: 1.0,  ks: 0,   e: 1,  sh: 0 },
  bone:   { f: '0.6',          g: .2,  o: 3, b: 3,  s: 3,  kd: 1.1,  ks: .4,  e: 14, sh: .6 },
};

function filter(id, p, light) {
  const bevel = p.b > 0;
  return `<filter id="m-${id}" x="-30%" y="-30%" width="160%" height="170%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="${p.f}" numOctaves="${p.o}" seed="7" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="ng"/>
    <feComposite in="SourceGraphic" in2="ng" operator="arithmetic" k1="0" k2="1" k3="${p.g}" k4="${-p.g / 2}" result="tex"/>
    ${bevel ? `<feGaussianBlur in="SourceAlpha" stdDeviation="${p.b}" result="ab"/>` : `<feFlood flood-color="#fff" result="ab"/>`}
    <feDiffuseLighting in="ab" surfaceScale="${p.s}" diffuseConstant="${p.kd}" lighting-color="${light}" result="dl"><feDistantLight azimuth="235" elevation="48"/></feDiffuseLighting>
    <feComposite in="tex" in2="dl" operator="arithmetic" k1="1.15" k2="0" k3="0" k4="0" result="shd"/>
    ${p.ks > 0 ? `<feSpecularLighting in="ab" surfaceScale="${p.s}" specularConstant="${p.ks}" specularExponent="${p.e}" lighting-color="${light}" result="sp"><feDistantLight azimuth="235" elevation="58"/></feSpecularLighting>
    <feComposite in="shd" in2="sp" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="lit"/>` : `<feComposite in="shd" in2="shd" operator="over" result="lit"/>`}
    <feComposite in="lit" in2="SourceAlpha" operator="in" result="obj"/>
    ${p.sh > 0 ? `<feGaussianBlur in="SourceAlpha" stdDeviation="9" result="s1"/><feOffset in="s1" dx="10" dy="16" result="s2"/>
    <feComponentTransfer in="s2" result="s3"><feFuncA type="linear" slope="${p.sh}"/></feComponentTransfer>
    <feMerge><feMergeNode in="s3"/><feMergeNode in="obj"/></feMerge>` : ''}
  </filter>`;
}

export function materialDefs(light = '#fff1dc', glow = '#ffb060') {
  return `<defs>
    ${Object.entries(M).map(([k, p]) => filter(k, p, light)).join('')}
    <!-- emissive glow for light sources, magma, holograms -->
    <filter id="m-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b1"/><feGaussianBlur in="SourceGraphic" stdDeviation="18" result="b2"/><feMerge><feMergeNode in="b2"/><feMergeNode in="b1"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <!-- holographic: glow + scanlines + slight flicker-ready transparency -->
    <pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="#fff" opacity=".07"/></pattern>
    <filter id="m-holo" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceGraphic" stdDeviation="3" result="b1"/><feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b2"/><feComponentTransfer in="b2" result="b3"><feFuncA type="linear" slope=".8"/></feComponentTransfer><feMerge><feMergeNode in="b3"/><feMergeNode in="b1"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <!-- engraved: carved into the surface (inner shadow + lit lip) -->
    <filter id="m-engrave" x="-10%" y="-10%" width="120%" height="120%"><feOffset in="SourceAlpha" dx="-1.5" dy="-1.5" result="o1"/><feFlood flood-color="#000" flood-opacity=".85"/><feComposite in2="o1" operator="in" result="dark"/><feOffset in="SourceAlpha" dx="1.5" dy="1.5" result="o2"/><feFlood flood-color="${light}" flood-opacity=".35"/><feComposite in2="o2" operator="in" result="lip"/><feMerge><feMergeNode in="lip"/><feMergeNode in="dark"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <!-- shadow-puppet: soft edge, like leather lit from behind a cotton screen -->
    <filter id="m-shadow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceGraphic" stdDeviation="1.6"/></filter>
    <!-- soft contact shadow only -->
    <filter id="m-drop" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="8"/><feOffset dx="8" dy="14" result="s"/><feComponentTransfer in="s" result="s2"><feFuncA type="linear" slope=".7"/></feComponentTransfer><feMerge><feMergeNode in="s2"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <!-- glass: subtle highlight sheen -->
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".35" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <radialGradient id="emit" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${glow}" stop-opacity=".9"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
  </defs>`;
}

// Wrap a (rotating) element so its material lighting does not rotate with it.
export function wrapMat(elem, mat) {
  const NS = 'http://www.w3.org/2000/svg';
  const w = document.createElementNS(NS, 'g');
  w.setAttribute('filter', `url(#m-${mat})`);
  elem.parentNode.insertBefore(w, elem);
  w.appendChild(elem);
  return w;
}
// Use a crop of the scene painting itself as a moving part (wheels, rings, levers).
let clipN = 0;
export function paintedPart(parent, src, shape, { cx = 0, cy = 0 } = {}) {
  const NS = 'http://www.w3.org/2000/svg';
  const id = 'pp' + (++clipN);
  const defs = document.createElementNS(NS, 'defs');
  defs.innerHTML = `<clipPath id="${id}">${shape}</clipPath>`;
  parent.appendChild(defs);
  // static "hole" behind it, so the original pixels don't show when the part moves
  const hole = document.createElementNS(NS, 'g');
  hole.innerHTML = shape;
  hole.setAttribute('fill', '#090605'); hole.setAttribute('opacity', '.9');
  parent.appendChild(hole);
  const g = document.createElementNS(NS, 'g');
  g.innerHTML = `<g clip-path="url(#${id})"><image href="${src}" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/></g>`;
  parent.appendChild(g);
  return g;
}

// A wheel that exists in the painting: clip a disc of the painting and spin it in place.
export function paintedWheel(parent, src, cx, cy, r) {
  const NS = 'http://www.w3.org/2000/svg';
  const id = 'pw' + (++clipN);
  const outer = document.createElementNS(NS, 'g');
  outer.innerHTML = `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><radialGradient id="${id}g"><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient></defs>
    <g clip-path="url(#${id})"><g class="spin"><image href="${src}" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/></g><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}g)"/></g>`;
  parent.appendChild(outer);
  return outer.querySelector('.spin');
}
