  // ---------- geometry built once ----------
  const GC = new Float64Array(GN * 3), GR = new Float64Array(GN); // group centres, and the radius holding 90% of each group
  function measure() {
    const rad = Array.from(X, (x, i) => Math.hypot(x, Y[i], Z[i])).sort((a, b) => a - b);
    R = Math.max(60, rad[Math.min(N - 1, Math.floor(N * .97))]);
    fitD = R / Math.sin(FOV / 2) * .95;
    for (let k = 0; k < GN; k++) {
      const ids = [];
      for (let i = 0; i < N; i++) if (gp(i) === k) ids.push(i);
      if (!ids.length) continue;
      let x = 0, y = 0, z = 0;
      for (const i of ids) { x += X[i]; y += Y[i]; z += Z[i]; }
      x /= ids.length; y /= ids.length; z /= ids.length;
      GC[k * 3] = x; GC[k * 3 + 1] = y; GC[k * 3 + 2] = z;
      const ds = ids.map(i => Math.hypot(X[i] - x, Y[i] - y, Z[i] - z)).sort((a, b) => a - b);
      GR[k] = ds[Math.floor((ds.length - 1) * .9)];
    }
  }
  function bestYaw() { // the first view: the turn at which the group names sit clearest of each other and of the other clusters
    const ks = []; for (let k = 0; k < GN; k++) if (gSize[k]) ks.push(k);
    const D = fitD, c2 = Math.cos(PITCH0), s2 = Math.sin(PITCH0), n = GN;
    const hw = new Float64Array(n), sx = new Float64Array(n), sy = new Float64Array(n), sr = new Float64Array(n), lx = new Float64Array(n), ly = new Float64Array(n);
    for (const k of ks) { // half the width of the name as drawLabels() draws it, in pixels
      const t1 = GNAME[k];
      ctx.font = `600 10.5px ${FONT}`; const w1 = ctx.measureText(t1).width + 1.6 * t1.length;
      ctx.font = `500 10px ${FONT}`; const w2 = ctx.measureText(GCOUNT[k]).width;
      hw[k] = Math.max(w1, w2) / 2 + 3;
    }
    let best = YAW0, bestS = Infinity;
    for (let t = 0; t < 72; t++) {
      const yaw = YAW0 + t * TAU / 72, c1 = Math.cos(yaw), s1 = Math.sin(yaw);
      for (const k of ks) { // where proj() puts the cluster and its name from the start distance, in pixels
        const x = GC[k * 3], y = GC[k * 3 + 1], z = GC[k * 3 + 2], z1 = c1 * z - s1 * x, dep = Math.max(NEAR, D - (c2 * z1 + s2 * y)), f = FL / dep;
        sx[k] = CX0 + (c1 * x + s1 * z) * f; sy[k] = CY0 - (c2 * y - s2 * z1) * f; sr[k] = GR[k] * f;
        lx[k] = sx[k]; ly[k] = sy[k] - sr[k] * .9 - 18;
      }
      let sc = Math.min(t, 72 - t) * 1e-3; // on a tie, the turn nearest the usual one
      for (const a of ks) {
        if (lx[a] - hw[a] < stage.l || lx[a] + hw[a] > stage.r || ly[a] - 15 < stage.t) sc += 1; // a name cut off at the edge
        for (const b of ks) {
          if (a === b) continue;
          const d = Math.hypot(lx[a] - sx[b], ly[a] - sy[b]), r = sr[b] + 12; // a's name over b's cluster
          if (d < r) sc += (r - d) / r;
          if (a < b) { // two names on each other: the worst of all
            const ox = hw[a] + hw[b] + 6 - Math.abs(lx[a] - lx[b]), oy = 35 - Math.abs(ly[a] - ly[b]);
            if (ox > 0 && oy > 0) sc += 3 + Math.min(ox, oy) / 10;
          }
        }
      }
      if (sc < bestS) { bestS = sc; best = yaw; }
    }
    return best;
  }
  const QX = new Float64Array(L), QY = new Float64Array(L), QZ = new Float64Array(L), LEN = new Float64Array(L), CROSS = new Uint8Array(L);
  function buildLinks() { // each axon bows a little to one side; the long ones between clusters bow more
    const rand = rng(11);
    for (let k = 0; k < L; k++) {
      const a = links[k][0], b = links[k][1];
      const dx = X[b] - X[a], dy = Y[b] - Y[a], dz = Z[b] - Z[a], d = Math.hypot(dx, dy, dz) || 1;
      CROSS[k] = gp(a) !== gp(b) ? 1 : 0;
      let ux = rand() - .5, uy = rand() - .5, uz = rand() - .5;
      const dot = (ux * dx + uy * dy + uz * dz) / (d * d);
      ux -= dx * dot; uy -= dy * dot; uz -= dz * dot;
      const bow = d * (CROSS[k] ? .2 : .1) * (.6 + .8 * rand()) / (Math.hypot(ux, uy, uz) || 1);
      QX[k] = (X[a] + X[b]) / 2 + ux * bow; QY[k] = (Y[a] + Y[b]) / 2 + uy * bow; QZ[k] = (Z[a] + Z[b]) / 2 + uz * bow;
      LEN[k] = d * (CROSS[k] ? 1.1 : 1.03);
    }
  }
  function linkPt(k, t, o) { // the point at t along link k (a quadratic Bézier in space)
    const a = links[k][0], b = links[k][1], u = 1 - t, p = u * u, q = 2 * u * t, r = t * t;
    o[0] = p * X[a] + q * QX[k] + r * X[b]; o[1] = p * Y[a] + q * QY[k] + r * Y[b]; o[2] = p * Z[a] + q * QZ[k] + r * Z[b];
  }
  // ---------- sizes ----------
  function setRes(r) { // how many canvas pixels per CSS pixel the network is drawn at: the screen's, or fewer while it moves
    if (r === RES) return;
    RES = r; cv.width = Math.round(W * r); cv.height = Math.round(H * r);
  }
  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (dpr !== DPR) dropSprites(); // the text images are drawn for the screen's pixel size
    DPR = dpr; W = innerWidth; H = innerHeight;
    RES = 0; setRes(DPR);
    const wide = W >= 900 || (W > 760 && H < 560); // a phone on its side too: the panel stands beside the network, not over it
    stage.l = wide ? 344 : 12; stage.r = wide ? W - 40 : W - 12; stage.t = wide ? 70 : 112; stage.b = wide ? H - 60 : H - 70;
    CX0 = (stage.l + stage.r) / 2; CY0 = (stage.t + stage.b) / 2;
    FL = Math.max(80, Math.min(stage.r - stage.l, stage.b - stage.t) / 2) / Math.tan(FOV / 2);
    measureCard(); dirty = true;
    // setting a canvas's size clears it (to black: it has no alpha), so it is drawn again before the browser shows it
    if (ready) { CY0 = stageY(); stageV = 0; beatSkip = 1e9; draw(performance.now()); } else clearNet();
  }
  function clearNet() { // the page's colour, for as long as there is no network to draw: left black, a light page opened dark
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    ctx.fillStyle = `rgb(${BG})`; ctx.fillRect(0, 0, cv.width, cv.height); // an opaque canvas: nothing under it to blend
  }
  // On a phone an opened skill's card sits at the foot of the screen, so the network moves up until the skill's dot is in
  // the middle of what the card leaves free; anywhere else the network's middle stays where it is.
  const phone = () => W <= 760; // as in the style sheet
  function stageY() {
    const mid = (stage.t + stage.b) / 2;
    if (!phone() || sel < 0 || card.hidden || wave.closing) return mid;
    const top = panelBox ? panelBox.bottom : stage.t, foot = H - cardH - 16;
    return clamp((top + foot) / 2, Math.min(top + 28, mid), mid);
  }
  // It sets off gently and comes to rest gently (a spring with no swing in it): easing out alone, it was at its fastest
  // in the very first frame, and the network leapt 25 px under the finger that had just tapped a skill.
  let stageV = 0; // px a second
  function stepStage(dt) { // true while it still moves there
    const to = stageY(), d = CY0 - to;
    if (!d && !stageV) return false;
    if (RM || (Math.abs(d) < .25 && Math.abs(stageV) < 8)) { CY0 = to; stageV = 0; return true; }
    const k = 9, n = (stageV + k * d) * dt, e = Math.exp(-k * dt);
    CY0 = to + (d + n) * e; stageV = (stageV - k * n) * e;
    return true;
  }
  function measureCard() { if (!card.hidden) { cardW = card.offsetWidth; cardH = card.offsetHeight; } }

  // ---------- projection ----------
  const PX = new Float32Array(N), PY = new Float32Array(N), PS = new Float32Array(N), PF = new Float32Array(N), SZ = new Float32Array(N);
  const PV = new Float32Array(N); // 0 right at the camera, 1 from a little way in front of it
  const P4 = new Float64Array(4), Q3 = new Float64Array(3);
  let c1 = 1, s1 = 0, c2 = 1, s2 = 0, fogSpan = 1;
  function setView() {
    c1 = Math.cos(cam.yaw); s1 = Math.sin(cam.yaw); c2 = Math.cos(cam.pitch); s2 = Math.sin(cam.pitch);
    fogSpan = clamp(cam.d * .5, R * .25, R * 1.05);
  }
  const nearFade = dep => { // flown in close, neurons that pass by the camera melt away instead of filling the view
    const t = clamp((dep - NEAR) / (cam.d * .45), 0, 1);
    return t * t * (3 - 2 * t);
  };
  function proj(x, y, z, o) { // a point in space to the screen: o = [x, y, px per unit, fog]; false behind the camera
    x -= cam.tx; y -= cam.ty; z -= cam.tz;
    const x1 = c1 * x + s1 * z, z1 = c1 * z - s1 * x, y2 = c2 * y - s2 * z1, dep = cam.d - (c2 * z1 + s2 * y);
    if (dep < NEAR) return false;
    const s = FL / dep;
    o[0] = CX0 + x1 * s; o[1] = CY0 - y2 * s; o[2] = s;
    o[3] = .12 + .88 * clamp((1 - (dep - cam.d) / fogSpan) / 1.9, 0, 1); // far things fade into the white
    return true;
  }
  function viewToWorld(x1, y2, z2, o) { // a direction on screen (right, up, towards you) as a direction in space
    const y = c2 * y2 + s2 * z2, z1 = c2 * z2 - s2 * y2;
    o[0] = c1 * x1 - s1 * z1; o[1] = y; o[2] = s1 * x1 + c1 * z1;
  }

