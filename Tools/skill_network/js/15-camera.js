  // ---------- camera ----------
  const minD = () => fitD * .1, maxD = () => fitD * 2.4;
  const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function flyTo(x, y, z, d, pitch) { // the turn goes on during the flight; only the given pitch is steered
    const a = { ...cam }, b = { tx: x, ty: y, tz: z, d: clamp(d, minD(), maxD()), pitch: pitch === undefined ? null : pitch };
    const travel = Math.hypot(x - a.tx, y - a.ty, z - a.tz) / (a.d * Math.tan(FOV / 2)), zr = Math.abs(Math.log(b.d / a.d));
    const out = b.d > a.d * 1.15; // pulling back: the zoom goes first, then the slide
    fly = {
      a, b, t: 0, node: -1, out,
      prev: RM ? null : fly, // cutting in on a flight: it runs on underneath, so the camera keeps its speed instead of stopping dead
      dur: RM ? 1e-3 : clamp(.75 + .3 * Math.hypot(travel, zr * .8), .75, 1.6), // a longer way takes a little longer
      lead: clamp(travel * .25, 0, .25), // how far the first of the two runs ahead of the other
      hop: out ? 0 : clamp((travel - .8) * .35, 0, .8), // a long way across pulls back a little in the middle
    };
    zoomTo = null;
  }
  function flyAt(f) { // where flight f has the camera at its time f.t; pitch is null when the flight leaves it alone
    let a = f.a, ap = f.b.pitch !== null ? f.a.pitch : null;
    if (f.prev) { // set off from where the earlier flight is now, not from where it was cut
      const p = flyAt(f.prev);
      a = p; if (p.pitch !== null) ap = p.pitch;
      if (f.prev.t >= 1) { f.a = { tx: p.tx, ty: p.ty, tz: p.tz, d: p.d, pitch: p.pitch !== null ? p.pitch : f.a.pitch }; f.prev = null; }
    }
    const t = f.t, b = f.b, o = f.lead, e = ease(t);
    // flying in, the slide runs ahead so the neuron comes to the middle before the zoom; flying out, the zoom goes first
    const early = ease(Math.min(1, t / (1 - o))), late = ease(Math.max(0, (t - o) / (1 - o)));
    const eT = f.out ? late : early, eZ = f.out ? early : late;
    return {
      tx: a.tx + (b.tx - a.tx) * eT, ty: a.ty + (b.ty - a.ty) * eT, tz: a.tz + (b.tz - a.tz) * eT,
      d: a.d * Math.pow(b.d / a.d, eZ) * (1 + f.hop * Math.sin(Math.PI * e)),
      pitch: b.pitch !== null ? ap + (b.pitch - ap) * e : ap,
    };
  }
  const freePitch = () => { for (let f = fly; f; f = f.prev) f.b.pitch = null; }; // the hand tilts: no flight steers the pitch any more
  function flyToBall(x, y, z, r, lo, hi) { // frame a ball of radius r around (x, y, z)
    flyTo(x, y, z, clamp((r + 20) / Math.sin(FOV / 2) * 1.15, fitD * lo, fitD * hi));
  }
  function flyToNeuron(i) { // close in on a neuron so it and its nearer neighbours fill the view; false if already on the way
    if (fly && fly.node === i) return false;
    const ds = adj[i].map(([j]) => Math.hypot(X[j] - X[i], Y[j] - Y[i], Z[j] - Z[i])).sort((p, q) => p - q);
    const r = ds.length ? ds[Math.min(ds.length - 1, Math.floor(ds.length * .6))] : 40;
    flyTo(X[i], Y[i], Z[i], Math.min(cam.d, clamp((r + 30) / Math.sin(FOV / 2), fitD * .14, fitD * .3)));
    fly.node = i;
    return true;
  }
  const V3 = new Float64Array(3);
  function panBy(dx, dy) { // drag the target with the pointer, in the plane through it
    const s = FL / cam.d;
    viewToWorld(-dx / s, dy / s, 0, V3);
    cam.tx += V3[0]; cam.ty += V3[1]; cam.tz += V3[2];
  }
  function zoomAt(mx, my, f) { // move closer (f > 1) or away, and slide a little towards the point under the pointer
    const d0 = zoomTo ? zoomTo.d : cam.d, d1 = clamp(d0 / f, minD(), maxD()), k = Math.max(0, 1 - d1 / d0);
    const base = zoomTo || { x: cam.tx, y: cam.ty, z: cam.tz };
    setView(); viewToWorld((mx - CX0) / (FL / cam.d) * k, -(my - CY0) / (FL / cam.d) * k, 0, V3);
    zoomTo = { d: d1, x: base.x + V3[0], y: base.y + V3[1], z: base.z + V3[2] };
    fly = null; touched();
  }
  const zoomCenter = f => zoomAt(CX0, CY0, f);
  const handOn = () => (drag && drag.moved) || pinch; // the pointer is turning, sliding or pinching the network
  function stepCam(dt) {
    let moving = false;
    if (fly) {
      for (let f = fly; f; f = f.prev) f.t = Math.min(1, f.t + dt / f.dur);
      const s = flyAt(fly);
      cam.tx = s.tx; cam.ty = s.ty; cam.tz = s.tz; cam.d = s.d;
      if (s.pitch !== null) cam.pitch = s.pitch;
      if (fly.t >= 1) fly = null;
      moving = true;
    } else if (zoomTo) {
      const k = 1 - Math.exp(-dt * 12), r = zoomTo.d / cam.d;
      if (Math.abs(Math.log(r)) < .002) { cam.d = zoomTo.d; cam.tx = zoomTo.x; cam.ty = zoomTo.y; cam.tz = zoomTo.z; zoomTo = null; }
      else {
        cam.d *= Math.pow(r, k);
        cam.tx += (zoomTo.x - cam.tx) * k; cam.ty += (zoomTo.y - cam.ty) * k; cam.tz += (zoomTo.z - cam.tz) * k;
      }
      moving = true;
    }
    if (!handOn()) { // the network keeps turning slowly, even with a neuron picked: a flick glides, then eases back into the turn
      const target = live && !RM ? SPIN * spinDir : 0, k = Math.pow(.04, dt);
      wy = target + (wy - target) * k; wp *= k;
      if (!target && Math.abs(wy) + Math.abs(wp) < .002) wy = wp = 0;
      if (wy || wp) { cam.yaw += wy * dt; cam.pitch = clamp(cam.pitch + wp * dt, -PMAX, PMAX); moving = true; }
    }
    return moving;
  }
  let last = 0, frameDt = 0, frameErr = false;
  // While a hand moves the network (a drag, a pinch, the wheel, a zoom or a flight still gliding) it is drawn at fewer
  // pixels: on a Retina screen a full-size canvas is about five million pixels a frame, and the glass panes blur it again.
  // In motion the softer lines do not show; 150 ms after the hand stops the next frame is sharp again. If frames are still
  // late while moving, it steps down further, to one canvas pixel per CSS pixel at the least.
  // Under a finger it stays at one size, moving or still: a phone's screen is small enough for that, and each change of
  // size made Safari a new canvas in the middle of a tap. Frames late for long still bring it down, to stay.
  const RES_MIN = TOUCH ? 1.5 : 1;
  let handAt = -1e9, quickRes = TOUCH ? 2 : 1.5, slowN = 0, drawnAt = 0, lastIdle = 0;
  const handMoving = now => handOn() || !!fly || !!zoomTo || now - handAt < 150 || wp !== 0 || Math.abs(wy) > Math.abs(SPIN) * 1.5;
  // How fast the screen refreshes: the gap a fifth of the calls of late came within. Not the shortest: after a late frame
  // the next calls come close together, and a single short gap had a 60 Hz phone taken for a faster screen, and drawn at
  // half its rate, for the second after a tap. On a faster screen than 60 Hz the network is
  // drawn about 60 times a second (every other refresh at 120 or 144 Hz), as Safari does on a Mac: each frame then has
  // twice the time, and the glass over the moving network is worked out half as often, so frames stop being missed.
  // Motion follows the clock, so nothing moves slower.
  const BEATS = new Float32Array(60).fill(16.7), BSORT = new Float32Array(60);
  let beatAt = 0, beatN = 0, beatSkip = 0;
  function frame(now) {
    const gap = now - beatAt; beatAt = now;
    if (gap > 2 && gap < 60) { BEATS[beatN] = gap; beatN = (beatN + 1) % BEATS.length; }
    BSORT.set(BEATS); BSORT.sort();
    const beat = BSORT[12];
    // refreshes per drawn frame: 1 up to about 100 Hz, 2 at 120 and 144 Hz, 3 at 165 Hz, 4 at 240 Hz
    if (++beatSkip < Math.max(1, Math.floor(1000 / beat / 60 + .25))) { requestAnimationFrame(frame); return; }
    beatSkip = 0;
    try {
      const dt = Math.min(.1, Math.max(0, (now - last) / 1000)); last = now; frameDt = dt;
      // A late frame moves the picture on by a twentieth of a second at most, and a flight's first frame by one frame's
      // worth, however long the card took to open just before it: the way is flown a little slower, never in leaps.
      const dtm = fly && !fly.off ? Math.min(dt, 1 / 60) : Math.min(dt, .05);
      if (fly) fly.off = true;
      const slid = stepStage(dtm), moving = stepCam(dtm) || slid, busy = stepLive(dt, now), born = stepBirths(now);
      PULSE = RM || !live ? 0 : .5 - .5 * Math.cos(now * TAU / 1400); // one breath every 1.4 s
      // a card crossing to the other side of its dot, and names still fading in or out, want more frames; a redraw asked
      // for while drawing (a name lit under a still pointer) is kept for the next one
      const quick = DPR > 1 && !RM && handMoving(now), res = quick || TOUCH ? Math.min(DPR, quickRes) : DPR;
      if (res !== RES) { setRes(res); dirty = true; }
      // the slow turn alone moves a dot a fraction of a pixel a frame: 30 frames a second are enough for it
      const idle = (moving || busy) && !quick && !liveFast && !born && !dirty && !slid && !cross && !fly && !zoomTo && now - (drawnAt || lastIdle) < 1000 / 30 - 3;
      if (idle) { requestAnimationFrame(frame); return; }
      if (moving || busy || born || dirty || cross) {
        lastIdle = now;
        if (quick && drawnAt && now - drawnAt < 250) { // late frames while moving: one step fewer pixels (a long gap is a hidden tab, not a slow one)
          const want = 1000 / 60 * Math.max(1, Math.floor(1000 / beat / 60 + .25));
          slowN = now - drawnAt > want * 1.4 ? slowN + 1 : Math.max(0, slowN - 1);
          if (slowN > 12 && quickRes > RES_MIN) { quickRes = Math.max(RES_MIN, quickRes - .25); slowN = 0; }
        }
        drawnAt = now; dirty = false; draw(now); dirty = dirty || labelsMoving;
      } else drawnAt = 0;
    } catch (err) { // said once, and the next frame tries again: one bad frame must not stop the network for good
      if (!frameErr) { frameErr = true; console.error('skill-net: a frame failed', err); showStatus('Có lỗi khi vẽ mạng. Hãy tải lại trang.'); }
    }
    requestAnimationFrame(frame);
  }

