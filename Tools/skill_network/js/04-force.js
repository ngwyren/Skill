  // ---------- the force layout itself: nothing of the page in it, so bake.mjs can run it as the page is built ----------
  function rng(a) {
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // gi: each skill's group; links: [skill, skill, how alike]; GN: how many groups. In 3D, every group is pulled into its
  // own cluster. Gives [X, Y, Z], the same every time for the same skills.
  function forceLayout(gi, links, GN) {
    const N = gi.length, L = links.length, rand = rng(7), size = new Array(GN).fill(0);
    for (let i = 0; i < N; i++) size[gi[i]]++;
    const bySize = [...size.keys()].sort((a, b) => size[b] - size[a]);
    const X = new Float64Array(N), Y = new Float64Array(N), Z = new Float64Array(N);
    const rg = size.map(n => 34 * Math.cbrt(Math.max(1, n)));
    const cx = new Float64Array(GN), cy = new Float64Array(GN), cz = new Float64Array(GN), others = bySize.slice(1), m = others.length;
    others.forEach((k, j) => { // the biggest group starts in the middle, the others spread around it
      const yy = m === 1 ? 0 : (1 - 2 * (j + .5) / m) * .8, rr = Math.sqrt(1 - yy * yy), th = j * 2.39996, d = rg[bySize[0]] + rg[k] + 150; // room between the clusters, so no group sits inside another
      cx[k] = Math.cos(th) * rr * d; cy[k] = yy * d; cz[k] = Math.sin(th) * rr * d;
    });
    for (let i = 0; i < N; i++) {
      const g = gi[i], r = rg[g] * Math.cbrt(rand()) * .8, u = rand() * 2 - 1, t = rand() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      X[i] = cx[g] + r * s * Math.cos(t); Y[i] = cy[g] + r * u; Z[i] = cz[g] + r * s * Math.sin(t);
    }
    const vx = new Float64Array(N), vy = new Float64Array(N), vz = new Float64Array(N);
    const fx = new Float64Array(N), fy = new Float64Array(N), fz = new Float64Array(N), gc = new Float64Array(GN * 3);
    const ITER = 300, KR = 900, KS = .08, KX = .002, KC = .06, KG = .004;
    for (let it = 0; it < ITER; it++) {
      fx.fill(0); fy.fill(0); fz.fill(0);
      for (let i = 0; i < N; i++) { // every pair pushes apart, a little harder across groups
        const xi = X[i], yi = Y[i], zi = Z[i], g = gi[i];
        let ax = 0, ay = 0, az = 0;
        for (let j = i + 1; j < N; j++) {
          let dx = xi - X[j], dy = yi - Y[j], dz = zi - Z[j], d2 = dx * dx + dy * dy + dz * dz;
          if (d2 < 1) { dx = rand() - .5; dy = rand() - .5; dz = rand() - .5; d2 = 1; }
          const f = (g === gi[j] ? KR : KR * 4) / (d2 * Math.sqrt(d2));
          ax += dx * f; ay += dy * f; az += dz * f; fx[j] -= dx * f; fy[j] -= dy * f; fz[j] -= dz * f;
        }
        fx[i] += ax; fy[i] += ay; fz[i] += az;
      }
      for (let k = 0; k < L; k++) { // related skills pull together: close inside a group, loosely across groups
        const a = links[k][0], b = links[k][1], same = gi[a] === gi[b];
        const dx = X[b] - X[a], dy = Y[b] - Y[a], dz = Z[b] - Z[a], d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
        const f = (same ? KS : KX) * (d - (same ? 22 + (100 - links[k][2]) * .12 : 70)) / d;
        fx[a] += dx * f; fy[a] += dy * f; fz[a] += dz * f; fx[b] -= dx * f; fy[b] -= dy * f; fz[b] -= dz * f;
      }
      gc.fill(0);
      for (let i = 0; i < N; i++) { const g = gi[i] * 3; gc[g] += X[i]; gc[g + 1] += Y[i]; gc[g + 2] += Z[i]; }
      for (let k = 0; k < GN * 3; k++) gc[k] /= Math.max(1, size[(k / 3) | 0]);
      for (let i = 0; i < N; i++) { // each skill is drawn to its group's centre, and each group gently to the middle
        const g = gi[i] * 3;
        fx[i] += (gc[g] - X[i]) * KC - gc[g] * KG; fy[i] += (gc[g + 1] - Y[i]) * KC - gc[g + 1] * KG; fz[i] += (gc[g + 2] - Z[i]) * KC - gc[g + 2] * KG;
      }
      const cap = 20 * (1 - it / ITER) + .5;
      let mx = 0, my = 0, mz = 0;
      for (let i = 0; i < N; i++) {
        vx[i] = (vx[i] + fx[i]) * .55; vy[i] = (vy[i] + fy[i]) * .55; vz[i] = (vz[i] + fz[i]) * .55;
        const sp = Math.sqrt(vx[i] * vx[i] + vy[i] * vy[i] + vz[i] * vz[i]);
        if (sp > cap) { const q = cap / sp; vx[i] *= q; vy[i] *= q; vz[i] *= q; }
        X[i] += vx[i]; Y[i] += vy[i]; Z[i] += vz[i]; mx += X[i]; my += Y[i]; mz += Z[i];
      }
      mx /= N; my /= N; mz /= N;
      for (let i = 0; i < N; i++) { X[i] -= mx; Y[i] -= my; Z[i] -= mz; }
    }
    return [X, Y, Z];
  }

