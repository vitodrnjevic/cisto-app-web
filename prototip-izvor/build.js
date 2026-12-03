// Sastavlja samostalne HTML datoteke prototipa (stil, ikone i pomoćni JS ugrađeni u svaku)
// Pokretanje iz glavne mape: node prototip-izvor/build.js  (rezultat ide u mapu prototip/)
//
// Rezultat:
//   cistacica.html, vlasnik.html, admin.html     web stranice (cijeli ekran, izbornik sa strane)
//   cistacica-mobitel.html                         prijašnja stranica za čistačice (mobitel u okviru)
//   vlasnik-mobitel.html, admin-mobitel.html       web aplikacija prikazana u okviru mobitela (okvir.html)
const fs = require('fs'), path = require('path');
const P = __dirname, OUT = process.argv[2] || path.join(P, '..', 'prototip');
const css = fs.readFileSync(path.join(P, 'base.css'), 'utf8');
const js = fs.readFileSync(path.join(P, 'base.js'), 'utf8');
const icons = fs.readFileSync(path.join(P, 'icons.svg'), 'utf8');
const fav = `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='9' fill='%230E2A3B'/%3E%3Cpath d='M16 6.5c.6 4.6 2.9 6.9 7.5 7.5-4.6.6-6.9 2.9-7.5 7.5-.6-4.6-2.9-6.9-7.5-7.5 4.6-.6 6.9-2.9 7.5-7.5z' fill='%23FBF9F6'/%3E%3Cpath d='M8 25.2c2.7-1.6 5.3-1.6 8 0s5.3 1.6 8 0' stroke='%238A9A6B' stroke-width='1.8' fill='none' stroke-linecap='round'/%3E%3C/svg%3E">`;

const inline = html => html
  .replace('/*@BASE_CSS*/', () => css).replace('/*@BASE_JS*/', () => js)
  .replace('<!--@ICONS-->', () => icons).replace('<!--@FAVICON-->', () => fav);
const write = (f, html) => { fs.writeFileSync(path.join(OUT, f), html); console.log('ok', f, html.length); };

fs.mkdirSync(OUT, { recursive: true });
const built = {};
for (const f of fs.readdirSync(path.join(P, 'src')).filter(f => f.endsWith('.html'))) {
  built[f] = inline(fs.readFileSync(path.join(P, 'src', f), 'utf8'));
  write(f, built[f]);
}

// Mobilne verzije: ista aplikacija, prikazana u okviru mobitela
const OKVIRI = [
  {
    out: 'vlasnik-mobitel.html', from: 'vlasnik.html',
    naslov: 'čisto.app · Za vlasnike apartmana · mobitel (prototip)', h1: 'Aplikacija za vlasnike',
    popis: [
      ['home', 'Na Pregledu prati današnje čišćenje uživo'],
      ['image', 'Otvori završeno čišćenje i povuci po fotografiji za usporedbu prije i poslije'],
      ['star', 'Ocijeni čišćenje zvjezdicama'],
      ['receipt', 'U Obračunu pogledaj mjesečni račun'],
    ],
  },
  {
    out: 'admin-mobitel.html', from: 'admin.html',
    naslov: 'čisto.app · Admin · mobitel (prototip)', h1: 'Nadzorna ploča',
    popis: [
      ['alert', 'Na Pregledu dodijeli čistačicu nepokrivenom terminu'],
      ['menu', 'Gumbom gore lijevo otvori izbornik'],
      ['calendar', 'U Rasporedu pogledaj cijeli tjedan'],
      ['users', 'U Čistačicama otvori profil ili novu prijavu'],
    ],
  },
];
const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
// Unutar okvira (iframe srcdoc) preglednik ne dopušta mijenjati adresu (#pogled), pa to preskačemo
const uOkvir = html => html.replace('<head>', () => '<head>\n<script>history.replaceState = function () {};</script>');
const okvir = fs.readFileSync(path.join(P, 'okvir.html'), 'utf8');
for (const o of OKVIRI) {
  const popis = o.popis.map(([ic, t]) => `      <li><svg class="ico"><use href="#i-${ic}"/></svg>${t}</li>`).join('\n');
  const html = inline(okvir)
    .replace('{{NASLOV}}', () => o.naslov).replace(/\{\{H1\}\}/g, () => o.h1)
    .replace('{{POPIS}}', () => popis).replace('{{APLIKACIJA}}', () => attr(uOkvir(built[o.from])));
  write(o.out, html);
}
