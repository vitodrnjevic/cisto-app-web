/* ===== čisto.app · zajedničke pomoćne funkcije prototipa ===== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const icon = (n, cls = '') => `<svg class="ico ${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const DANI = ['Ned', 'Pon', 'Uto', 'Sri', 'Čet', 'Pet', 'Sub'];
const DANI_PUNO = ['nedjelja', 'ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak', 'subota'];
const MJ = ['siječnja', 'veljače', 'ožujka', 'travnja', 'svibnja', 'lipnja', 'srpnja', 'kolovoza', 'rujna', 'listopada', 'studenoga', 'prosinca'];
const toDate = (d, t = '00:00') => { const [y, m, dd] = d.split('-').map(Number); const [h, mi] = t.split(':').map(Number); return new Date(y, m - 1, dd, h, mi); };
const kratko = d => { const x = toDate(d); return `${DANI[x.getDay()]} ${x.getDate()}.${x.getMonth() + 1}.`; };
const dugo = d => { const x = toDate(d); return `${DANI_PUNO[x.getDay()]}, ${x.getDate()}. ${MJ[x.getMonth()]}`; };
const eur = n => `${n.toLocaleString('hr-HR')} €`;
const zarez = n => String(n).replace('.', ',');
const PH = t => `<span class="ph">[${t}]</span>`;

function stars(n, size = '') {
  let s = '<span class="stars">';
  for (let i = 1; i <= 5; i++) s += `<svg class="ico ${i <= Math.round(n) ? 'ico--fill' : ''} ${size}" aria-hidden="true"><use href="#i-star"/></svg>`;
  return s + '</span>';
}

let toastTimer;
function toast(msg, ic = 'check') {
  const t = $('#toast');
  t.innerHTML = icon(ic) + `<span>${msg}</span>`;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

let lastFocus = null;
function openModal(html, wide = false) {
  closeModal();
  lastFocus = document.activeElement;
  const m = document.createElement('div');
  m.className = 'modal';
  m.innerHTML = `<div class="sheet ${wide ? 'sheet--wide' : ''}" role="dialog" aria-modal="true">${html}</div>`;
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(); });
  document.body.appendChild(m);
  const f = m.querySelector('input, textarea, select, button:not(.x)');
  if (f && matchMedia('(min-width: 601px)').matches) f.focus();
  return m.querySelector('.sheet');
}
function closeModal() {
  const m = $('.modal');
  if (m) { m.remove(); if (lastFocus) lastFocus.focus({ preventScroll: true }); }
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
const sheetHead = (title, sub = '') => `<div class="sheet__head"><div><h3>${title}</h3>${sub ? `<p class="muted">${sub}</p>` : ''}</div><button class="x" data-close aria-label="Zatvori">${icon('x')}</button></div>`;

/* Stilizirane ilustracije soba umjesto fotografija (prije = neuredno, poslije = uredno) */
function roomSVG(kind, messy) {
  const wall = { boravak: '#EFE8DD', kuhinja: '#E9EEEF', kupaonica: '#E3ECEF', spavaca: '#F1EAE0' }[kind];
  const floor = kind === 'kupaonica' ? '#CFD9DE' : '#D9CBB6';
  let s = `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="160" height="120" fill="${wall}"/><rect y="86" width="160" height="34" fill="${floor}"/><path d="M0 86h160" stroke="rgba(14,42,59,.12)"/>`;
  if (kind === 'boravak') {
    s += `<rect x="98" y="16" width="44" height="36" rx="3" fill="#CFE0E8" stroke="#fff" stroke-width="3"/><path d="M120 16v36" stroke="#fff" stroke-width="2"/><path d="M100 42c6-3 12 3 18 0s12-3 22 0" stroke="#9DB8C4" stroke-width="2" fill="none"/>`;
    s += `<ellipse cx="62" cy="104" rx="52" ry="9" fill="#C9B9A1"/>`;
    s += `<rect x="14" y="48" width="60" height="20" rx="7" fill="#2A6E8A"/><rect x="12" y="60" width="64" height="26" rx="8" fill="#1F5F7A"/><rect x="8" y="62" width="10" height="24" rx="4" fill="#1A5068"/><rect x="70" y="62" width="10" height="24" rx="4" fill="#1A5068"/>`;
    s += messy
      ? `<rect x="20" y="50" width="16" height="12" rx="3" fill="#E7EBDD" transform="rotate(-24 28 56)"/><rect x="60" y="78" width="16" height="12" rx="3" fill="#F3ECE2" transform="rotate(30 68 84)"/>`
      : `<rect x="22" y="52" width="16" height="12" rx="3" fill="#E7EBDD"/><rect x="50" y="52" width="16" height="12" rx="3" fill="#F3ECE2"/>`;
    s += `<rect x="94" y="80" width="40" height="5" rx="2" fill="#8A6A43"/><rect x="98" y="85" width="3" height="12" fill="#8A6A43"/><rect x="127" y="85" width="3" height="12" fill="#8A6A43"/>`;
    s += `<rect x="143" y="72" width="10" height="14" rx="2" fill="#C9B9A1"/><path d="M148 72c-6-8-4-16 0-20 4 4 6 12 0 20zM148 72c-10-4-12-10-10-14 6 0 10 6 10 14zM148 72c10-4 12-10 10-14-6 0-10 6-10 14z" fill="#8A9A6B"/>`;
    s += messy
      ? `<rect x="100" y="72" width="7" height="8" rx="1" fill="#fff" stroke="#9AA6AD"/><rect x="112" y="73" width="6" height="7" rx="1" fill="#fff" stroke="#9AA6AD"/><rect x="122" y="70" width="4" height="10" rx="1" fill="#5F6E45"/><path d="M26 98c10-7 26-3 32 3s-20 8-32 4-6-5 0-7z" fill="#B8C29F"/><g fill="#8A6A43"><circle cx="40" cy="110" r="1.2"/><circle cx="46" cy="112" r="1"/><circle cx="90" cy="108" r="1.2"/><circle cx="84" cy="113" r="1"/></g><rect x="108" y="102" width="12" height="4" rx="2" fill="#3F5563" transform="rotate(-15 114 104)"/>`
      : `<rect x="110" y="70" width="6" height="10" rx="2" fill="#8A9A6B"/><path d="M113 70c-2-5 0-8 0-8s2 3 0 8" stroke="#5F6E45" fill="none"/>`;
  } else if (kind === 'kuhinja') {
    s += `<rect x="10" y="14" width="84" height="26" rx="2" fill="#fff" stroke="#D9CBB6"/><path d="M38 14v26M66 14v26" stroke="#D9CBB6"/><rect x="106" y="14" width="42" height="32" rx="3" fill="#CFE0E8" stroke="#fff" stroke-width="3"/>`;
    s += `<rect x="10" y="66" width="124" height="20" fill="#fff" stroke="#D9CBB6"/><path d="M41 66v20M72 66v20M103 66v20" stroke="#D9CBB6"/><rect x="8" y="62" width="128" height="5" rx="1" fill="#8A6A43"/>`;
    s += `<rect x="40" y="59" width="24" height="4" rx="2" fill="#B4BEC5"/><path d="M52 59v-9h7" stroke="#8D9AA2" stroke-width="2" fill="none"/>`;
    s += messy
      ? `<g fill="#fff" stroke="#9AA6AD"><ellipse cx="78" cy="60" rx="9" ry="2.5"/><ellipse cx="78" cy="57" rx="9" ry="2.5"/><ellipse cx="78" cy="54" rx="9" ry="2.5"/></g><rect x="94" y="50" width="16" height="12" rx="2" fill="#5F6E45"/><rect x="18" y="54" width="5" height="8" rx="1" fill="#fff" stroke="#9AA6AD"/><rect x="26" y="55" width="5" height="7" rx="1" fill="#fff" stroke="#9AA6AD"/><ellipse cx="60" cy="102" rx="12" ry="3" fill="rgba(138,106,67,.35)"/><ellipse cx="100" cy="110" rx="7" ry="2" fill="rgba(138,106,67,.3)"/><path d="M138 86c-4-12 2-18 8-18s12 6 8 18z" fill="#3F5563"/>`
      : `<path d="M82 60a9 4 0 0 0 18 0z" fill="#fff" stroke="#D9CBB6"/><circle cx="87" cy="57" r="3" fill="#C0664A"/><circle cx="93" cy="57" r="3" fill="#E0B44C"/><circle cx="90" cy="55" r="3" fill="#8A9A6B"/>`;
  } else if (kind === 'kupaonica') {
    s += `<g stroke="rgba(14,42,59,.07)"><path d="M0 30h160M0 58h160M28 0v86M56 0v86M84 0v86M112 0v86"/></g>`;
    s += `<rect x="102" y="10" width="48" height="76" fill="rgba(207,224,232,.65)" stroke="#fff" stroke-width="2"/><path d="M126 14v8m-6 0h12" stroke="#8D9AA2" stroke-width="2"/>`;
    s += `<rect x="28" y="14" width="34" height="32" rx="15" fill="#EEF4F6" stroke="#B4BEC5"/><rect x="24" y="54" width="42" height="8" rx="3" fill="#fff" stroke="#B4BEC5"/><rect x="29" y="62" width="32" height="24" fill="#D9CBB6"/><path d="M45 54v-5h5" stroke="#8D9AA2" stroke-width="2" fill="none"/>`;
    s += `<path d="M72 38h20" stroke="#8D9AA2" stroke-width="2"/>`;
    s += messy
      ? `<ellipse cx="38" cy="26" rx="5" ry="3" fill="rgba(107,124,134,.3)"/><ellipse cx="52" cy="34" rx="4" ry="2" fill="rgba(107,124,134,.25)"/><path d="M58 102c8-7 22-5 26 2s-16 7-26-2z" fill="#E7EBDD" stroke="#B8C29F"/><rect x="66" y="49" width="5" height="9" rx="1" fill="#8A9A6B" transform="rotate(70 68 54)"/><g fill="rgba(138,106,67,.3)"><circle cx="118" cy="80" r="3"/><circle cx="130" cy="76" r="2"/><circle cx="112" cy="70" r="2"/></g>`
      : `<rect x="74" y="38" width="16" height="24" rx="2" fill="#E7EBDD"/><rect x="74" y="56" width="16" height="3" fill="#B8C29F"/><rect x="30" y="47" width="5" height="7" rx="1" fill="#8A9A6B"/><rect x="37" y="48" width="4" height="6" rx="1" fill="#fff" stroke="#B4BEC5"/>`;
  } else {
    s += `<rect x="62" y="12" width="36" height="22" rx="2" fill="#fff" stroke="#D9CBB6"/><path d="M66 28l8-7 6 5 6-6 8 8" stroke="#8A9A6B" fill="none" stroke-width="1.5"/>`;
    s += `<rect x="30" y="38" width="96" height="30" rx="6" fill="#8A6A43"/><rect x="24" y="64" width="108" height="22" rx="5" fill="#fff" stroke="#D9CBB6"/>`;
    s += `<rect x="134" y="66" width="20" height="20" rx="2" fill="#C9B9A1"/><path d="M140 66v-8h8v8" fill="none" stroke="#8A6A43" stroke-width="1.5"/><path d="M138 58l6-10 6 10z" fill="#E9DFC9"/>`;
    s += messy
      ? `<rect x="40" y="52" width="34" height="12" rx="5" fill="#fff" stroke="#D9CBB6" transform="rotate(-10 57 58)"/><path d="M24 72c14-10 26 6 40-3s24 9 36-2 18 7 32 1v18H24z" fill="#B8C29F"/><rect x="110" y="96" width="28" height="10" rx="5" fill="#fff" stroke="#D9CBB6" transform="rotate(12 124 101)"/><path d="M10 108c6-7 14-7 20 0l-4 6H14z" fill="#1F5F7A"/><path d="M40 112c4-4 12-4 16 0" stroke="#C0664A" stroke-width="3" fill="none"/>`
      : `<rect x="34" y="54" width="36" height="12" rx="5" fill="#fff" stroke="#D9CBB6"/><rect x="84" y="54" width="36" height="12" rx="5" fill="#fff" stroke="#D9CBB6"/><rect x="24" y="68" width="108" height="18" rx="5" fill="#E7EBDD"/><path d="M24 74h108" stroke="#B8C29F"/>`;
  }
  return s + '</svg>';
}
const SOBE = [['boravak', 'Dnevni boravak'], ['kuhinja', 'Kuhinja'], ['kupaonica', 'Kupaonica'], ['spavaca', 'Spavaća soba']];

