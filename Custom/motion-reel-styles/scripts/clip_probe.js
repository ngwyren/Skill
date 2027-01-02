// Studies the video on the open page: frame sheets, close crops, tempo and cuts. Nothing is downloaded or saved.
// Paste this whole file into the browser's JavaScript tool on the page of the single post, then call:
//   await sheet(0, 6, 24, 4, 480)                 24 frames from 0 to 6 s, 4 in a row, 480 px wide; then take a screenshot
//   await crop([[25.2, 0, 0, 960]], 1, 960, 1080)  a part at full size: [time, x, y, width] in the video's own pixels
//   await record()                                 plays the clip once from the start; wait its length plus 2 s
//   report()                                       tempo, strongest picture changes, sounds, how well cuts sit on the beat
//   Two tempos in the ratio 2:3 (80 and 120) can score alike: take the one whose grid the changes fit. 'random' is roughly what about 12 random moments would score.
//   clearSheet()                                   shows the page again
(() => {
  const vid = () => [...document.querySelectorAll('video')].sort((a, b) => b.videoWidth * b.clientWidth - a.videoWidth * a.clientWidth)[0];
  const seek = (v, t) => new Promise(r => { const to = setTimeout(r, 3000); v.addEventListener('seeked', () => { clearTimeout(to); r(); }, { once: true }); v.currentTime = t; });
  const board = (w, h) => {
    clearSheet(); const o = document.createElement('canvas'); o.id = '__probe'; o.width = w; o.height = h;
    o.style.cssText = 'position:fixed;left:0;top:0;max-width:100vw;max-height:100vh;z-index:2147483647;background:#222';
    const g = o.getContext('2d'); g.imageSmoothingQuality = 'high'; return [o, g];
  };
  window.clearSheet = () => { document.getElementById('__probe')?.remove(); };
  window.sheet = async (t0, t1, n, cols, w) => {
    const v = vid(); v.muted = true; v.pause(); const h = Math.round(w * v.videoHeight / v.videoWidth), [o, g] = board(cols * w, Math.ceil(n / cols) * h);
    for (let i = 0; i < n; i++) {
      const t = t0 + (t1 - t0) * i / n, x = i % cols * w, y = Math.floor(i / cols) * h; await seek(v, t + .001);
      g.drawImage(v, x, y, w - 4, h - 4); g.fillStyle = '#000'; g.fillRect(x, y, 70, 22); g.fillStyle = '#ff0'; g.font = '18px monospace'; g.fillText(t.toFixed(2), x + 4, y + 17);
    }
    document.documentElement.append(o); return { seconds: v.duration, size: [v.videoWidth, v.videoHeight] };
  };
  window.crop = async (list, cols, w, h) => {
    const v = vid(); v.muted = true; v.pause(); const [o, g] = board(cols * w, Math.ceil(list.length / cols) * h);
    for (let i = 0; i < list.length; i++) { const [t, x, y, s] = list[i]; await seek(v, t); g.drawImage(v, x, y, s, s * h / w, i % cols * w, Math.floor(i / cols) * h, w - 4, h - 4); }
    document.documentElement.append(o); return list.length;
  };
  let tap = null, R = null;
  window.record = async () => {
    clearSheet(); const v = vid(); v.pause(); v.loop = false;
    if (!tap || tap.v !== v) { const ctx = new AudioContext(), sp = ctx.createScriptProcessor(1024, 2, 1); ctx.createMediaElementSource(v).connect(sp); sp.connect(ctx.destination); tap = { v, ctx, sp }; } // one tap per video: a second one throws
    R = { sr: tap.ctx.sampleRate, pcm: [], clk: [], fr: [], done: false }; const me = R; let n = 0, prev = null;
    tap.sp.onaudioprocess = e => {
      if (me.done) return; const a = e.inputBuffer.getChannelData(0), b = e.inputBuffer.getChannelData(1), m = new Float32Array(a.length);
      for (let i = 0; i < m.length; i++) m[i] = (a[i] + b[i]) / 2;
      me.clk.push(v.currentTime - n / me.sr); me.pcm.push(m); n += m.length; if (v.muted || v.volume < 1) { v.muted = false; v.volume = 1; } // the site mutes it again, and then only silence arrives
    };
    const W = 64, H = 36, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true });
    const frame = (now, meta) => {
      if (me.done) return; g.drawImage(v, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data, y = new Float32Array(W * H); let s = 0;
      for (let i = 0; i < y.length; i++) { y[i] = .299 * d[4 * i] + .587 * d[4 * i + 1] + .114 * d[4 * i + 2]; if (prev) s += Math.abs(y[i] - prev[i]); } prev = y;
      if (me.fr.length && meta.mediaTime < me.fr[me.fr.length - 1][0] - 1) { me.done = true; v.pause(); return; } // it looped
      me.fr.push([meta.mediaTime, s / y.length]); v.requestVideoFrameCallback(frame);
    };
    v.addEventListener('ended', () => { me.done = true; }, { once: true });
    await seek(v, 0); await tap.ctx.resume(); v.muted = false; v.volume = 1; v.requestVideoFrameCallback(frame); await v.play(); return 'recording ' + v.duration + ' s';
  };
  window.report = () => {
    if (!R || !R.fr.length) return 'call record() first'; const r = x => +x.toFixed(2), N = R.pcm.reduce((a, b) => a + b.length, 0), x = new Float32Array(N); let o = 0; for (const b of R.pcm) { x.set(b, o); o += b.length; }
    const clk = R.clk.slice(5).sort((a, b) => a - b), shift = clk[clk.length >> 1] || 0, hop = Math.round(R.sr / 100), M = Math.floor(N / hop), E = [[], [], []]; let lo = 0, mid = 0, peak = 0;
    const k1 = 1 - Math.exp(-2 * Math.PI * 150 / R.sr), k2 = 1 - Math.exp(-2 * Math.PI * 2500 / R.sr); // three bands: below 150 Hz, up to 2.5 kHz, above
    for (let m = 0; m < M; m++) { const s = [0, 0, 0]; for (let i = m * hop; i < (m + 1) * hop; i++) { const q = x[i]; peak = Math.max(peak, Math.abs(q)); lo += k1 * (q - lo); mid += k2 * (q - mid); s[0] += lo * lo; s[1] += (mid - lo) ** 2; s[2] += (q - mid) ** 2; } s.forEach((e, k) => E[k].push(Math.max(-60, 10 * Math.log10(e / hop + 1e-9)))); }
    const on = new Float32Array(M); for (let m = 3; m < M; m++) for (const e of E) on[m] += Math.max(0, e[m] - e[m - 3]);
    const mean = on.reduce((a, b) => a + b, 0) / M, tempo = [];
    for (let bpm = 70; bpm <= 180; bpm += .5) { let s = 0; for (let h = 1; h <= 4; h++) { const l = 6000 / bpm * h, i0 = Math.floor(l), f = l - i0; for (let m = 0; m < M - i0 - 1; m++) s += (on[m] - mean) * ((1 - f) * (on[m + i0] - mean) + f * (on[m + i0 + 1] - mean)) / (M - i0); } tempo.push([bpm, +s.toFixed(1)]); }
    tempo.sort((a, b) => b[1] - a[1]); const sounds = []; for (let m = 5; m < M - 5; m++) if (on[m] > 20 && on[m] === Math.max(...on.slice(m - 5, m + 6))) sounds.push(r(m / 100 + shift));
    const fr = R.fr, changes = []; for (let i = 3; i < fr.length - 3; i++) if (fr[i][1] > 5 && fr[i][1] === Math.max(...fr.slice(i - 3, i + 4).map(f => f[1]))) changes.push([r(fr[i][0]), Math.round(fr[i][1])]);
    const big = changes.filter(c => c[1] >= 20).map(c => c[0]), grid = sub => { let best = [9, 0]; for (let p = 0; p < sub; p += .01) { const e = big.reduce((a, t) => { const d = ((t - p) % sub + sub) % sub; return a + Math.min(d, sub - d); }, 0) / big.length; if (e < best[0]) best = [e, p]; } return { step: r(sub), averageMiss: +best[0].toFixed(3), random: +(sub / 5).toFixed(3) }; };
    const beat = 60 / tempo[0][0], gaps = big.slice(1).map((t, i) => t - big[i]).sort((a, b) => a - b), step = fr.slice(1).map((f, i) => f[0] - fr[i][0]).sort((a, b) => a - b);
    return JSON.stringify({ finished: R.done, silent: peak < .001, fps: r(1 / step[step.length >> 1]), frames: fr.length, tempo: tempo.slice(0, 6), middleGapBetweenBigChanges: r(gaps[gaps.length >> 1] || 0), bigChangesOnGrid: big.length > 3 ? [grid(beat), grid(beat / 2)] : 'too few', changes, sounds });
  };
  return 'ready';
})()
