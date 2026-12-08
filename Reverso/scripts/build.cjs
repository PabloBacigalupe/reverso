const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
fs.rmSync(path.join(root, 'dist'), { recursive:true, force:true });
fs.cpSync(path.join(root, 'public'), path.join(root, 'dist'), { recursive:true });
fs.writeFileSync(path.join(root, 'dist', '.nojekyll'), '');
// A portable copy can also be opened directly, without a local server.
let html = fs.readFileSync(path.join(root, 'public/index.html'), 'utf8');
const icon = 'data:image/svg+xml,' + encodeURIComponent(fs.readFileSync(path.join(root, 'public/icon.svg'), 'utf8'));
html = html.replace('href="./icon.svg"', 'href="' + icon + '"');
html = html.replace('  <link rel="manifest" href="./manifest.webmanifest">', '');
html = html.replace('  <link rel="stylesheet" href="./styles.css">', () => '<style>' + fs.readFileSync(path.join(root, 'public/styles.css'), 'utf8') + '</style>');
const sources = ['data.js', 'data-12.js', 'core.js', 'app.js'];
for (const file of sources) html = html.replace('  <script src="./' + file + '" defer></script>', '');
html = html.replace('</body>', () => sources.map(file => '<script>' + fs.readFileSync(path.join(root, 'public', file), 'utf8') + '</script>').join('\n') + '\n</body>');
html = html.replace('href="./index.html" aria-label="Reverso, inicio"', 'href="#study" aria-label="Reverso, inicio"');
fs.writeFileSync(path.join(root, 'Reverso.html'), html);
// Keep the first delivery's filename usable.
fs.writeFileSync(path.join(root, 'Reverso-Ortografia.html'), html);
console.log('Web estática preparada en dist/.');