/* ===== Animacije: ulaz kartica, odbrojavanje brojeva, punjenje traka i prstenova, pokazivač u izborniku ===== */
const MIRNO = matchMedia('(prefers-reduced-motion: reduce)');
const ULAZ = '.pagehead,.hello,.next,.sec,.h2,.chips,.seg,.card,.note,.earn,.day>h3';
const BROJ = '.ring b,.kpi strong,.cover__n,.score strong,.earn strong,.month strong,.job__pay,[data-cnt]';

/* Prsten napretka: udio 0–1, s natpisom u sredini */
function ring(udio, sredina = '', cls = '') {
  const c = 2 * Math.PI * 16;
  return `<span class="ring ${cls}" style="--c:${c.toFixed(2)};--o:${(c * (1 - Math.max(0, Math.min(1, udio)))).toFixed(2)}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle class="ring__t" cx="20" cy="20" r="16"/><circle class="ring__v" cx="20" cy="20" r="16"/></svg>${sredina ? `<b>${sredina}</b>` : ''}</span>`;
}

/* Broj u elementu naraste od nule do svoje vrijednosti (npr. 1.240 €, 4,9, 98 %) */
function odbroji(el, kasni = 0) {
  const tn = [...el.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.nodeValue));
  if (!tn) return;
  const orig = tn.nodeValue, m = orig.match(/\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/);
  if (!m) return;
  const dec = (m[0].split(',')[1] || '').length;
  const cilj = parseFloat(m[0].replace(/\./g, '').replace(',', '.'));
  if (!cilj) return;
  const fmt = v => orig.slice(0, m.index) + v.toLocaleString('hr-HR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + orig.slice(m.index + m[0].length);
  el.style.fontVariantNumeric = 'tabular-nums';
  tn.nodeValue = fmt(0);
  const t0 = performance.now() + kasni, dur = 1100;
  const korak = t => {
    if (!tn.isConnected) return;
    const p = Math.min(1, Math.max(0, (t - t0) / dur));
    if (p >= 1) { tn.nodeValue = orig; return; }
    const e = 1 - Math.pow(1 - p, 3);
    tn.nodeValue = fmt(dec ? cilj * e : Math.round(cilj * e));
    requestAnimationFrame(korak);
  };
  requestAnimationFrame(korak);
}

