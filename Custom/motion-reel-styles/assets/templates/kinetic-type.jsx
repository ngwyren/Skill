// Kinetic type film for After Effects: 24 seconds in which only words and lines move.
// Run it with File > Scripts > Run Script File. It adds one folder to the open project and opens the film "PHIM CHỮ"; it does not save or close anything.
// Change the block CFG below and run it again: the folder of the last run is replaced. The moves are described in references/type-and-stroke.md.
// It is not one undo step on purpose: with an undo group every new run in the same session takes longer (15, 28, 47 seconds). To take it back, delete the folder.
(function () {
if (!app.project) app.newProject();
var HERE = $.fileName ? new File($.fileName).parent.fsName : Folder.desktop.fsName, TAG = 'kinetic-type template';
// ===== Change only this block: words, colours, font, pictures =====
var CFG = {
    name: 'Phim chữ', size: [1920, 1080], fps: 30,                         // timed for 120 beats a minute: 15 frames a beat
    bold: 'HelveticaNeue-Bold', medium: 'HelveticaNeue-Medium', black: 'HelveticaNeue-CondensedBlack', mono: 'Menlo-Regular', serif: 'BigCaslon-Medium', serifItalic: 'Baskerville-SemiBoldItalic',
    mix: ['HelveticaNeue-UltraLightItalic', 'HelveticaNeue-BoldItalic', 'HelveticaNeue-LightItalic', 'HelveticaNeue-CondensedBlack', 'HelveticaNeue-MediumItalic'],
    paper: 'f5f3f1', ink: '0e0c0d', accent: '2440ff', deep: '0c1763', flash: 'ddf880',
    labels: ['[STUDIO LAB]', '[30 FPS]'],
    open: ['Chữ này', 'biết đi'], openPhotos: ['1', '2', '3', '4'],                 // pictures: files of these names (.jpg or .png) in a folder called img next to this script; without them coloured cards stand in
    words: ['thì', 'sao', 'phải', 'đứng yên'],                            // three short words, then the one that falls apart
    ball: 'TƯNG', slide: 'cứ thế chạy tới',                              // ball: 3 to 5 capitals with flat tops
    giants: [['CH', 1], ['CH', 2], ['Ữ', 1], ['ĐỘ', 1], ['ĐỘ', 2], ['NG', 2]], title: 'CHỮ ĐỘNG',
    up: 'Từ này lên', down: 'từ kia xuống',
    digits: '30', hole: 1, units: ['khung hình', 'mỗi giây'], photos: ['5', '6'],   // hole: the digit the camera dives through, it needs a closed shape (0 6 8 9)
    walls: ['Nhanh', 'MẠNH', 'Đúng nhịp'],
    lead: 'Chữ biết', verbs: ['lăn', 'trượt', 'rơi', 'nảy', 'bay', 'lật', 'xoay', 'vỡ', 'tan', 'nở'],
    depth: ['Gần', 'xa', 'sâu'],
    burst: ['KHÔNG', 'MỘT', 'CHỮ', 'NÀO', 'ĐỨNG'], still: 'YÊN',
    sign: 'MOTION', signFront: [1, 3],                                                       // signFront: which letters lie over the handwritten word (0 = first). That word is the line of points RIBBON
    signSmall: 'Không một chữ nào đứng yên'
};
function T(l, n) { return l.property('ADBE Transform Group').property('ADBE ' + n); }
function ease(p, a, b, c) {
    var V = PropertyValueType, t = p.propertyValueType, v = p.keyValue(a), w = p.keyValue(b), dt = p.keyTime(b) - p.keyTime(a), o = Math.max(c[0], .001), i = Math.max(1 - c[2], .001), d = [], q = 0, n, x = [], y = [];
    if (t === V.SHAPE || t === V.TEXT_DOCUMENT) { v = [0]; w = [0]; }
    if (!(v instanceof Array)) { v = [v]; w = [w]; }
    for (n = 0; n < v.length; n++) { d.push(w[n] - v[n]); q += d[n] * d[n]; }
    if (t === V.TwoD_SPATIAL || t === V.ThreeD_SPATIAL || t === V.COLOR) d = [Math.sqrt(q)];
    if (t === V.SHAPE || t === V.TEXT_DOCUMENT) d = [0];
    for (n = 0; n < d.length; n++) { x.push(new KeyframeEase(c[1] / o * d[n] / dt, o * 100)); y.push(new KeyframeEase((1 - c[3]) / i * d[n] / dt, i * 100)); }
    var ia = p.keyInTemporalEase(a), ob = p.keyOutTemporalEase(b), ta = p.keyInInterpolationType(a), tb = p.keyOutInterpolationType(b), B = KeyframeInterpolationType.BEZIER;
    p.setTemporalEaseAtKey(a, ia, x); p.setTemporalEaseAtKey(b, y, ob);
    p.setInterpolationTypeAtKey(a, ta, B); p.setInterpolationTypeAtKey(b, B, tb);
}
function K(p, keys) { // K(property, [[time, value, curve to the next key], ...])
    var V = PropertyValueType, i, z, k;
    for (i = 0; i < keys.length; i++) p.setValueAtTime(keys[i][0], keys[i][1]);
    if (p.propertyValueType === V.TwoD_SPATIAL || p.propertyValueType === V.ThreeD_SPATIAL) for (k = 1; k <= p.numKeys; k++) { z = p.propertyValueType === V.TwoD_SPATIAL ? [0, 0] : [0, 0, 0]; p.setSpatialTangentsAtKey(k, z, z); }
    for (i = 0; i + 1 < keys.length; i++) if (keys[i][2]) ease(p, p.nearestKeyIndex(keys[i][0]), p.nearestKeyIndex(keys[i + 1][0]), keys[i][2]);
    return p;
}
function fx(l, match, vals) { var e = l.property('ADBE Effect Parade').addProperty(match), k; for (k in vals) e.property(k).setValue(vals[k]); return e; }
function blur(l, v) { var e = fx(l, 'ADBE Gaussian Blur 2', { 'ADBE Gaussian Blur 2-0003': 1 }); var p = e.property('ADBE Gaussian Blur 2-0001'); if (v instanceof Array) K(p, v); else p.setValue(v); return l; }
function solid(c, name, col, w, h) { var l = c.layers.addSolid(col, name, w || c.width, h || c.height, 1, c.duration); l.source.parentFolder = ROOT; return l; }
function vec(c, name) { var l = c.layers.addShape(); l.name = name; l.motionBlur = true; return l; }
function grp(l, name) { var g = l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group'); if (name) g.name = name; return g; }
function part(g, kind, size, o) { // kind: rect, dot or a Shape; o: fill, stroke, width, round, at, dash
    o = o || {}; var v = g.property('ADBE Vectors Group'), s;
    if (kind === 'rect') { s = v.addProperty('ADBE Vector Shape - Rect'); s.property('ADBE Vector Rect Size').setValue(size); if (o.round) s.property('ADBE Vector Rect Roundness').setValue(o.round); if (o.at) s.property('ADBE Vector Rect Position').setValue(o.at); }
    else if (kind === 'dot') { s = v.addProperty('ADBE Vector Shape - Ellipse'); s.property('ADBE Vector Ellipse Size').setValue(size); if (o.at) s.property('ADBE Vector Ellipse Position').setValue(o.at); }
    else { s = v.addProperty('ADBE Vector Shape - Group'); s.property('ADBE Vector Shape').setValue(kind); }
    if (o.trim) { var tr = v.addProperty('ADBE Vector Filter - Trim'); if (o.trim instanceof Array) K(tr.property('ADBE Vector Trim End'), o.trim); else tr.property('ADBE Vector Trim End').setValue(o.trim); }
    if (o.stroke) { var k = v.addProperty('ADBE Vector Graphic - Stroke'); k.property('ADBE Vector Stroke Color').setValue(o.stroke.concat(1)); k.property('ADBE Vector Stroke Width').setValue(o.width || 2); k.property('ADBE Vector Stroke Line Cap').setValue(o.cap || 2); k.property('ADBE Vector Stroke Line Join').setValue(2); if (o.dash) { var d = k.property('ADBE Vector Stroke Dashes'); d.addProperty('ADBE Vector Stroke Dash 1').setValue(o.dash[0]); d.addProperty('ADBE Vector Stroke Gap 1').setValue(o.dash[1]); } }
    if (o.fill) v.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(o.fill.concat(1));
    return v.property(1);                                                  // the older reference dies when a fill is added
}
function poly(pts, closed, ti, to) { var s = new Shape(), i, z = []; for (i = 0; i < pts.length; i++) z.push([0, 0]); s.vertices = pts; s.inTangents = ti || z; s.outTangents = to || z; s.closed = !!closed; return s; }
function text(c, str, size, col, font, o) { // o: align (left center right), track, lead, parts [[from, to, font or colour]]
    o = o || {}; var l = c.layers.addText(str), p = l.property('ADBE Text Properties').property('ADBE Text Document'), d = p.value, i, r; d.resetCharStyle(); try { d.direction = ParagraphDirection.DIRECTION_LEFT_TO_RIGHT; } catch (e1) {}
    d.font = font || SANS; d.fontSize = size; d.applyFill = true; d.fillColor = col; d.applyStroke = false; d.tracking = o.track === undefined ? -35 : o.track; if (o.lead) { d.autoLeading = false; d.leading = o.lead; }
    d.justification = { left: ParagraphJustification.LEFT_JUSTIFY, right: ParagraphJustification.RIGHT_JUSTIFY, center: ParagraphJustification.CENTER_JUSTIFY }[o.align || 'center']; // a table: ExtendScript reads nested ?: from the left
    if (o.parts) for (i = 0; i < o.parts.length; i++) { r = d.characterRange(o.parts[i][0], o.parts[i][1]); if (typeof o.parts[i][2] === 'string') r.font = o.parts[i][2]; else r.fillColor = o.parts[i][2]; if (o.parts[i][3]) r.fontSize = o.parts[i][3]; if (o.parts[i][4] !== undefined) r.tracking = o.parts[i][4]; }
    p.setValue(d); l.motionBlur = true; return l;
}
function put(l, x, y, z) { T(l, 'Position').setValue(z === undefined ? [x, y] : [x, y, z]); return l; }
function span(l, a, b) { l.startTime = l.startTime; l.inPoint = a; l.outPoint = b; return l; }
function kid(l, n) { l.setParentWithJump(n); return l; }                  // parent without After Effects rewriting the child's values
function nul(c, name, x, y, z) { var n = c.layers.addNull(c.duration); n.source.parentFolder = ROOT; n.name = name; n.source.name = name; if (z !== undefined) n.threeDLayer = true; T(n, 'Anchor Point').setValue(z === undefined ? [0, 0] : [0, 0, 0]); T(n, 'Position').setValue(z === undefined ? [x, y] : [x, y, z]); return n; }
var W = CFG.size[0], H = CFG.size[1], FPS = CFG.fps, ROOT, WHITE = [1, 1, 1], SANS = CFG.medium, SEED = 7;
var ENTER = [.16, 1, .3, 1], LEAVE = [.7, 0, .84, 0], WHIP = [.9, 0, .1, 1], MOVE = [.65, 0, .35, 1], LIN = [0, 0, 1, 1], POP = [.34, 1.56, .64, 1], BUFF = [.02, .837, .2, .999];
function hex(h) { return [parseInt(h.substr(0, 2), 16)/255, parseInt(h.substr(2, 2), 16)/255, parseInt(h.substr(4, 2), 16)/255]; }
var PAPER = hex(CFG.paper), INK = hex(CFG.ink), BLUE = hex(CFG.accent), DEEP = hex(CFG.deep), LIME = hex(CFG.flash);
function f(n) { return n / FPS; }
function rnd(a, b) { SEED = (SEED * 16807) % 2147483647; return a + (b - a) * SEED / 2147483647; }   // the same numbers every run
function comp(name, frames, bg, w, h) { var c = app.project.items.addComp(name, w || W, h || H, 1, f(frames), FPS); c.parentFolder = ROOT; c.bgColor = bg; c.motionBlur = true; c.shutterAngle = 240; c.shutterPhase = -120; c.motionBlurSamplesPerFrame = 16; c.motionBlurAdaptiveSampleLimit = 64; if (!w) solid(c, 'Nền', bg); return c; }
// Letter timing lives in an expression selector: every letter runs the same curve, a few frames after the one before it.
var BZ = 'function bz(p,a,b,c,d){if(p<=0)return 0;if(p>=1)return 1;var l=0,h=1,t=.5,i,x;for(i=0;i<16;i++){t=(l+h)/2;x=3*(1-t)*(1-t)*t*a+3*(1-t)*t*t*c+t*t*t;if(x<p)l=t;else h=t;}return 3*(1-t)*(1-t)*t*b+3*(1-t)*t*t*d+t*t*t;}\n';
function animator(l, name, props, expr) {
    var all = l.property('ADBE Text Properties').property('ADBE Text Animators'), a = all.addProperty('ADBE Text Animator'), i, n = all.numProperties; a.name = name;
    for (i = 0; i < props.length; i++) all.property(n).property('ADBE Text Animator Properties').addProperty(props[i][0]).setValue(props[i][1]);
    all.property(n).property('ADBE Text Selectors').addProperty('ADBE Text Expressible Selector').property('ADBE Text Expressible Amount').expression = BZ + expr;
}
function wave(t0, step, len, c, out) { return 'var p=(time-(' + f(t0) + ')-(textIndex-1)*' + f(step) + ')/' + f(len) + ',e=bz(p,' + c.join(',') + ');' + (out ? '100*e' : '100*(1-e)') + ';'; }
function typeOn(l, t0, step) { animator(l, 'Gõ từng chữ', [['ADBE Text Opacity', 0]], '(time+.0001-' + f(t0) + ')*' + FPS + '>=(textIndex-1)*' + step + '?0:100;'); }
function typeOff(l, t0, step) { animator(l, 'Xoá từ cuối', [['ADBE Text Opacity', 0]], '(time+.0001-' + f(t0) + ')*' + FPS + '>=(textTotal-textIndex)*' + step + '?100:0;'); }
function box(x0, y0, x1, y1) { var s = new Shape(); s.vertices = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; s.closed = true; return s; }
function mask(l, s) { l.property('ADBE Mask Parade').addProperty('ADBE Mask Atom').property('ADBE Mask Shape').setValue(s); return l; }
function roll(c, str, size, col, font, x, y, o) { // letters roll through a slot. o.from 1: up from below, -1: down from above; they leave the same way
    var l = text(c, str, size, col, font, { align: o.align || 'center', track: o.track === undefined ? -25 : o.track }), r = l.sourceRectAtTime(0, false), top = -(o.top || .98) * size, bot = (o.bot || .27) * size, h = bot - top, s = o.from || 1;
    mask(l, box(r.left - .08*size, top, r.left + r.width + .08*size, bot));
    animator(l, 'Lăn vào', [['ADBE Text Position 3D', [0, s*h, 0]]], wave(o.t, o.step || 2.5, o.len || 13, o.curve || ENTER));
    if (o.out !== undefined) animator(l, 'Lăn ra', [['ADBE Text Position 3D', [0, -s*h, 0]]], wave(o.out, o.stepOut || 1.3, o.lenOut || 8, LEAVE, 1));
    return put(l, x, y);
}
function split(c, str, size, col, font, cx, y, track) { // one layer per letter, each turning round its own middle
    var m = text(c, str, size, col, font, { align: 'left', track: track }), p = m.property('ADBE Text Properties').property('ADBE Text Document'), full = m.sourceRectAtTime(0, false), x0 = cx - full.width/2 - full.left, out = [], i, d, r, l, q;
    for (i = 0; i < str.length; i++) { if (str.charAt(i) === ' ') continue; d = p.value; d.text = str.substr(0, i + 1); p.setValue(d); r = m.sourceRectAtTime(0, false); l = text(c, str.charAt(i), size, col, font, { align: 'left', track: 0 }); q = l.sourceRectAtTime(0, false);
        T(l, 'Anchor Point').setValue([q.left + q.width/2, -.357*size]); out.push({ l: l, w: q.width, h: .714*size, x: x0 + r.left + r.width - q.width/2, y: y - .357*size }); put(l, out[out.length-1].x, out[out.length-1].y); }
    m.remove(); return out;
}
function fit(l, mw, mh) { var r = l.sourceRectAtTime(0, false), s = Math.min(mw/r.width, mh/r.height) * 100; T(l, 'Anchor Point').setValue([r.left + r.width/2, r.top + r.height/2]); T(l, 'Scale').setValue([s, s, 100]); put(l, W/2, H/2); return s; }
function punch(l, s, from, t, len) { K(T(l, 'Scale'), [[f(t), [s*from, s*from, 100], ENTER], [f(t + len), [s, s, 100]]]); }
function pivot(c, x, y) { var n = nul(c, 'Máy', x, y); T(n, 'Anchor Point').setValue([x, y]); return n; }   // a flat camera: children keep the composition's coordinates
// The pen, after Buff Motion's own files: one key at every bend. Fast between bends, almost a stop on each, a long soft landing on the last two percent.
var HAND = [.4, .07, .33, .96], RIBBON = [[-120,-30,0],[20,-60,0],[130,-250,0],[205,-470,0],[190,-590,1],[120,-540,0],[75,-330,0],[75,-110,0],[135,0,1],[235,-50,0],[330,-190,0],[445,-262,1],[345,-235,0],[290,-110,0],[345,-2,1],[440,-70,0],[500,-235,1],[482,-90,0],[540,0,1],[640,-70,0],[745,-270,0],[815,-480,0],[795,-590,1],[722,-530,0],[680,-310,0],[685,-90,0],[770,2,1],[885,-60,0],[905,-190,0],[840,-255,1],[800,-170,0],[900,-120,0],[1060,-165,0],[1230,-250,0]];   // "lab" in one stroke
function route(P, z, ox, oy) { // points [x, y, kind]: 0 passes through, 1 bend, 2 sharp corner. Gives the shape and how far along each bend lies, in percent
    var s = new Shape(), v = [], a = [], b = [], n = P.length, i, k, p, r, d, t, u, x, y, px, py, L = 0, at = [0], stops = [0];
    for (i = 0; i < n; i++) { p = P[Math.max(0, i-1)]; r = P[Math.min(n-1, i+1)]; d = P[i][2] === 2 ? [0, 0] : [(r[0] - p[0])*z/6, (r[1] - p[1])*z/6]; v.push([ox + P[i][0]*z, oy + P[i][1]*z]); b.push(d); a.push([-d[0], -d[1]]); }
    for (i = 0; i + 1 < n; i++) { px = v[i][0]; py = v[i][1]; for (k = 1; k <= 16; k++) { t = k/16; u = 1 - t; x = u*u*u*v[i][0] + 3*u*u*t*(v[i][0] + b[i][0]) + 3*u*t*t*(v[i+1][0] + a[i+1][0]) + t*t*t*v[i+1][0]; y = u*u*u*v[i][1] + 3*u*u*t*(v[i][1] + b[i][1]) + 3*u*t*t*(v[i+1][1] + a[i+1][1]) + t*t*t*v[i+1][1]; L += Math.sqrt((x-px)*(x-px) + (y-py)*(y-py)); px = x; py = y; } at.push(L); }
    for (i = 1; i + 1 < n; i++) if (P[i][2]) stops.push(at[i]/L*100); stops.push(100); s.vertices = v; s.inTangents = a; s.outTangents = b; s.closed = false; return { shape: s, stops: stops };
}
function pen(p, stops, t0, len) { var w = [], sum = 0, i, t = t0, k = [[f(t0), 0, HAND]], n = stops.length; for (i = 1; i < n; i++) { w.push(Math.sqrt(stops[i] - stops[i-1])); sum += w[i-1]; } for (i = 1; i < n; i++) { t += w[i-1]/sum*len*.72; k.push([f(t), i === n-1 ? 98.2 : stops[i], HAND]); } k.push([f(t0 + len), 100]); return K(p, k); }
function ink(c, name, P, o) { // o: col, width, draw [start, length], rub [start, length], nib [x, y] with copies for a flat pen, edge and band colours, cap 1 flat 2 round, x, y, scale
    var l = vec(c, name), R = route(P, o.scale || 1, o.x || 0, o.y || 0), nib = o.nib || [0, 0];
    function band(col, a, b, n) { var g = grp(l), v = g.property('ADBE Vectors Group'), t, k, r; v.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(R.shape); t = v.addProperty('ADBE Vector Filter - Trim'); pen(t.property('ADBE Vector Trim End'), R.stops, o.draw[0], o.draw[1]); if (o.rub) pen(t.property('ADBE Vector Trim Start'), R.stops, o.rub[0], o.rub[1]);
        k = v.addProperty('ADBE Vector Graphic - Stroke'); k.property('ADBE Vector Stroke Color').setValue(col.concat(1)); k.property('ADBE Vector Stroke Width').setValue(o.width); k.property('ADBE Vector Stroke Line Cap').setValue(o.cap || 1); k.property('ADBE Vector Stroke Line Join').setValue(o.join || 2);
        if (n > 1) { r = v.addProperty('ADBE Vector Filter - Repeater'); r.property('ADBE Vector Repeater Copies').setValue(n); r.property('ADBE Vector Repeater Transform').property('ADBE Vector Repeater Position').setValue([nib[0]*(b-a)/(n-1), nib[1]*(b-a)/(n-1)]); } g.property('ADBE Vector Transform Group').property('ADBE Vector Position').setValue([nib[0]*a, nib[1]*a]); }
    if (o.edge) band(o.edge, .5, .5, 1); if (o.band) band(o.band, .2, .46, 7); band(o.col, -.5, o.band ? .2 : .5, o.copies || 1); put(l, 0, 0); span(l, f(o.draw[0]), o.rub ? f(o.rub[0] + o.rub[1]) : c.duration); return l;
}
function marker(c, cx, cy, rx, ry, col, width, t0, len) { // a felt pen circles the word, then three ticks at the corner
    var P = [], i, a, l, g; for (i = 0; i <= 15; i++) { a = (-62 - i*26.5) * Math.PI/180; P.push([cx + Math.cos(a)*rx*(.95 + i*.005), cy + Math.sin(a)*ry*(.9 + i*.012), i === 4 || i === 11 ? 1 : 0]); }
    l = ink(c, 'Bút dạ', P, { col: col, width: width, cap: 2, draw: [t0, len] }); g = vec(c, 'Ba gạch nhấn'); for (i = 0; i < 3; i++) { a = (-62 + i*17) * Math.PI/180; part(grp(g), poly([[cx + Math.cos(a)*(rx + 62), cy + Math.sin(a)*(ry + 62)], [cx + Math.cos(a)*(rx + 62) + Math.cos(a)*70, cy + Math.sin(a)*(ry + 62) + Math.sin(a)*78]]), 0, { stroke: col, width: 15, trim: [[f(t0 + len*.62 + i*2), 0, BUFF], [f(t0 + len*.62 + i*2 + 5), 100]] }); } put(g, 0, 0); span(g, f(t0 + len*.62), c.duration); return [l, g];
}
function snake(c, col, t0, len) { // a thick line runs round the frame and thins out as it goes; it lies on the edge, so half of it shows
    var l = vec(c, 'Rắn chạy viền'), g = grp(l), v = g.property('ADBE Vectors Group'), t, k, e = function (x) { return f(t0 + len*x); }; v.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(poly([[0, H], [0, 0], [W, 0], [W, H], [0, H], [0, 0], [W, 0]])); t = v.addProperty('ADBE Vector Filter - Trim');
    K(t.property('ADBE Vector Trim End'), [[e(0), 4, [.1, .5, .4, 1]], [e(.3), 52, HAND], [e(.62), 74, HAND], [e(.95), 100]]); K(t.property('ADBE Vector Trim Start'), [[e(0), 0, [.3, .3, .4, 1]], [e(.3), 17, HAND], [e(.62), 50, HAND], [e(1), 100]]);
    k = v.addProperty('ADBE Vector Graphic - Stroke'); k.property('ADBE Vector Stroke Color').setValue(col.concat(1)); k.property('ADBE Vector Stroke Line Join').setValue(1); K(k.property('ADBE Vector Stroke Width'), [[e(0), 330, [.2, .4, .3, 1]], [e(.35), 74, LIN], [e(1), 26]]); put(l, 0, 0); span(l, f(t0), f(t0 + len)); return l;
}
function sZigzag() { // a stroke as wide as half the screen scribbles over the picture, then is rubbed out from its start
    var c = comp('06b Nét phủ màn hình', 34, LIME, W, H); ink(c, 'Zigzag', [[-420, 1190, 0], [2240, 900, 2], [-320, 670, 2], [2240, 390, 2], [-320, 130, 2], [2340, -160, 0]], { col: LIME, width: 560, join: 2, draw: [0, 19], rub: [12, 20] }); return c;
}
function swell(l, col, t0, len, width) { // the letters' outline fattens until the word has swallowed the screen: hardly anything for half the time, then all at once (The Lab, OVO)
    var p = l.property('ADBE Text Properties').property('ADBE Text Document'), d = p.value, all, a; d.applyStroke = true; d.strokeColor = col; d.strokeWidth = 0; d.strokeOverFill = true; try { d.lineJoinType = LineJoinType.LINE_JOIN_ROUND; } catch (e1) {} p.setValue(d);
    all = l.property('ADBE Text Properties').property('ADBE Text Animators'); a = all.addProperty('ADBE Text Animator'); a.name = 'Viền nở'; a.property('ADBE Text Selectors').addProperty('ADBE Text Selector'); a = all.property(all.numProperties); K(a.property('ADBE Text Animator Properties').addProperty('ADBE Text Stroke Width'), [[f(t0), 0, [.85, 0, .8, .6]], [f(t0 + len), width]]); return l;
}
// Five moves measured from Buff Motion's reel and posts.
function corner(x, y, s, a, b) { return poly([[x + a*s, y], [x, y], [x, y + b*s]]); }
function sOpen() { // two lines roll in, draw back, burst apart; pictures flip open between them
    var c = comp('01 Bung dòng', 82, INK), n = pivot(c, W/2, H/2), S = 400, A, B, i, p, q, r, t, x, y, m, b, P = CFG.openPhotos, bw = 560, bh = 310; camera(c, 1800);
    A = roll(c, CFG.open[0], S, PAPER, CFG.serif, W/2, 0, { from: 1, t: -5, step: 1.3, len: 12, track: -35, curve: BUFF, top: 1.02 }); B = roll(c, CFG.open[1], S, PAPER, CFG.serif, W/2, 0, { from: 1, t: 3, step: 1.3, len: 12, track: -35, curve: BUFF, top: 1.02 });
    K(T(A, 'Position'), [[0, [W/2, H/2 - 20], LIN], [f(33), [W/2, H/2 - 20], [.8, 0, .1, 1]], [f(43), [W/2, 340], LIN], [f(67), [W/2, 330], LEAVE], [f(76), [W/2, -420]]]); K(T(B, 'Position'), [[0, [W/2, H/2 + .84*S], LIN], [f(33), [W/2, H/2 + .84*S], [.8, 0, .1, 1]], [f(43), [W/2, 968], LIN], [f(67), [W/2, 972], LEAVE], [f(76), [W/2, 1800]]]); kid(A, n); kid(B, n);
    K(T(n, 'Scale'), [[0, [74, 74, 100], BUFF], [f(16), [68, 68, 100], LIN], [f(22), [67, 67, 100], MOVE], [f(31), [52, 52, 100], LIN], [f(33), [52, 52, 100], [.8, 0, .1, 1]], [f(43), [100, 100, 100], LIN], [f(67), [104, 104, 100], LEAVE], [f(76), [130, 130, 100]]]);
    for (i = 0; i < P.length; i++) { t = 36 + i*8; p = c.layers.add(photo(P[i], i)); p.name = 'Ảnh lật ' + (i + 1); q = Math.max(bw/p.width, bh/p.height); x = bw/q/2; y = bh/q/2; mask(p, box(p.width/2 - x, p.height/2 - y, p.width/2 + x, p.height/2 + y)); p.threeDLayer = true; span(p, f(t), c.duration); put(p, W/2, H/2 - 22, -i*6); q *= 100; r = i % 2 ? 1 : -1;
        K(T(p, 'Scale'), [[f(t), [q*.9, q*.9, 100], BUFF], [f(t + 14), [q, q, 100], LIN], [f(81), [q*1.05, q*1.05, 100]]]); b = [[f(t), r*88, BUFF], [f(t + 13), 0, LIN], [f(66), 0, LEAVE], [f(72), -90]]; if (t + 13 > 65) b = [[f(t), r*88, BUFF], [f(66), 0, LEAVE], [f(72), -90]]; K(T(p, 'Rotate X'), b); K(T(p, 'Rotate Z'), [[f(t), r*26, BUFF], [f(t + 14), i === P.length - 1 ? 0 : r*7]]); if (i < P.length - 1) p.outPoint = f(t + 15); else p.outPoint = f(72); p.motionBlur = true; }
    m = vec(c, 'Góc khung'); for (i = 0; i < 4; i++) { x = i % 2 ? 1 : -1; y = i > 1 ? 1 : -1; part(grp(m), corner(x*(bw/2 + 44), y*(bh/2 + 30), 46, -x, -y), 0, { stroke: PAPER, width: 4, cap: 1 }); } m.threeDLayer = true; put(m, W/2, H/2 - 22, 0); span(m, f(38), f(73)); K(T(m, 'Scale'), [[f(38), [60, 0, 100], BUFF], [f(52), [100, 100, 100], LIN], [f(66), [106, 106, 100], LEAVE], [f(73), [150, 0, 100]]]);
    q = [[0, -24, 2]]; for (i = 0; i < 8; i++) q.push([12 + i*96, 26, 0], [44 + i*96, 34, 1], [112 + i*96, -34, 2]); ink(c, 'Nét ngoáy', q, { col: LIME, width: 12, cap: 2, x: 730, y: 1034, scale: .6, draw: [44, 24], rub: [62, 11] });
    for (i = 0; i < 2; i++) { m = text(c, CFG.labels[i], 30, PAPER, CFG.mono, { align: i ? 'right' : 'left', track: 0 }); put(m, i ? W - 90 : 90, H/2 - 14); typeOn(m, 44 + i*3, .6); typeOff(m, 64, .5); } return c;
}
function sWords() { // one word at a time, then the last one falls apart letter by letter
    var c = comp('02 Từng từ', 50, INK, W, H), w = CFG.words, at = [0, 9, 14, 19], i, l, s, L, q, a, r, d, k = [.45, 1, 1]; c.motionBlur = true;
    for (i = 0; i < 3; i++) { if (i) { s = solid(c, 'Nền ' + i, PAPER); span(s, f(at[i]), f(at[i+1])); } l = text(c, w[i], 330, i ? BLUE : PAPER, CFG.medium, { track: -20 }); r = l.sourceRectAtTime(0, false); T(l, 'Anchor Point').setValue([r.left + r.width/2, -.26*330]); put(l, W/2, H/2); span(l, f(at[i]), f(at[i+1])); animator(l, 'Khép chữ', [['ADBE Text Tracking Amount', i ? 130 : 40]], 'var e=bz((time-' + f(at[i]) + ')/' + f(6) + ',' + BUFF.join(',') + ');100*(1-e);'); K(T(l, 'Scale'), [[f(at[i]), [k[i]*100 + (i ? 8 : 0), k[i]*100 + (i ? 8 : 0), 100], i ? LIN : BUFF], [f(at[i+1]), [100, 100, 100]]]); }
    s = solid(c, 'Nền 3', INK); span(s, f(19), c.duration); camera(c, 1900); L = split(c, w[3], 360, PAPER, CFG.medium, W/2, H/2 + .26*360, -20);
    for (i = 0; i < L.length; i++) { q = L[i]; l = q.l; l.threeDLayer = true; a = T(l, 'Anchor Point').value; T(l, 'Anchor Point').setValue([a[0], a[1], 0]); span(l, f(19), c.duration); d = (q.x - W/2); r = [180, -165, 200, -180, 150, -205, 190, -160][i % 8]; s = 24 + [0, 2, 1, 3, 0, 2, 1, 3][i % 8]; K(T(l, 'Position'), [[f(19), [W/2 + d*1.05, q.y, 0], LIN], [f(s), [q.x, q.y, 0], BUFF], [f(s + 9), [W/2 + d*1.3, q.y + [-60, 70, -20, 90, -90, 40, -50, 60][i % 8], 0], LIN], [f(49), [W/2 + d*1.5, q.y + [-100, 120, -40, 150, -150, 70, -90, 100][i % 8], 0]]]); K(T(l, 'Rotate Z'), [[f(s), 0, BUFF], [f(s + 10), r, LIN], [f(49), r*1.12]]); K(T(l, 'Rotate Y'), [[f(s), 0, BUFF], [f(s + 10), i % 3 === 1 ? 180 : 0, LIN], [f(49), i % 3 === 1 ? 200 : 24]]); } return c;
}
function sBall() { // a ball drops, the word springs up, the ball hops over every letter and swallows the screen
    var c = comp('03 Bóng nảy trên chữ', 47, PAPER), S = 730, base = 930, top = base - .714*S, R = 58, L = split(c, CFG.ball, S, INK, CFG.black, W/2, base, -10), i, k, l, q, a, hit = [], y = [], x = [], s = [], up = [.333, .667, .667, 1], dn = [.333, 0, .667, .333], X, Y, h;
    for (i = 0; i < L.length; i++) hit.push(15 + i * Math.round(15/(L.length - 1)));
    for (i = 0; i < L.length; i++) { q = L[i]; l = q.l; h = hit[i]; a = T(l, 'Anchor Point').value; T(l, 'Anchor Point').setValue([a[0], 0]); put(l, q.x, base); l.inPoint = f(6); k = 6.5 + Math.min(i, 3); K(T(l, 'Scale'), [[f(6), [130, 4, 100], LIN], [f(k), [130, 4, 100], POP], [f(h - 1 > k + 7 ? k + 7 : h - 1), [100, 100, 100], LIN], [f(h), [100, 100, 100], LIN], [f(h + 1.5), [113, 70, 100], POP], [f(h + 11), [100, 100, 100]]]); }
    l = vec(c, 'Bóng'); part(grp(l), 'dot', [R*2, R*2], { fill: BLUE }); T(l, 'Position').dimensionsSeparated = true; X = T(l, 'Position_0'); Y = T(l, 'Position_1'); k = top - R;
    y = [[0, 90, dn], [f(6), base - R, up], [f(10.5), 110, dn]]; x = [[0, L[0].x, LIN], [f(hit[0]), L[0].x, LIN]]; s = [[0, [84, 122, 100], LIN], [f(5), [78, 132, 100], LIN], [f(6), [138, 66, 100], LIN], [f(7.5), [84, 120, 100], LIN], [f(10.5), [100, 100, 100], LIN]];
    for (i = 0; i < L.length; i++) { h = hit[i]; y.push([f(h), k + 30, up]); s.push([f(h - 1), [88, 116, 100], LIN], [f(h), [134, 70, 100], LIN], [f(h + 1.5), [90, 114, 100], LIN]); if (i < L.length - 1) { y.push([f((h + hit[i+1])/2), k - 190, dn]); x.push([f(hit[i+1]), L[i+1].x, LIN]); } }
    y.push([f(35), k - 170, dn], [f(45), H/2]); x[x.length-1][2] = [.3, .5, .6, 1]; x.push([f(41), W/2]); s.push([f(34), [100, 100, 100], LEAVE], [f(45), [2300, 2300, 100]]); K(Y, y); K(X, x); K(T(l, 'Scale'), s);
    l = vec(c, 'Mặt đất'); part(grp(l), 'rect', [W, 6], { fill: INK }); put(l, W/2, base + 3); l.moveToEnd(); l.moveBefore(c.layer(c.numLayers - 1)); K(T(l, 'Scale'), [[0, [0, 100, 100], BUFF], [f(8), [100, 100, 100]]]); return c;
}
function sSlide() { // one long giant line runs past, lighting up letter by letter, then pulls back to show itself whole
    var c = comp('04 Chữ chạy ngang', 47, BLUE), S = 520, l = text(c, CFG.slide, S, PAPER, CFG.medium, { align: 'left', track: -30 }), r = l.sourceRectAtTime(0, false), w = r.width, n = CFG.slide.length, y = 430, m, i, e = W - 130 - w, z = Math.min(100, 1740/w*100), a = [];
    T(l, 'Anchor Point').setValue([r.left + w/2, -.26*S]); function at(x) { return [x + w/2, y]; }
    K(T(l, 'Position'), [[0, at(1000), BUFF], [f(9), at(190), LIN], [f(12), at(170), [.55, 0, .2, 1]], [f(30), at(e), LIN], [f(32), at(e - 12), [.6, 0, .2, 1]], [f(43), [W/2, H/2], LIN], [f(47), [W/2, H/2]]]); K(T(l, 'Scale'), [[f(32), [100, 100, 100], [.6, 0, .2, 1]], [f(43), [z, z, 100], LIN], [f(47), [z*.98, z*.98, 100]]]);
    animator(l, 'Sáng dần', [['ADBE Text Opacity', 24]], 'var k=(time-' + f(3) + '-(textIndex-1)*' + f(24/n) + ')/' + f(3) + ';100*(1-Math.max(0,Math.min(1,k)));'); animator(l, 'Nhún', [['ADBE Text Position 3D', [0, 70, 0]]], wave(3, 24/n, 9, BUFF));
    m = vec(c, 'Mũi tên'); part(grp(m), poly([[-210, 0], [160, 0]]), 0, { stroke: LIME, width: 62, cap: 1, trim: [[f(2), 0, [.9, 0, .83, .83]], [f(8), 100]] }); for (i = -1; i < 2; i += 2) part(grp(m), poly([[192, -22*i], [10, 160*i]]), 0, { stroke: LIME, width: 62, cap: 1, trim: [[f(7.5), 0, [.17, .17, 0, 1]], [f(12), 100, [.54, 0, .67, 1]], [f(14), 86, [.17, 0, .83, 1]], [f(16), 92]] }); span(m, f(2), f(31)); K(T(m, 'Position'), [[f(2), [330, 850], LIN], [f(13), [360, 850], MOVE], [f(17), [290, 850], LEAVE], [f(29), [W + 420, 850]]]); return c;
}
function sList() { // a list unfolds line by line with a colour running down it, then folds away from the top
    var c = comp('06 Danh sách lật mở', 62, DEEP), S = 225, gap = 205, n, i, l, r, t, V = CFG.verbs, N = V.length, s, u, y0 = H*.57, y1 = H - 60 - N*gap; camera(c, 1500); n = nul(c, 'Cuộn', 0, 0, 0);
    for (i = 0; i < N; i++) { s = CFG.lead + ' ' + V[i]; l = text(c, s, S, PAPER, CFG.medium, { track: -30, parts: [[CFG.lead.length + 1, s.length, CFG.serifItalic]] }); l.threeDLayer = true; r = l.sourceRectAtTime(0, false); T(l, 'Anchor Point').setValue([r.left + r.width/2, -.86*S, 0]); put(l, W/2, i*gap, 0); kid(l, n); t = 1 + i*3; u = 45.5 + Math.max(0, i - (N - 6))*1.7; span(l, f(t), f(u + 6));
        K(T(l, 'Rotate X'), [[f(t), -96, BUFF], [f(t + 9), 0, LIN], [f(u), 0, LEAVE], [f(u + 6), 92]]); animator(l, 'Màu chạy qua', [['ADBE Text Fill Color', LIME]], 'var k=(time+.0001-' + f(t) + ')*' + FPS + ';k<7?100:0;'); }
    K(T(n, 'Position'), [[0, [0, y0, 0], [.3, 0, .2, 1]], [f(36), [0, y1, 0], LIN], [f(60), [0, y1 - 24, 0]]]); return c;
}
var LINES = ['roll(c, str, size, {', '  from: 1, step: 2.5,', '  len: 13, curve: ENTER', '})', 'for (i = 0; i < L.length; i++) {', '  t = 12 + i * 4;', '  reveal(L[i], t);', '}', 'bz(p, .16, 1, .3, 1)', 'if (beat % 2) flip(dir);', 'camera.z = lerp(z0, z1, e);', 'shutter = 240;', 'textIndex / textTotal', 'glyph[067]  w 0.556', 'glyph[272]  w 0.722', 'kern  -10   lead 1.1'];
function codeTex() { var c = app.project.items.addComp('Nền mã', W, H, 1, f(66), FPS), i, k, s, l; c.parentFolder = ROOT; for (i = 0; i < 34; i++) { s = []; for (k = 0; k < 2 + Math.floor(rnd(0, 6)); k++) s.push(LINES[Math.floor(rnd(0, LINES.length - .01))]); l = text(c, s.join('\r'), 17, PAPER, CFG.mono, { align: 'left', track: 0, lead: 24 }); put(l, (i % 7) * 285 - 40 + rnd(-30, 30), Math.floor(i/7) * 230 + 40 + rnd(-40, 40)); T(l, 'Opacity').setValue(rnd(25, 90)); } return c; }
function sGiant() { // letters as large as the screen, three frames each, then the whole name
    var c = comp('05 Chữ khổng lồ', 64, INK), x = c.layers.add(codeTex()), g = CFG.giants, i, l, s, e = g.length*3, keys = [], n, r;
    for (i = 0; i < g.length; i++) { l = text(c, g[i][0], 900, PAPER, CFG.bold, { track: -30 }); s = fit(l, 1800, 900); if (g[i][1] < g[i][0].length) animator(l, 'Chỉ hiện phần đầu', [['ADBE Text Opacity', 0]], 'textIndex>' + g[i][1] + '?100:0;'); span(l, f(i*3), f(i*3 + 3)); punch(l, s, 1.16, i*3, 3); keys.push([f(i*3), 75, LIN]); keys.push([f(i*3 + 2), 22, LIN]); }
    keys.push([f(e), 80, ENTER]); keys.push([f(e + 10), 20]); K(T(x, 'Opacity'), keys); K(T(x, 'Scale'), [[0, [106, 106, 100], LIN], [f(64), [100, 100, 100]]]);
    n = pivot(c, W/2, H/2); l = text(c, CFG.title, 300, PAPER, CFG.bold, { track: -20 }); fit(l, 1560, 500); l.inPoint = f(e); animator(l, 'Giãn chữ', [['ADBE Text Tracking Amount', 120]], 'var e=bz((time-' + f(e) + ')/' + f(16) + ',.16,1,.3,1);100*(1-e);'); animator(l, 'Gõ phần cuối', [['ADBE Text Opacity', 0]], '(time+.0001-' + f(e) + ')*' + FPS + '>=textIndex-textTotal+3?0:100;');
    kid(l, n); K(T(n, 'Scale'), [[f(e), [118, 118, 100], ENTER], [f(e + 12), [100, 100, 100], LIN], [f(64), [105, 105, 100]]]); r = marker(c, W/2, H/2, 880, 292, LIME, 46, e + 5, 17); for (i = 0; i < 2; i++) { r[i].moveAfter(l); } return c;
}
function photo(name, k) { var q = null, e = ['.jpg', '.png'], i; for (i = 0; i < 2; i++) { q = new File(HERE + '/img/' + name + e[i]); if (q.exists) break; } if (q && q.exists) { q = app.project.importFile(new ImportOptions(q)); q.parentFolder = ROOT; return q; } q = app.project.items.addComp('Ảnh ' + (k + 1) + ' (thay ảnh vào đây)', W, H, 1, f(200), FPS); q.parentFolder = ROOT; i = solid(q, 'Màu', BLUE); fx(i, 'ADBE Ramp', { 'ADBE Ramp-0001': [0, 0], 'ADBE Ramp-0002': k ? LIME : BLUE, 'ADBE Ramp-0003': [W, H], 'ADBE Ramp-0004': k ? BLUE : DEEP }); return q; }
function sRoll() { // one line comes up, the other comes down; then digits filled with pictures
    var c = comp('05b Lăn lên lăn xuống', 119, PAPER), n = pivot(c, W/2, H/2), z, i, l, m, p, S = 820, cx = 640, y = H/2 + .357*S, L, q, s, e;
    l = roll(c, CFG.up, 250, INK, CFG.medium, W/2, 515, { from: 1, t: 5, step: 1.7, out: 50, stepOut: 1, lenOut: 7 }); kid(l, n); l = roll(c, CFG.down, 250, BLUE, CFG.medium, W/2, 795, { from: -1, t: 10, step: 1.7, out: 52, stepOut: .9, lenOut: 7 }); kid(l, n);
    K(T(n, 'Scale'), [[0, [110, 110, 100], ENTER], [f(20), [100, 100, 100], LIN], [f(60), [104, 104, 100]]]);
    L = split(c, CFG.digits, S, INK, CFG.bold, cx, y, -30); q = L[CFG.hole]; z = pivot(c, q.x, q.y);
    for (i = 0; i < L.length; i++) { m = L[i].l; s = (i % 2 ? -1 : 1) * S; mask(m, box(-60, -.8*S, .8*S, .08*S)); K(shift(m), [[f(63 + i*3), [0, s, 0], ENTER], [f(79 + i*3), [0, 0, 0]]]); kid(m, z); span(m, f(62), c.duration);
        p = c.layers.add(photo(CFG.photos[i % CFG.photos.length], i)); p.name = 'Ảnh ' + (i + 1); span(p, f(62), c.duration); s = Math.max(.62*S/p.width, 1.05*S/p.height) * 100; put(p, L[i].x, L[i].y); K(T(p, 'Scale'), [[f(62), [s*1.5, s*1.5, 100], ENTER], [f(92), [s*1.08, s*1.08, 100], LIN], [f(119), [s, s, 100]]]); kid(p, z); p.motionBlur = true;
        e = fx(p, 'ADBE Mosaic', { 'ADBE Mosaic-0003': 1 }); K(e.property('ADBE Mosaic-0001'), [[f(63 + i*3), 16, LIN], [f(74 + i*3), 44, LIN], [f(84 + i*3), 190, LIN], [f(88 + i*3), 800]]); e = p.property('ADBE Effect Parade').property(1); K(e.property('ADBE Mosaic-0002'), [[f(63 + i*3), 9, LIN], [f(74 + i*3), 25, LIN], [f(84 + i*3), 107, LIN], [f(88 + i*3), 450]]); p.setTrackMatte(m, TrackMatteType.ALPHA); } snake(c, BLUE, 3, 46);
    l = roll(c, CFG.units[0], 128, INK, CFG.medium, 1140, 560, { from: 1, t: 68, step: .9, out: 99, align: 'left', stepOut: .8, lenOut: 7 }); kid(l, n); l = roll(c, CFG.units[1], 128, INK, CFG.medium, 1140, 710, { from: -1, t: 71, step: .9, out: 100, align: 'left', stepOut: .8, lenOut: 7 }); kid(l, n);
    l = vec(c, 'Lỗ nhìn xuyên'); part(grp(l), 'dot', [.215*S, .46*S], { fill: DEEP }); put(l, q.x, q.y); kid(l, z); l.inPoint = f(93); K(T(l, 'Scale'), [[f(93), [0, 0, 100], POP], [f(102), [100, 100, 100]]]);
    K(T(z, 'Scale'), [[f(63), [92, 92, 100], ENTER], [f(85), [100, 100, 100], LIN], [f(101), [102, 102, 100], LEAVE], [f(117), [2600, 2600, 100]]]); K(T(z, 'Position'), [[f(101), [q.x, q.y], MOVE], [f(115), [W/2, H/2]]]); return c;
}
function shift(l) { var all = l.property('ADBE Text Properties').property('ADBE Text Animators'), a = all.addProperty('ADBE Text Animator'); a.name = 'Lăn'; a.property('ADBE Text Animator Properties').addProperty('ADBE Text Position 3D'); all.property(1).property('ADBE Text Selectors').addProperty('ADBE Text Selector'); return all.property(1).property('ADBE Text Animator Properties').property('ADBE Text Position 3D'); }   // moves a letter inside its own mask
function sWall(no, word, bg, col, hot, rot, frames, fonts, size, gap) { // rows of one word running against each other
    var c = comp('07' + no + ' Tường chữ', frames + 8, bg), n = pivot(c, W/2, H/2), rows = Math.ceil(1500/gap), i, k, l, s, r, d, x, y, keys; if (rows % 2 === 0) rows++;
    for (i = 0; i < rows; i++) { s = []; for (k = 0; k < 40; k++) s.push(word); l = text(c, word, size, i === (rows-1)/2 ? hot : col, fonts[i % fonts.length], { align: 'left', track: 0 }); r = l.sourceRectAtTime(0, false).width; k = Math.ceil(5200/(r + size*.3)); d = l.property('ADBE Text Properties').property('ADBE Text Document'); x = d.value; x.text = s.slice(0, k).join(' '); d.setValue(x); l.name = word + ' ' + (i + 1); r = l.sourceRectAtTime(0, false).width; d = i % 2 ? 1 : -1; x = W/2 - r/2; y = H/2 + (i - (rows-1)/2) * gap + .357*size;
        keys = [[0, [x - d*900, y], ENTER], [f(12), [x, y], LIN]]; if (frames > 20) { keys.push([f(15), [x + d*20, y], WHIP]); keys.push([f(24), [x - d*640, y], LIN]); } keys.push([f(frames + 8), [x + d*(frames > 20 ? -720 : 130), y]]); K(T(l, 'Position'), keys); kid(l, n); }
    T(n, 'Rotate Z').setValue(rot); keys = [[0, [134, 134, 100], ENTER], [f(10), [108, 108, 100], LIN]]; if (frames > 20) { keys.push([f(15), [110, 110, 100], WHIP]); keys.push([f(24), [134, 134, 100], LIN]); } keys.push([f(frames + 8), [frames > 20 ? 140 : 114, frames > 20 ? 140 : 114, 100]]); K(T(n, 'Scale'), keys); if (frames > 20) K(T(n, 'Rotate Z'), [[0, rot*1.8, ENTER], [f(12), rot, LIN], [f(15), rot, WHIP], [f(24), -rot, LIN], [f(frames), -rot*1.15]]); return c;
}
function camera(c, zoom, aperture) { var l = c.layers.addCamera('Máy quay', [W/2, H/2]), o = l.property('ADBE Camera Options Group'); l.autoOrient = AutoOrientType.NO_AUTO_ORIENT; o.property('ADBE Camera Zoom').setValue(zoom); T(l, 'Position').setValue([W/2, H/2, -zoom]); if (aperture) { o.property('ADBE Camera Depth of Field').setValue(1); o.property('ADBE Camera Focus Distance').setValue(zoom); o.property('ADBE Camera Aperture').setValue(aperture); } return l; }
function sDepth() { // the camera whips from word to word through a cloud of letters
    var c = comp('08 Lao vào chiều sâu', 66, INK), Z = 1500, P = [[960, 540, 0, 0], [2900, -700, 3200, 24], [700, 1500, 6600, -17]], i, l, r, k = camera(c, Z, 55), all = (CFG.depth.join('') + CFG.sign).replace(/ /g, ''), x, y, z, j, ok, d;
    for (i = 0; i < 122; i++) { z = i < 90 ? -900 + i * 105 : P[1 + i % 2][2] + rnd(-700, 1500); d = Math.min(1, Math.max(0, z/6600)); j = z < 3200 ? 0 : 1; d = z < 3200 ? Math.max(0, z)/3200 : Math.min(1, (z - 3200)/3400); x = P[j][0] + (P[j+1][0] - P[j][0])*d; y = P[j][1] + (P[j+1][1] - P[j][1])*d; do { ok = [rnd(-2300, 2300), rnd(-1500, 1500)]; } while (Math.abs(ok[0]) < (i < 90 ? 620 : 1000) && Math.abs(ok[1]) < (i < 90 ? 380 : 560));
        l = text(c, all.charAt(Math.floor(rnd(0, all.length - .01))), rnd(150, 420), i % 4 === 0 ? PAPER : BLUE, i % 3 ? CFG.bold : CFG.mix[0], { track: 0 }); l.threeDLayer = true; put(l, x + ok[0], y + ok[1], z); T(l, 'Rotate Z').setValue(rnd(-40, 40)); T(l, 'Opacity').setValue(i % 4 === 0 ? 55 : 85); }
    for (i = 0; i < 3; i++) { l = text(c, CFG.depth[i], 640, PAPER, CFG.bold, { track: -25 }); l.threeDLayer = true; r = l.sourceRectAtTime(0, false); T(l, 'Anchor Point').setValue([r.left + r.width/2, r.top + r.height/2, 0]); put(l, P[i][0], P[i][1], P[i][2]); T(l, 'Rotate Z').setValue(P[i][3]); if (i) K(T(l, 'Opacity'), [[f(15*i + 1), 0, LIN], [f(15*i + 5), 100]]); }
    function at(i, dz) { return [P[i][0], P[i][1], P[i][2] - Z + (dz || 0)]; }
    K(T(k, 'Position'), [[0, at(0, -2600), ENTER], [f(12), at(0), LIN], [f(15), at(0, 30), WHIP], [f(27), at(1), LIN], [f(30), at(1, 30), WHIP], [f(42), at(2), LIN], [f(46), at(2, 40), LEAVE], [f(63), at(2, 5200)]]); K(T(k, 'Rotate Z'), [[0, -35, ENTER], [f(12), 0, LIN], [f(15), 0, WHIP], [f(27), P[1][3], LIN], [f(30), P[1][3], WHIP], [f(42), P[2][3], LIN], [f(46), P[2][3], LEAVE], [f(63), 30]]); return c;
}
function sBurst() { // five words; each one swells into the colour the next word stands on
    var B = CFG.burst, n = B.length, D = 12, C = [INK, PAPER, BLUE, LIME, INK, PAPER], c = comp('09 Viền nở', n*D, C[0]), i, l, s, e, z, t, q;
    for (i = 0; i < n; i++) { t = i*D - (i ? 2 : 0); e = f(t + 6); z = f((i + 1)*D + 1); if (i) { q = solid(c, 'Nền ' + (i + 1), C[i]); span(q, f(i*D), c.duration); }
        l = text(c, B[i], 300, C[i+1], i % 2 ? CFG.black : CFG.bold, { track: -25 }); s = fit(l, 1500, 640);
        if (i % 5 === 0) K(T(l, 'Scale'), [[f(t), [s*1.9, s*1.9, 100], ENTER], [e, [s, s, 100], LIN], [z, [s*.97, s*.97, 100]]]);
        else if (i % 5 === 1) { K(T(l, 'Position'), [[f(t), [W/2 - 520, H/2], ENTER], [e, [W/2, H/2], LIN], [z, [W/2 + 16, H/2]]]); K(T(l, 'Scale'), [[f(t), [s*1.4, s*.8, 100], ENTER], [e, [s, s, 100]]]); }
        else if (i % 5 === 2) { K(T(l, 'Position'), [[f(t), [W/2, H/2 - 340], ENTER], [e, [W/2, H/2], LIN], [z, [W/2, H/2 + 12]]]); K(T(l, 'Scale'), [[f(t), [s*.8, s*1.5, 100], ENTER], [e, [s, s, 100]]]); }
        else if (i % 5 === 3) { K(T(l, 'Rotate Z'), [[f(t), -42, ENTER], [e, 0, LIN], [z, 1]]); K(T(l, 'Scale'), [[f(t), [s*.45, s*.45, 100], ENTER], [e, [s, s, 100], LIN], [z, [s*1.03, s*1.03, 100]]]); }
        else K(T(l, 'Scale'), [[f(t), [s, s*.42, 100], POP], [e, [s, s, 100], LIN], [z, [s, s*1.02, 100]]]);
        swell(l, C[i+1], (i + 1)*D - 8, 8.5, Math.min(1000, 125000/s)); span(l, f(Math.max(0, t)), i < n - 1 ? f((i + 1)*D + 1) : c.duration); }
    return c;
}
function sSign() { // the last word stands still, bursts, block letters gather out of it and a flat pen writes the second name through them
    var c = comp('10 Ký tên', 116, PAPER), L, i, q, l, a, S = 312, t, k, y, r, cam = camera(c, 1900), J = [14, -44, 26, -58, 30, -30, 40], A = [-5, 4, -3, 6, -4, 4, 7];
    L = split(c, CFG.still, 640, INK, CFG.bold, W/2, H/2 + 250, -25); for (i = 0; i < L.length; i++) { q = L[i]; q.l.threeDLayer = true; a = T(q.l, 'Anchor Point').value; T(q.l, 'Anchor Point').setValue([a[0], a[1], 0]); K(T(q.l, 'Position'), [[f(9), [q.x, q.y, 0], [.5, 0, .9, .6]], [f(19), [W/2 + (q.x - W/2)*2.6, q.y + (i % 2 ? 500 : -420), -1750]]]); K(T(q.l, 'Rotate Z'), [[f(9), 0, LEAVE], [f(19), i % 2 ? 70 : -60]]); q.l.outPoint = f(19); }
    l = text(c, CFG.sign, S, BLUE, CFG.bold, { track: 0 }); S = Math.min(400, S*1640/l.sourceRectAtTime(0, false).width); l.remove();   // as wide as the ribbon
    L = split(c, CFG.sign, S, BLUE, CFG.bold, W/2, H/2 - 20 + .357*S, 0);
    for (i = 0; i < L.length; i++) { q = L[i]; l = q.l; l.threeDLayer = true; a = T(l, 'Anchor Point').value; T(l, 'Anchor Point').setValue([a[0], a[1], 0]); t = 10 + (i*5) % L.length; k = 36 + i*3; y = q.y + J[i % 7]; r = A[i % 7];
        K(T(l, 'Position'), [[f(t), [W/2 + rnd(-1500, 1500), H/2 + rnd(-900, 900), rnd(-1500, 2400)], [.2, .9, .25, 1]], [f(t + 17), [q.x, y, 0], LIN], [f(k), [q.x, y, 0], [.2, .6, .3, 1]], [f(k + 3), [q.x + 10, y - 52, 0], POP], [f(k + 13), [q.x, y, 0]]]); K(T(l, 'Rotate Z'), [[f(t), rnd(-200, 200), POP], [f(t + 18), r, LIN], [f(k), r, [.2, .6, .3, 1]], [f(k + 3), r + (i % 2 ? 11 : -11), POP], [f(k + 14), r]]); K(T(l, 'Rotate Y'), [[f(t), rnd(-160, 160), ENTER], [f(t + 17), 0]]); l.inPoint = f(t); }
    ink(c, 'Ruy băng viết tay', RIBBON, { col: INK, band: DEEP, edge: LIME, width: 15, nib: [68, -46], copies: 17, join: 2, x: 338, y: 850, scale: 1.12, draw: [22, 48] }); for (i = 0; i < CFG.signFront.length; i++) if (L[CFG.signFront[i]]) L[CFG.signFront[i]].l.moveToBeginning();
    K(T(cam, 'Position'), [[f(40), [W/2, H/2, -1900], LIN], [f(116), [W/2, H/2, -1815]]]); roll(c, CFG.signSmall, 54, INK, CFG.medium, W/2, 1010, { from: -1, t: 50, step: .7, len: 14, track: -10 }); return c;
}
function build() {
    var i, k, it, l, s, M, name = CFG.name; for (i = app.project.numItems; i > 0; i--) { it = app.project.item(i); if (it instanceof FolderItem && it.name === name && it.comment === TAG) it.remove(); }   // only what an earlier run of this script made
    ROOT = app.project.items.addFolder(name); ROOT.comment = TAG;
    var O = sOpen(), E = sWords(), BL = sBall(), SL = sSlide(), LI = sList(), ZZ = sZigzag(), G = sGiant(), R = sRoll(), w1 = sWall('a', CFG.walls[0], DEEP, BLUE, PAPER, -7, 30, CFG.mix, 200, 178), w2 = sWall('b', CFG.walls[1], BLUE, PAPER, LIME, 9, 15, [CFG.black], 330, 262), w3 = sWall('c', CFG.walls[2], LIME, INK, INK, 0, 15, CFG.mix, 210, 190), Q = sDepth(), B = sBurst(), N = sSign();
    M = comp('PHIM CHỮ', 730, INK); function lay(c, a, b) { var l = M.layers.add(c); l.startTime = f(a); l.inPoint = f(a); l.outPoint = f(b); l.motionBlur = true; M.markerProperty.setValueAtTime(f(a), new MarkerValue(c.name)); return l; }
    lay(O, 0, 80); lay(E, 71, 120); lay(BL, 120, 165); lay(SL, 165, 210); lay(G, 210, 258); lay(R, 258, 375); lay(LI, 375, 435); for (i = 0; i < 6; i++) { l = lay(G, 210, 274); l.inPoint = f(258); l.name = 'Dải cắt ' + (i + 1); mask(l, box(0, i*H/6, W, (i + 1)*H/6)); k = 258 + [0, 2, 1, 3, 1, 2][i]; K(T(l, 'Position'), [[f(k), [W/2, H/2], LEAVE], [f(k + 11), [W/2 + (i % 2 ? 1 : -1) * 2050, H/2]]]); l.outPoint = f(k + 11); }
    lay(Q, 492, 555); lay(w1, 435, 465); lay(w2, 465, 480); l = lay(w3, 480, 497); K(T(l, 'Scale'), [[f(488), [100, 100, 100], [.7, 0, .2, 1]], [f(496), [100, .5, 100]]]); lay(B, 555, 615); lay(N, 615, 730); lay(ZZ, 420, 453);
    for (i = 1; i <= app.project.numItems; i++) { it = app.project.item(i); if (it instanceof CompItem && it.parentFolder === ROOT) for (k = 1; k <= it.numLayers; k++) { try { it.layer(k).motionBlur = true; } catch (e2) {} } } return M;
}
build().openInViewer();
})();
