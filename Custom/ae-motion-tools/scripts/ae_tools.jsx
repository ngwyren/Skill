// Everyday After Effects jobs on the current selection, one undo step each.
// By hand: set RUN, then File > Scripts > Run Script File.
// From another script: var AE_RUN = ['loop', 'pingpong']; $.evalFile('/path/to/ae_tools.jsx');
//
//   ['loop', 'cycle']       selected properties; or 'pingpong', 'offset', 'continue'
//   ['spring', 3, 5]        selected properties; swings per second, how fast it dies
//   ['bounce', 0.5, 0.35]   selected properties; speed kept per hop, seconds of the first hop
//   ['clone']               selected keys, copied to the playhead; ['clone', 'reverse'] mirrors them in time
//   ['snap']                all keys of the selected properties, moved to whole frames
//   ['sequence', 3]         selected layers, 3 frames apart in the order they were selected; or 'up', 'down', 'random' after the 3
//   ['null']                one null over the selected layers; ['null', 'each'] for one each
//   ['anchor', 0.5, 1]      anchor point of the selected layers; 0 to 1 across and down; the layers stay where they are
var RUN = ['loop', 'cycle'];

(function (run) {
    var comp = app.project.activeItem, notes = [];

    function selectedProps() {
        var all = comp.selectedProperties, out = [], n;
        for (n = 0; n < all.length; n++) if (all[n].propertyType === PropertyType.PROPERTY) out.push(all[n]);
        if (!out.length) throw new Error('Select a property first.');
        return out;
    }

    function selectedLayers() {
        if (!comp.selectedLayers.length) throw new Error('Select a layer first.');
        return comp.selectedLayers;
    }

    // ---- expressions

    function setExpression(text) {
        var props = selectedProps(), n;
        for (n = 0; n < props.length; n++) {
            if (!props[n].canSetExpression) { notes.push(props[n].name + ' takes no expression'); continue; }
            if (props[n].expression && props[n].expressionEnabled) { notes.push(props[n].name + ' already has an expression, left alone'); continue; }
            if (props[n].numKeys < 2) { notes.push(props[n].name + ' needs two keyframes'); continue; }
            props[n].expression = text;
        }
    }

    var LAST_KEY = [
        'var n = nearestKey(time).index;',
        'if (key(n).time > time) n--;',
        'var t = n > 1 ? time - key(n).time : 0;',
        'var v = n > 1 ? velocityAtTime(key(n).time - thisComp.frameDuration / 10) : value * 0;'
    ];

    function spring(swings, fade) { // leaves the key at the speed it arrived with, so there is no kick
        return ['var swings = ' + swings + ', fade = ' + fade + ';'].concat(LAST_KEY, [
            'var w = swings * 2 * Math.PI;',
            'value + v * (Math.sin(w * t) / w / Math.exp(fade * t));'
        ]).join('\n');
    }

    function bounce(keep, hop) { // each hop is a parabola under the same gravity
        return ['var keep = ' + keep + ', hop = ' + hop + ', hops = 5;'].concat(LAST_KEY, [
            'var k = keep, d = hop, i = 0;',
            'while (i < hops && t > d) { t -= d; d *= keep; k *= keep; i++; }',
            'value - v * (i < hops ? k * t * (1 - t / d) : 0);'
        ]).join('\n');
    }

    // ---- keyframes

    function readKey(p, k) {
        var t = p.propertyValueType, T = PropertyValueType, o = {
            time: p.keyTime(k), value: p.keyValue(k),
            inType: p.keyInInterpolationType(k), outType: p.keyOutInterpolationType(k)
        };
        if (p.isInterpolationTypeValid(KeyframeInterpolationType.BEZIER)) {
            o.inEase = p.keyInTemporalEase(k); o.outEase = p.keyOutTemporalEase(k);
            o.auto = p.keyTemporalAutoBezier(k); o.cont = p.keyTemporalContinuous(k);
        }
        if (t === T.TwoD_SPATIAL || t === T.ThreeD_SPATIAL) {
            o.inTan = p.keyInSpatialTangent(k); o.outTan = p.keyOutSpatialTangent(k);
            o.sAuto = p.keySpatialAutoBezier(k); o.sCont = p.keySpatialContinuous(k); o.roving = p.keyRoving(k);
        }
        return o;
    }

    function writeKeys(p, list) { // all the keys first: adding one bends the ease of the keys beside it
        var n;
        for (n = 0; n < list.length; n++) p.addKey(list[n].time);
        for (n = 0; n < list.length; n++) writeKey(p, list[n]);
    }

    function writeKey(p, o) {
        var k = p.nearestKeyIndex(o.time);
        p.setValueAtKey(k, o.value);
        if (o.inTan) {
            p.setSpatialAutoBezierAtKey(k, false); p.setSpatialContinuousAtKey(k, false);
            p.setSpatialTangentsAtKey(k, o.inTan, o.outTan);
            if (o.sCont) p.setSpatialContinuousAtKey(k, true);
            if (o.sAuto) p.setSpatialAutoBezierAtKey(k, true);
        }
        if (o.inEase) {
            p.setTemporalAutoBezierAtKey(k, false); p.setTemporalContinuousAtKey(k, false);
            p.setTemporalEaseAtKey(k, o.inEase, o.outEase);
        }
        p.setInterpolationTypeAtKey(k, o.inType, o.outType); // after the ease, which turns the key to Bezier
        if (o.cont) p.setTemporalContinuousAtKey(k, true);
        if (o.auto) p.setTemporalAutoBezierAtKey(k, true);
    }

    function flipEase(eases, along) { // the same move run backwards: the speed changes sign, except along a path
        var out = [], n;
        for (n = 0; n < eases.length; n++) out.push(new KeyframeEase(along ? eases[n].speed : -eases[n].speed, eases[n].influence));
        return out;
    }

    function cloneKeys(reverse) {
        var props = selectedProps(), jobs = [], first = Infinity, last = -Infinity, n, k, keys, list, o, t, a;
        for (n = 0; n < props.length; n++) {
            keys = props[n].selectedKeys; list = [];
            for (k = 0; k < keys.length; k++) {
                o = readKey(props[n], keys[k]); list.push(o);
                first = Math.min(first, o.time); last = Math.max(last, o.time);
            }
            jobs.push(list);
        }
        if (last < first) throw new Error('Select some keyframes first.');
        for (n = 0; n < props.length; n++) {
            for (k = 0; k < jobs[n].length; k++) {
                o = jobs[n][k]; t = o.time;
                o.time = comp.time + (reverse ? last - t : t - first);
                if (reverse) {
                    a = o.inType; o.inType = o.outType; o.outType = a;
                    if (o.inEase) { a = flipEase(o.inEase, o.inTan); o.inEase = flipEase(o.outEase, o.inTan); o.outEase = a; }
                    if (o.inTan) { a = o.inTan; o.inTan = o.outTan; o.outTan = a; }
                }
            }
            writeKeys(props[n], jobs[n]);
        }
    }

    function snapKeys() {
        var props = selectedProps(), fps = comp.frameRate, n, k, list, o, used, f, clash;
        for (n = 0; n < props.length; n++) {
            list = []; used = {}; clash = false;
            for (k = 1; k <= props[n].numKeys; k++) {
                o = readKey(props[n], k);
                f = Math.round((o.time + comp.displayStartTime) * fps);
                if (used['f' + f]) clash = true;
                used['f' + f] = true;
                o.time = f / fps - comp.displayStartTime;
                list.push(o);
            }
            if (clash) { notes.push(props[n].name + ' has two keys in one frame, left alone'); continue; }
            while (props[n].numKeys) props[n].removeKey(props[n].numKeys);
            writeKeys(props[n], list);
            for (k = 0; k < list.length; k++) if (list[k].roving && k && k < list.length - 1) props[n].setRovingAtKey(k + 1, true);
        }
    }

    // ---- layers

    function sequence(step, order) {
        var layers = [], chosen = selectedLayers(), n, r, swap, start = Infinity;
        for (n = 0; n < chosen.length; n++) { layers.push(chosen[n]); start = Math.min(start, chosen[n].inPoint); }
        if (order === 'down') layers.sort(function (a, b) { return a.index - b.index; });
        if (order === 'up') layers.sort(function (a, b) { return b.index - a.index; });
        if (order === 'random') for (n = layers.length - 1; n > 0; n--) {
            r = Math.floor(Math.random() * (n + 1)); swap = layers[n]; layers[n] = layers[r]; layers[r] = swap;
        }
        for (n = 0; n < layers.length; n++) layers[n].startTime += start + n * step * comp.frameDuration - layers[n].inPoint;
    }

    function addNull(layers, name) {
        var sum = [0, 0], parent = layers[0].parent, n, p, top = layers[0], one;
        for (n = 0; n < layers.length; n++) {
            p = layers[n].sourcePointToComp(layers[n].anchorPoint.value.slice(0, 2));
            sum[0] += p[0]; sum[1] += p[1];
            if (layers[n].parent !== parent) parent = null;
            if (layers[n].index < top.index) top = layers[n];
        }
        one = comp.layers.addNull(comp.duration);
        one.name = name; one.startTime = 0;
        one.anchorPoint.setValue([one.width / 2, one.height / 2]);
        one.position.setValue([sum[0] / layers.length, sum[1] / layers.length]);
        one.moveBefore(top);
        if (parent) one.parent = parent; // keeps the chain the layers already had
        for (n = 0; n < layers.length; n++) layers[n].parent = one;
    }

    function addNulls(each) {
        var chosen = selectedLayers(), layers = [], n;
        for (n = 0; n < chosen.length; n++) {
            if (chosen[n].threeDLayer || !(chosen[n] instanceof AVLayer || chosen[n] instanceof ShapeLayer || chosen[n] instanceof TextLayer)) notes.push(chosen[n].name + ' is 3D, a camera or a light, left alone');
            else layers.push(chosen[n]);
        }
        if (!layers.length) return;
        if (!each) addNull(layers, 'Control');
        else for (n = 0; n < layers.length; n++) addNull([layers[n]], layers[n].name + ' control');
    }

    function shift(p, d) {
        var k, v;
        function moved(v) { var out = v.slice(0), n; for (n = 0; n < d.length; n++) out[n] += d[n]; return out; }
        if (!p.numKeys) { p.setValue(moved(p.value)); return; }
        for (k = 1; k <= p.numKeys; k++) { v = p.keyValue(k); p.setValueAtKey(k, moved(v)); }
    }

    function anchor(x, y) {
        var layers = selectedLayers(), n, l, box, a, d, s, r, dx, dy, move;
        for (n = 0; n < layers.length; n++) {
            l = layers[n];
            if (l.threeDLayer || !l.sourceRectAtTime) { notes.push(l.name + ' is 3D, a camera or a light, left alone'); continue; }
            if (l.position.dimensionsSeparated || l.anchorPoint.numKeys || l.scale.numKeys || l.rotation.numKeys) {
                notes.push(l.name + ' has separated position or animated anchor, scale or rotation, left alone'); continue;
            }
            box = l.sourceRectAtTime(comp.time, false); a = l.anchorPoint.value; s = l.scale.value; r = l.rotation.value * Math.PI / 180;
            d = [box.left + box.width * x - a[0], box.top + box.height * y - a[1]];
            dx = d[0] * s[0] / 100; dy = d[1] * s[1] / 100;
            move = [dx * Math.cos(r) - dy * Math.sin(r), dx * Math.sin(r) + dy * Math.cos(r)];
            shift(l.anchorPoint, d); shift(l.position, move);
        }
    }

    var jobs = {
        loop: function () { setExpression('loopOut("' + (run[1] || 'cycle') + '")'); },
        spring: function () { setExpression(spring(run[1] || 3, run[2] || 5)); },
        bounce: function () { setExpression(bounce(run[1] || 0.5, run[2] || 0.35)); },
        clone: function () { cloneKeys(run[1] === 'reverse'); },
        snap: snapKeys,
        sequence: function () { sequence(run[1] === undefined ? 3 : run[1], run[2]); },
        'null': function () { addNulls(run[1] === 'each'); },
        anchor: function () { anchor(run[1] === undefined ? 0.5 : run[1], run[2] === undefined ? 0.5 : run[2]); }
    };

    if (!(comp instanceof CompItem)) { alert('Open a composition first.'); return; }
    if (!jobs[run[0]]) { alert('No such job: ' + run[0]); return; }
    app.beginUndoGroup('Tools: ' + run[0]);
    try { jobs[run[0]](); } catch (e) { notes.push(e.message); } finally { app.endUndoGroup(); }
    $.global.AE_NOTES = notes.join('\n');
    if (notes.length && typeof AE_RUN === 'undefined') alert(notes.join('\n'));
})(typeof AE_RUN === 'undefined' ? RUN : AE_RUN);