/* Poziva se kad se otvori novi prikaz: dijelovi stranice ulaze jedan za drugim */
function animiraj(root) {
  if (!root || MIRNO.matches) return;
  root.classList.remove('view');
  const dijelovi = $$(ULAZ, root).filter(el => !el.parentElement.closest(ULAZ));
  dijelovi.forEach((el, i) => { el.style.setProperty('--d', Math.min(i, 10) * 60 + 'ms'); el.classList.add('ani'); });
  const kasni = el => { const a = el.closest('.ani'); return a ? parseInt(a.style.getPropertyValue('--d'), 10) || 0 : 0; };
  $$('.bar i', root).forEach(el => { el.style.setProperty('--d', kasni(el) + 250 + 'ms'); el.classList.add('ani-bar'); });
  $$('.ring', root).forEach(el => { el.style.setProperty('--d', kasni(el) + 200 + 'ms'); el.classList.add('ani-ring'); });
  $$(BROJ, root).forEach(el => odbroji(el, kasni(el) + 150));
}

/* Pokazivač aktivne stavke klizi do nove stavke (bočni izbornik okomito, donja traka vodoravno) */
function klizac(box, os) {
  let ind = box.querySelector(':scope > .klizac');
  const novi = !ind;
  if (novi) {
    ind = document.createElement('i');
    ind.className = 'klizac klizac--' + os;
    ind.setAttribute('aria-hidden', 'true');
    box.prepend(ind);
    box.classList.add('ima-klizac');
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
  }
  const on = box.querySelector(':scope > .is-on');
  ind.style.opacity = on ? 1 : 0;
  if (!on) return;
  if (novi || MIRNO.matches) ind.style.transition = 'none';
  if (os === 'y') { ind.style.transform = `translateY(${on.offsetTop}px)`; ind.style.height = on.offsetHeight + 'px'; }
  else ind.style.transform = `translateX(${on.offsetLeft + on.offsetWidth / 2 - 14}px)`;
  if (novi) requestAnimationFrame(() => requestAnimationFrame(() => { ind.style.transition = ''; }));
}
function pokazivaci() {
  $$('.nav').forEach(n => klizac(n, 'y'));
  $$('.tabbar').forEach(t => klizac(t, 'x'));
}
addEventListener('resize', () => { $$('.klizac').forEach(k => { k.style.transition = 'none'; }); pokazivaci(); requestAnimationFrame(() => $$('.klizac').forEach(k => { k.style.transition = ''; })); });
