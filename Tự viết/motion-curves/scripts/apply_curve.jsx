// Puts one easing curve between the selected keyframes in After Effects.
// Select two or more keyframes, set CURVE, then File > Scripts > Run Script File.
var CURVE = [0.8, 0, 0.2, 1]; // x1, y1, x2, y2

function curveEases(curve, dv, dt) { // influence and speed on the two sides of one gap
    var o = Math.max(curve[0], 0.001), i = Math.max(1 - curve[2], 0.001);
    return {
        out: { speed: curve[1] / o * dv / dt, influence: o * 100 },
        into: { speed: (1 - curve[3]) / i * dv / dt, influence: i * 100 }
    };
}

function changes(prop, a, b) { // the change in value for each ease this property takes
    var T = PropertyValueType, t = prop.propertyValueType, v = prop.keyValue(a), w = prop.keyValue(b), d = [], sum = 0, n;
    if (!(v instanceof Array)) return [typeof v === 'number' ? w - v : 0]; // shapes and text: influence only
    for (n = 0; n < v.length; n++) { d.push(w[n] - v[n]); sum += d[n] * d[n]; }
    if (t === T.TwoD || t === T.ThreeD) return d;
    return [Math.sqrt(sum)]; // spatial and colour: one speed, along a straight line
}

function easeGap(prop, a, b, curve) {
    var T = PropertyValueType, K = KeyframeInterpolationType, t = prop.propertyValueType;
    var spatial = t === T.TwoD_SPATIAL || t === T.ThreeD_SPATIAL;
    if (spatial && (Math.min(curve[1], curve[3]) < 0 || Math.max(curve[1], curve[3]) > 1)) return false; // cannot leave its path: separate the dimensions
    var dv = changes(prop, a, b), dt = prop.keyTime(b) - prop.keyTime(a), out = [], into = [], n, e;
    for (n = 0; n < dv.length; n++) {
        e = curveEases(curve, dv[n], dt);
        out.push(new KeyframeEase(e.out.speed, e.out.influence));
        into.push(new KeyframeEase(e.into.speed, e.into.influence));
    }
    var inA = prop.keyInTemporalEase(a), outB = prop.keyOutTemporalEase(b); // the outer sides, to give back unchanged
    var typeA = prop.keyInInterpolationType(a), typeB = prop.keyOutInterpolationType(b);
    var keys = [a, b];
    for (n = 0; n < 2; n++) {
        prop.setTemporalAutoBezierAtKey(keys[n], false);
        prop.setTemporalContinuousAtKey(keys[n], false);
    }
    prop.setTemporalEaseAtKey(a, inA, out);
    prop.setTemporalEaseAtKey(b, into, outB);
    prop.setInterpolationTypeAtKey(a, typeA, K.BEZIER);
    prop.setInterpolationTypeAtKey(b, K.BEZIER, typeB);
    return true;
}

function applyCurve(comp, curve) {
    var props = comp.selectedProperties, done = 0, skipped = [], p, k, keys;
    for (p = 0; p < props.length; p++) {
        if (props[p].propertyType !== PropertyType.PROPERTY) continue; // a group
        keys = props[p].selectedKeys;
        for (k = 0; k + 1 < keys.length; k++) {
            if (easeGap(props[p], keys[k], keys[k + 1], curve)) done++;
            else { skipped.push(props[p].name); break; }
        }
    }
    return { done: done, skipped: skipped };
}

(function () {
    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) { alert('Open a composition and select some keyframes first.'); return; }
    app.beginUndoGroup('Apply curve');
    var r;
    try { r = applyCurve(comp, CURVE); } finally { app.endUndoGroup(); }
    if (r.skipped.length) alert('Skipped ' + r.skipped.join(', ') + ': this curve goes past its ends. Separate the dimensions first.');
    else if (!r.done) alert('Select at least two keyframes on the same property.');
})();
