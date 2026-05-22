// ==================== 天赋探索测评 — Access Code Generator ====================
// Usage: node generate-codes.js [count] [--csv codes.csv] [--js hashes.js]
// Default: 100 codes, outputs to codes.csv and hashes.js

const crypto = require('crypto');
const fs = require('fs');

// Config
const COUNT = parseInt(process.argv[2]) || 100;
const PREFIX = 'stt-';
const RANDOM_LEN = 12; // lowercase alphanumeric chars

// Parse optional output paths
const args = process.argv.slice(2);
let csvPath = 'codes.csv';
let jsPath = 'hashes.js';
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--csv' && args[i + 1]) csvPath = args[++i];
  if (args[i] === '--js' && args[i + 1]) jsPath = args[++i];
}

function randomCode() {
  const chars = '0123456789abcdefghijklmnopqrstuvwxyz';
  let s = '';
  for (let i = 0; i < RANDOM_LEN; i++) {
    s += chars[Math.floor(Math.random() * chars.length)];
  }
  return PREFIX + s;
}

function sha256(str) {
  return crypto.createHash('sha256').update(str).digest('hex');
}

console.log('Generating ' + COUNT + ' access codes...\n');

const codes = [];
const hashes = [];

for (let i = 0; i < COUNT; i++) {
  const code = randomCode();
  const hash = sha256(code);
  codes.push(code);
  hashes.push(hash);
  if ((i + 1) % 100 === 0) {
    process.stdout.write('\r  ' + (i + 1) + ' / ' + COUNT + ' codes generated');
  }
}
console.log('\r  ' + COUNT + ' / ' + COUNT + ' codes generated — done.\n');

// Write CSV
let csv = 'code\n';
codes.forEach(c => { csv += c + '\n'; });
fs.writeFileSync(csvPath, csv, 'utf-8');
console.log('[csv] ' + csvPath + '  (' + COUNT + ' codes)');

// Write JS hash snippet
let js = '// Copy this block and replace {{HASHES_PLACEHOLDER}} in index.html\n';
js += '// Generated ' + new Date().toISOString() + ' — ' + COUNT + ' codes\n';
js += 'const VALID_HASHES = new Set([\n';
hashes.forEach((h, i) => {
  js += "  '" + h + "'";
  if (i < hashes.length - 1) js += ',';
  js += '\n';
});
js += ']);\n';
fs.writeFileSync(jsPath, js, 'utf-8');
console.log('[js]  ' + jsPath + '  (hash set for HTML)');

// Print first 5 codes as preview
console.log('\nPreview (first 5 codes):');
for (let i = 0; i < Math.min(5, COUNT); i++) {
  console.log('  ' + codes[i] + '  →  ' + hashes[i].substring(0, 16) + '...');
}

console.log('\nDone. Import codes.csv into your e-commerce platform auto-delivery system.');
console.log('Then copy the hash set from hashes.js into index.html (replace {{HASHES_PLACEHOLDER}}).');
