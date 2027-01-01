// Puts a marker on every beat of the open After Effects composition.
// Set BPM and FIRST_BEAT, then File > Scripts > Run Script File. One undo step.
// Markers that are already there stay, and a beat that has one is left alone.
var BPM = 120;          // tempo of the music
var FIRST_BEAT = 0;     // seconds: where the first beat of a bar is heard
var BEATS_PER_BAR = 4;
var EVERY = 1;          // 1 = every beat, 0.5 = half beats too, 4 = bars only

function beatTimes(bpm, first, every, length, frame) { // the frame that carries each beat, never after it
    var out = [], n, t;
    for (n = 0; (t = first + n * every * 60 / bpm) < length - frame / 2; n++) {
        out.push({ beat: n * every, time: Math.floor(t / frame + 0.000001) * frame });
    }
    return out;
}

function addBeatMarkers(comp) {
    var list = beatTimes(BPM, FIRST_BEAT, EVERY, comp.duration, comp.frameDuration), marks = comp.markerProperty, n, b, m, near, added = 0;
    for (n = 0; n < list.length; n++) {
        b = list[n];
        near = marks.numKeys ? marks.keyTime(marks.nearestKeyIndex(b.time)) : -1;
        if (Math.abs(near - b.time) < comp.frameDuration / 2) continue;
        m = new MarkerValue(b.beat % BEATS_PER_BAR === 0 ? 'Bar ' + (b.beat / BEATS_PER_BAR + 1) : '');
        m.label = b.beat % BEATS_PER_BAR === 0 ? 1 : 0;
        marks.setValueAtTime(b.time, m);
        added++;
    }
    return added;
}

(function () {
    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) { alert('Open a composition first.'); return; }
    app.beginUndoGroup('Beat markers');
    try { addBeatMarkers(comp); } finally { app.endUndoGroup(); }
})();
