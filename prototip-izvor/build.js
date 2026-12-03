// Sastavlja samostalne HTML datoteke prototipa (stil, ikone i pomoćni JS ugrađeni u svaku)
// Pokretanje iz glavne mape: node prototip-izvor/build.js  (rezultat ide u mapu prototip/)
const fs = require('fs'), path = require('path');
const P = __dirname, OUT = process.argv[2] || path.join(P, '..', 'prototip');
const css = fs.readFileSync(path.join(P, 'base.css'), 'utf8');
const js = fs.readFileSync(path.join(P, 'base.js'), 'utf8');
const icons = fs.readFileSync(path.join(P, 'icons.svg'), 'utf8');
const fav = `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='9' fill='%230E2A3B'/%3E%3Cpath d='M16 6.5c.6 4.6 2.9 6.9 7.5 7.5-4.6.6-6.9 2.9-7.5 7.5-.6-4.6-2.9-6.9-7.5-7.5 4.6-.6 6.9-2.9 7.5-7.5z' fill='%23FBF9F6'/%3E%3Cpath d='M8 25.2c2.7-1.6 5.3-1.6 8 0s5.3 1.6 8 0' stroke='%238A9A6B' stroke-width='1.8' fill='none' stroke-linecap='round'/%3E%3C/svg%3E">`;
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(path.join(P, 'src'))) {
  const html = fs.readFileSync(path.join(P, 'src', f), 'utf8')
    .replace('/*@BASE_CSS*/', () => css).replace('/*@BASE_JS*/', () => js)
    .replace('<!--@ICONS-->', () => icons).replace('<!--@FAVICON-->', () => fav);
  fs.writeFileSync(path.join(OUT, f), html);
  console.log('ok', f, html.length);
}
