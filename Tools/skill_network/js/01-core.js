  const $ = id => document.getElementById(id);
  const D = DATA;
  if (!D || !D.nodes || !D.nodes.length) { $('status').textContent = 'Không có dữ liệu skill.'; return; }

  const TAU = Math.PI * 2, LAYOUT_V = 'net3d-2';
  const FOV = .9, NEAR = 6, YAW0 = -.55, PITCH0 = .3, PMAX = 1.35, SPIN = .015, ROT = .0055; // SPIN: the slow turn, about 7 minutes a round
  const FONT = 'Inter, "Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TOUCH = matchMedia('(pointer: coarse)').matches; // a finger: bigger targets. An attribute, not a media query, which a picture of a pane (paintPane) would answer by its own size
  document.documentElement.toggleAttribute('data-touch', TOUCH);
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const NF = new Intl.NumberFormat('vi-VN'), fmt = n => NF.format(n);
  const showStatus = text => { const s = $('status'); if (s) { s.hidden = false; s.textContent = text; } }; // the line in the middle of the page

