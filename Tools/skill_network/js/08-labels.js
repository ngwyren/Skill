  const LW = new Float32Array(N); // label widths at 10.5px, measured once
  // Canvas text snaps to whole pixels up and down, so a name on a slowly turning network would hop a pixel at a time.
  // Each name is drawn once, a few times larger, into a small image; moved as an image it glides by parts of a pixel.
  // The image is then kept as a bitmap: drawn from a canvas, thirty names a frame took most of the frame
  // (196 frames a second on a 240 Hz screen, against 230 from bitmaps).
  const SPR = new Map(), HAS_LS = 'letterSpacing' in ctx;
  let sprBudget = Infinity; // how many new text images this frame may still make
  function dropSprites() { for (const s of SPR.values()) if (s.b) s.b.close(); SPR.clear(); }
  function sprite(text, font, rgb, ls, lazy) {
    const key = font + '|' + rgb + '|' + ls + '|' + text;
    let s = SPR.get(key);
    if (s) return s;
    if (lazy) { if (sprBudget <= 0) return null; sprBudget--; } // the rest wait a frame and fade in then
    if (SPR.size > 3000) dropSprites();
    const S = TOUCH ? 3 : Math.max(3, Math.ceil(DPR * 2)), // a phone's memory holds five hundred of them
       px = parseFloat(/([\d.]+)px/.exec(font)[1]);
    ctx.font = font; if (HAS_LS) ctx.letterSpacing = ls + 'px';
    const tw = ctx.measureText(text).width - (HAS_LS ? ls : 0); // the spacing after the last letter is not part of it
    if (HAS_LS) ctx.letterSpacing = '0px';
    const w = Math.ceil(tw) + 8, h = Math.ceil(px * 1.5) + 6, c = document.createElement('canvas');
    c.width = w * S; c.height = h * S;
    const g = c.getContext('2d');
    g.scale(S, S); g.font = font; if (HAS_LS) g.letterSpacing = ls + 'px';
    g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = `rgba(${BG},.92)`; // an edge of the background keeps names clear of the lines
    g.fillStyle = `rgb(${rgb})`; g.strokeText(text, 4, h / 2); g.fillText(text, 4, h / 2);
    s = { c, b: null, w, h, tw }; SPR.set(key, s);
    if (window.createImageBitmap) createImageBitmap(c).then(b => { // until it is ready the canvas is drawn
      if (SPR.get(key) === s) { s.b = b; s.c = null; } else b.close();
    }, () => {});
    return s;
  }
  function say(text, font, rgb, a, x, y, center, ls = 0, lazy = false) { // the name's middle at y; x its left end, or its middle
    if (a < .01) return 0;
    const s = sprite(text, font, rgb, ls, lazy);
    if (!s) return 0;
    ctx.globalAlpha = Math.min(1, a);
    ctx.drawImage(s.b || s.c, (center ? x - s.tw / 2 : x) - 4, y - s.h / 2, s.w, s.h);
    return s.tw;
  }
  const WIDE = new Map(); // text widths, measured once each; making an image only to measure it cost far more
  function textW(text, font, ls = 0) {
    const key = font + '|' + ls + '|' + text;
    let w = WIDE.get(key);
    if (w === undefined) {
      ctx.font = font; if (HAS_LS) ctx.letterSpacing = ls + 'px';
      w = ctx.measureText(text).width - (HAS_LS ? ls : 0);
      if (HAS_LS) ctx.letterSpacing = '0px';
      if (WIDE.size > 3000) WIDE.clear();
      WIDE.set(key, w);
    }
    return w;
  }
  const GY = new Float32Array(GN), GX = new Float32Array(GN); // how far each group name has moved out of the way of names in use, eased
  const ROOM = []; // the places a covered group name tries, nearest first, a step up before a step down
  for (let u = -140; u <= 140; u += 14) for (const x of [0, -70, 70, -140, 140]) if (u || x) ROOM.push([u, x]);
  ROOM.sort((p, q) => Math.hypot(p[0], p[1] * .6) - Math.hypot(q[0], q[1] * .6) || q[0] - p[0]);
  const GA = new Float32Array(GN), NA = new Float32Array(N), WANT = new Uint8Array(N); // how strongly each group name and neuron name shows, eased
  const TA = new Float32Array(N), TON = new Uint8Array(N); // the same for the names of skills in use, and which of them have room
  const CROWD = 24, CROWD_MAX = 60; // past CROWD names at once they stay by their own dots, and only those with room show
  let labelsMoving = false;
  // a group name near the screen's side moves in until it shows whole, and goes out only with its cluster; hw: half its width
  const inside = (x, hw) => (W < 2 * hw ? x : x < 0 ? x + hw : x > W ? x - hw : clamp(x, hw, W - hw));
  const GLB = []; // where each group name sits on screen, for clicking it: [group, x0, y0, x1, y1]
  const NLB = []; // and each neuron name, for a finger: [neuron, x0, y0, x1, y1]
  function drawLabels() {
    const zoom = cam.d / fitD, fade = clamp((zoom - .2) / .45, .3, 1), k8 = 1 - Math.exp(-frameDt * 8);
    const hits = (b, list) => list.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
    const ease = (arr, i, to) => { // names come and go over a moment instead of popping
      const d = to - arr[i];
      if (Math.abs(d) < .01 || RM || !frameDt) arr[i] = to; else { arr[i] += d * k8; labelsMoving = true; }
      return arr[i];
    };
    labelsMoving = false; sprBudget = 6;
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    // skills in use first, then the names round the selected neuron; a group name under them steps back
    const named = new Set(), tags = [], boxes = [], grpBoxes = [];
    if (sel >= 0) nbr.forEach(j => named.add(j));
    for (const i of runBy.keys()) named.add(i);
    for (const i of keptBy.keys()) named.add(i); // kept in a session's context from earlier: named plainly
    for (const b of births) if (GROW[b.i] > .5 && FRESH[b.i] > .02) named.add(b.i); // a new skill, named while it is born
    const WHO = `500 11px ${FONT}`, crowd = named.size > CROWD;
    for (const i of named) {
      if (i === sel || !PS[i] || PV[i] < .3 || PX[i] < -50 || PX[i] > W + 50 || PY[i] < -20 || PY[i] > H + 20) continue;
      const busy = ACT[i] > .5, born = !busy && FRESH[i] > .02, run = busy || born;
      const font = `${run ? 600 : 500} ${run ? 12 : 11}px ${FONT}`;
      const nw = textW(nm(i), font), who = crowd ? '' : busy && runBy.has(i) ? runBy.get(i).join(', ') : born ? 'mới' : '';
      const ww = who ? textW(who, WHO) + 8 : 0;
      tags.push({ i, x: PX[i] + 11, y: PY[i], w: nw + ww, nw, font, run, who, a: born ? FRESH[i] : 1 });
    }
    const G1 = `600 10.5px ${FONT}`, G2 = `500 10px ${FONT}`, grps = [];
    for (let k = 0; k < GN; k++) { // where the group names go, just above their cluster
      if (!gSize[k] || !proj(GC[k * 3], GC[k * 3 + 1], GC[k * 3 + 2], P4)) { GA[k] = 0; continue; }
      const ly = P4[1] - GR[k] * P4[2] * .9 - 18;
      if (P4[0] < -220 || P4[0] > W + 220 || ly < -40 || ly > H + 40) { GA[k] = 0; continue; }
      const t1 = GNAME[k], t2 = GCOUNT[k], w = Math.max(textW(t1, G1, 1.6), textW(t2, G2)), lx = inside(P4[0], w / 2 + 10);
      grps.push({ k, lx, ly, t1, t2, f: P4[3], box: [lx - w / 2 - 3, ly - 15, lx + w / 2 + 3, ly + 14] });
    }
    // no two names in use are ever drawn over each other: one that finds no room fades out, and hovering its dot still names it
    const spot = t => [t.x - 2, t.y - 8, t.x + t.w + 2, t.y + 8];
    if (sel >= 0 && PS[sel]) { const r = coreR(sel, PS[sel]) * 1.5 + 4; boxes.push([PX[sel] - r, PY[sel] - r, PX[sel] + r, PY[sel] + r]); } // nor over the dot picked
    if (crowd) { // the names already up keep their place, then those in use, then the nearest; the group names go first
      tags.sort((p, q) => TON[q.i] - TON[p.i] || q.run - p.run || PS[q.i] - PS[p.i]);
      const taken = grps.map(g => g.box).concat(boxes);
      for (const t of tags) {
        const b = spot(t);
        t.fits = boxes.length < CROWD_MAX && !hits(b, taken);
        if (t.fits) { taken.push(b); boxes.push(b); }
      }
    } else {
      tags.sort((p, q) => (q.run - p.run) || p.y - q.y); // in use first, then top to bottom
      for (const t of tags) { // a name that would sit on another one moves down below it
        let o;
        for (let n = 0; n < 6; n++) {
          const b = spot(t);
          o = boxes.find(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
          if (!o) break;
          t.y = o[3] + 9;
        }
        t.fits = !o || !hits(spot(t), boxes);
        if (t.fits) boxes.push(spot(t));
      }
    }
    TON.fill(0);
    for (const t of tags) if (t.fits) TON[t.i] = 1;
    GLB.length = 0;
    const lift = (b, up, dx = 0) => [b[0] + dx, b[1] - up, b[2] + dx, b[3] - up];
    const taken2 = []; // where the group names already placed this frame sit
    for (const { k, lx: lx0, ly: ly0, t1, t2, f, box: box0 } of grps) { // the group names; a click on one shows just that group
      const lit = k === hovGroup || k === focusGroup;
      let up = 0, side = 0; // a name in use, or another group's, over the group name: it steps into the nearest room rather than lying under it
      if (hits(box0, boxes) || hits(box0, taken2)) {
        const room = ROOM.find(([u, x]) => !hits(lift(box0, u, x), boxes) && !hits(lift(box0, u, x), taken2));
        if (room) [up, side] = room; // no room near: it stays and steps back
      }
      taken2.push(lift(box0, up, side));
      const dy = ease(GY, k, up), dx = ease(GX, k, side), box = lift(box0, dy, dx), ly = ly0 - dy, lx = lx0 + dx;
      let a = fade * (.55 + .45 * f);
      if (focusGroup >= 0 && focusGroup !== k) a *= .3;
      if (sel >= 0) a *= .45;
      if (hits(box, boxes)) a *= .35;
      if (lit) a = 1;
      a = ease(GA, k, a);
      if (a > .3) grpBoxes.push(box); // a faint group name does not keep neuron names away
      if (a > .2) GLB.push([k, box[0], box[1], box[2], box[3]]);
      say(t1, G1, lit ? MONO : GROUP_C, lit ? a : .92 * a, lx, ly - 7, true, 1.6);
      say(t2, G2, COUNT_C, .92 * a, lx, ly + 7, true);
    }
    const shown = new Set();
    NLB.length = 0;
    for (const t of tags) {
      shown.add(t.i);
      const a = ease(TA, t.i, t.fits ? 1 : 0) * t.a;
      if (a < .01) continue;
      if (a > .4) NLB.push([t.i, t.x - 4, t.y - 9, t.x + t.w + 4, t.y + 9]);
      say(nm(t.i), t.font, t.run ? TINT[t.i] : NAME_C, (t.run ? 1 : .92) * a, t.x, t.y, false, 0, crowd);
      if (t.who) say(t.who, WHO, NAME_C, .95 * a, t.x + t.nw + 8, t.y);
    }
    for (let i = 0; i < N; i++) if (TA[i] && !shown.has(i)) TA[i] = 0;
    const NF = `500 10.5px ${FONT}`, want = WANT;
    want.fill(0);
    if (zoom < .62) { // flown in: name the nearest busy neurons that have room
      const cand = [];
      for (let i = 0; i < N; i++) {
        if (PS[i] && PF[i] > .4 && PV[i] > .6 && GROW[i] > .9 && !named.has(i) && i !== sel && isOn(i) && PX[i] > 0 && PX[i] < W - 40 && PY[i] > 10 && PY[i] < H - 10) cand.push(i);
      }
      cand.sort((a, b) => (NA[b] > .5) - (NA[a] > .5) || PS[b] * (3 + Math.sqrt(deg[b])) - PS[a] * (3 + Math.sqrt(deg[a]))); // names already up keep their place
      const taken = boxes.concat(grpBoxes);
      let n = 0;
      for (const i of cand) {
        if (n >= 110) break;
        const x = PX[i] + 8, y = PY[i], b = [x - 2, y - 7, x + LW[i] + 2, y + 7];
        if (hits(b, taken)) continue;
        taken.push(b); want[i] = 1; n++;
      }
    }
    for (let i = 0; i < N; i++) {
      if (!want[i] && !NA[i]) continue;
      const a = ease(NA, i, want[i] && PS[i] ? 1 : 0);
      if (a > .4 && PS[i]) NLB.push([i, PX[i] + 4, PY[i] - 9, PX[i] + LW[i] + 12, PY[i] + 9]);
      if (a > .01 && PS[i]) say(nm(i), NF, FAR_C, .9 * PF[i] * PV[i] * a, PX[i] + 8, PY[i], false, 0, true);
    }
    ctx.globalAlpha = 1;
  }
