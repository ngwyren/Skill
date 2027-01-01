// Lays the network out as the page is built, so a first visit doesn't have to: the page's own layout (js/04-force.js),
// run in Node. build_obsidian_notes.py calls it; without Node the page lays itself out on the first visit, as before.
//   stdin: {"gi": [each skill's group], "links": [[skill, skill, how alike], …], "groups": how many}
//   stdout: [x, y, z, x, y, z, …], one decimal, in the skills' order
import { readFileSync } from 'node:fs';

const forceLayout = new Function(readFileSync(new URL('./js/04-force.js', import.meta.url), 'utf8') + '\nreturn forceLayout;')();
const { gi, links, groups } = JSON.parse(readFileSync(0, 'utf8'));
const [X, Y, Z] = forceLayout(Int32Array.from(gi), links, groups);
process.stdout.write(JSON.stringify(Array.from(X, (x, i) => [x, Y[i], Z[i]]).flat().map(v => +v.toFixed(1))));
