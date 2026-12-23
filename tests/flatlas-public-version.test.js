const assert = require('node:assert/strict');
const fs = require('node:fs');

const home = fs.readFileSync('index.html', 'utf8');
const devStatus = JSON.parse(fs.readFileSync('flatlas/devstatus.json', 'utf8'));
const atlasCardMatch = home.match(/<!-- FL Atlas V2 -->([\s\S]*?)<!-- FL Atlas Savegame Editor -->/);
assert.ok(atlasCardMatch, 'FLAtlas V2 project card must exist');
const atlasCard = atlasCardMatch[1];

const currentSection = devStatus.sections.find(section => section.title === 'Aktuell');
assert.ok(currentSection, 'current development-status section must exist');
const releaseItem = currentSection.items.find(item =>
  item.status === 'done' && item.label.startsWith('FLAtlas v')
);

assert.match(atlasCard, /<span class="hp-version">v0\.11\.0<\/span>/);
assert.match(home, /v0\.11\.0 Beta veröffentlicht/);
assert.match(home, /v0\.11\.0 Beta released/);
assert.equal(releaseItem.label, 'FLAtlas v0.11.0 Beta');
assert.doesNotMatch(atlasCard, /v?0\.10\.0/);
assert.doesNotMatch(releaseItem.text, /v?0\.10\.0/);

console.log('FLAtlas public version test passed');
