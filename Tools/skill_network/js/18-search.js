  // ---------- search: a skill by its name or words in its description, or a group ----------
  // A block opening or shutting by its height, so what is in it shows as the room for it opens. It starts from wherever
  // it is, so a second click mid-way turns it round; it shuts quicker than it opens, and with reduced motion at once.
  // shut: the block's style when shut, as { height: '0px', opacity: 0 }; done: called once it has come to rest.
  const ROLL = 'cubic-bezier(.32, .72, 0, 1)'; // as --roll
  function unroll(el, open, shut, ms, done, glass = el, ease = ROLL) { // glass: the pane whose size this moves
    const cur = el.getAnimations().find(a => a.id === 'unroll'), cs = getComputedStyle(el), keys = Object.keys(shut), from = {};
    for (const k of keys) from[k] = cur || !el.hidden ? cs[k] : shut[k];
    if (cur) { cur.onfinish = null; cur.cancel(); } // one that has just ended doesn't finish after this one began
    el.hidden = false; el.style.overflow = 'hidden'; // nothing in it sticks out while it moves
    el.style.pointerEvents = open ? '' : 'none'; // what is going away can't be picked
    let to = shut;
    if (open) { const now = getComputedStyle(el); to = {}; for (const k of keys) to[k] = now[k]; }
    const lens = RM ? null : lensOf.get(glass); // its lens lets go while it moves and settles once it rests
    const end = () => { if (!open) el.hidden = true; el.style.overflow = ''; el.style.pointerEvents = ''; if (lens) lens.release(); if (done) done(); };
    if (RM) { end(); return; }
    if (lens) lens.hold(glass.offsetWidth, Math.max(glass.offsetHeight, innerHeight));
    const a = el.animate([from, to], { id: 'unroll', duration: ms, fill: 'forwards', easing: ease });
    a.onfinish = () => { a.cancel(); end(); };
  }

  const q = $('q'), res = $('results'), resPane = $('resPane');
  let hits = [], hitAt = -1, hitTotal = 0, resOpen = false;
  // the list comes and goes as a skill card does, its front from the side the words start on
  const resPop = makePop({ host: resPane, prim: paneRims[2], sel: '.results', shown: () => { if (resOpen) markHit(); },
    fit: () => { // its list at the height it has, scrolled as it is
      const top = Math.round(res.scrollTop);
      return `.results .hits{max-height:none!important;height:${res.clientHeight}px!important;overflow:hidden!important}` +
        (top ? `.results .hits::before{content:"";display:block;margin-top:-${top}px}` : '');
    } });
  // a hyphen is the same as a space, so "code review" finds mp-code-review; the length stays, so a match can be marked.
  // The descriptions are also searched without accents (đ is d): "hoa don" and "hoá đơn" find "hóa đơn".
  const spaced = s => s.toLowerCase().replace(/[-_]/g, ' ');
  const plain = s => spaced(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const descs = nodes.map(n => { const d = `${n[2] || ''}\n${n[3] || ''}`.toLowerCase(); return [d, plain(d)]; });
  function findHits(v) {
    const typed = v.trim().toLowerCase(), bare = plain(typed);
    v = spaced(typed);
    if (!v) { hitTotal = 0; return []; }
    const out = [];
    for (let k = 0; k < GN; k++) {
      const at = plain(glabel(k)).indexOf(plain(v));
      if (gSize[k] && at >= 0) out.push({ g: k, rank: at ? 3 : 1, at, name: glabel(k) });
    }
    for (let i = 0; i < N; i++) {
      const n = nm(i), at = spaced(n).indexOf(v);
      if (at >= 0) out.push({ i, rank: n.length === v.length ? 0 : at ? 2 : 1, at, name: n });
      else if (v.length > 2 && descs[i][1].includes(bare)) { // the words just as typed come first
        out.push({ i, rank: descs[i][0].includes(typed) ? 4 : 5, at: -1, name: n });
      }
    }
    const words = bare.split(/\s+/);
    if (words.length > 1 && !out.some(h => h.i !== undefined)) { // no skill with the words as typed: then what has each of them, in any order
      const res = words.map(w => new RegExp('(^|[^a-z0-9])' + w.replace(/[^a-z0-9]/g, '\\$&'))), all = s => res.every(r => r.test(s));
      for (let k = 0; k < GN; k++) if (gSize[k] && all(plain(glabel(k))) && !out.some(h => h.g === k)) out.push({ g: k, rank: 1, at: -1, name: glabel(k) });
      for (let i = 0; i < N; i++) {
        const n = plain(nm(i)), named = all(n);
        if (named || all(n + '\n' + descs[i][1])) out.push({ i, rank: named ? 4 : 5, at: -1, name: nm(i), named });
      }
    }
    out.sort((a, b) => a.rank - b.rank || (b.g !== undefined) - (a.g !== undefined) || a.name.length - b.name.length || a.name.localeCompare(b.name));
    hitTotal = out.length;
    return out.slice(0, 8).map(h => Object.assign(h, { len: v.length }));
  }
  function showHits() {
    const open = !!q.value.trim() && document.activeElement === q;
    if (open || !resOpen) renderHits(); // a list on its way out keeps what it showed, and takes that with it
    showResults(open);
    markHit();
    setText($('hitSay'), open ? (hitTotal ? `${hitTotal} kết quả` : 'Không có skill hay nhóm nào khớp') : '');
  }
  function renderHits() {
    res.replaceChildren();
    hits.forEach((h, n) => {
      const li = el('li'), name = el('span', 'n');
      li.id = 'hit' + n; li.setAttribute('role', 'option');
      if (h.at >= 0) name.append(h.name.slice(0, h.at), el('mark', '', h.name.slice(h.at, h.at + h.len)), h.name.slice(h.at + h.len));
      else name.textContent = h.name;
      if (h.i !== undefined && RUN[h.i]) { li.classList.add(RUN[h.i] >= 1 ? 'on' : 'kept'); setRun(li, TINT[h.i]); }
      li.title = h.name;
      li.append(name, el('span', 'g', h.g !== undefined ? `Nhóm · ${GCOUNT[h.g]}` : glabel(gp(h.i)) + (h.at < 0 && !h.named ? ' · mô tả' : '')));
      // a mouse picks as it goes down; a finger may be about to scroll the list, so it picks as it lifts, with the search still focused
      let finger = false;
      li.addEventListener('pointerdown', e => { finger = e.pointerType === 'touch'; if (!finger) { e.preventDefault(); pickHit(n); } });
      li.addEventListener('mousedown', e => e.preventDefault());
      li.addEventListener('click', () => { if (finger) pickHit(n); });
      li.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' && hitAt !== n) { hitAt = n; markHit(); } });
      res.append(li);
    });
    const note = !hits.length ? 'Không thấy skill hay nhóm nào. Thử từ ngắn hơn.'
      : hitTotal > hits.length ? `Còn ${hitTotal - hits.length} kết quả, gõ thêm để thu hẹp` : '';
    if (note) { const li = el('li', 'empty', note); li.setAttribute('role', 'option'); li.setAttribute('aria-disabled', 'true'); res.append(li); }
  }
  function showResults(open) { // the list comes and goes as a skill card does; without the GPU it unfolds from under the bar
    q.setAttribute('aria-expanded', String(open));
    if (resPop.ok) {
      if (open === resOpen) { if (open) resPop.refresh(); return; } // new matches while it comes in: a new picture of them
      resOpen = open;
      if (open) resPop.open(); else resPop.close();
      return;
    }
    const opening = resOpen && resPane.getAnimations().some(a => a.id === 'unroll' && a.playState === 'running');
    if (open === resOpen && !(open && opening)) return; // as it was; one still opening goes on to its new height
    resOpen = open;
    unroll(resPane, open, { height: '0px', opacity: 0 }, open ? 420 : 260, () => { if (resOpen) markHit(); }); // it folds back quicker
  }
  function markHit() {
    hits.forEach((h, n) => { const li = $('hit' + n); if (li) li.setAttribute('aria-selected', String(n === hitAt)); });
    const cur = hitAt >= 0 ? $('hit' + hitAt) : null;
    if (cur) { q.setAttribute('aria-activedescendant', cur.id); if (!resPane.getAnimations().length && !resPane.classList.contains('revealing')) cur.scrollIntoView({ block: 'nearest' }); }
    else q.removeAttribute('aria-activedescendant');
  }
  function pickHit(n, kb = false) { // kb: chosen from the keyboard
    const h = hits[n];
    if (!h) return;
    q.value = ''; hits = []; hitAt = -1; showHits();
    if (h.g !== undefined) { if (kb) cv.focus({ preventScroll: true }); else q.blur(); setFocusGroup(h.g); }
    else { setFocusGroup(-1, false); select(h.i, true, q); }
    touched();
  }
  q.addEventListener('input', () => { hits = findHits(q.value); hitAt = hits.length ? 0 : -1; showHits(); });
  q.addEventListener('focus', () => { if (q.value.trim()) { hits = findHits(q.value); showHits(); } });
  q.addEventListener('blur', () => showResults(false));
  // a phone's keyboard leaves less of the page to see, and Safari's address bar floating on it takes the taps just above
  // its edge too: the list ends short of that, and the rest of it scrolls
  const vv = window.visualViewport;
  if (TOUCH && vv) vv.addEventListener('resize', () => {
    const room = vv.offsetTop + vv.height * vv.scale - q.closest('.field').getBoundingClientRect().bottom - 40;
    resPane.style.setProperty('--room', Math.max(96, Math.round(room)) + 'px');
  });
  q.addEventListener('keydown', e => {
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && hits.length) {
      e.preventDefault(); hitAt = (hitAt + (e.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length; markHit();
    } else if (e.key === 'Enter') { e.preventDefault(); pickHit(hitAt >= 0 ? hitAt : 0, true); }
    else if (e.key === 'Escape') { e.stopPropagation(); if (q.value) { q.value = ''; hits = []; showHits(); } else cv.focus({ preventScroll: true }); }
  });

