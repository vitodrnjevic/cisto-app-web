<div align="center">

# čisto.app

**Apartman spreman za sljedećeg gosta. Svaki put.**

Usluga koja povezuje vlasnike apartmana u Splitu s provjerenim čistačicama.<br>
Pilot sezona: svibanj – listopad 2027.

![Status](https://img.shields.io/badge/status-prototip-8A9A6B?style=flat-square)
![Grad](https://img.shields.io/badge/grad-Split-1F5F7A?style=flat-square)
![Tehnika](https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-bez%20instalacije-0E2A3B?style=flat-square)

<img src="docs/slike/stranica-hero.png" alt="Početna stranica čisto.app" width="800">

</div>

---

## Sadržaj

- [Što je u repozitoriju](#što-je-u-repozitoriju)
- [Prototipovi aplikacije](#prototipovi-aplikacije)
- [Kako usluga radi](#kako-usluga-radi)
- [Pokretanje](#pokretanje)
- [Struktura mapa](#struktura-mapa)
- [Izmjene prototipova](#izmjene-prototipova)
- [Dizajn](#dizajn)
- [Što još treba upisati](#što-još-treba-upisati)
- [Objava i slanje na provjeru](#objava-i-slanje-na-provjeru)
- [Napomene](#napomene)

## Što je u repozitoriju

| Dio | Datoteka | Za koga |
|---|---|---|
| **Predstavljačka stranica** | [`index.html`](index.html) | vlasnici apartmana i čistačice: što je usluga, kako radi, cijene, pitanja, prijava |
| **Aplikacija za čistačice** | [`prototip/cistacica.html`](prototip/cistacica.html) · [`cistacica-mobitel.html`](prototip/cistacica-mobitel.html) | čistačice: poslovi, raspored, posao u tijeku, zarada |
| **Aplikacija za vlasnike** | [`prototip/vlasnik.html`](prototip/vlasnik.html) · [`vlasnik-mobitel.html`](prototip/vlasnik-mobitel.html) | vlasnici: čišćenja, fotografije prije i poslije, ocjene, obračun |
| **Nadzorna ploča** | [`prototip/admin.html`](prototip/admin.html) · [`admin-mobitel.html`](prototip/admin-mobitel.html) | admin: pokrivenost termina, dodjela čistačica, prijave, obračuni |

Sve su obične statičke stranice: nema baze podataka, prijave ni servera. Otvaraju se dvoklikom.

## Prototipovi aplikacije

Tri prototipa se mogu klikati i pokazuju kako bi aplikacija izgledala u radu. Svaki je **jedna samostalna HTML datoteka** (dizajn, ikone i logika su unutra), pa se može poslati zasebno, kao privitak ili kao link.

Svaki prototip postoji u dvije verzije:

| Verzija | Datoteke | Kako izgleda na računalu |
|---|---|---|
| **Web stranica** | `cistacica.html`, `vlasnik.html`, `admin.html` | preko cijelog ekrana, s izbornikom sa strane |
| **Mobitel u okviru** | `cistacica-mobitel.html`, `vlasnik-mobitel.html`, `admin-mobitel.html` | lijevo kratki opis, desno aplikacija u okviru mobitela |

Na mobitelu obje verzije izgledaju jednako: aplikacija preko cijelog ekrana, s izbornikom na dnu ili gumbom za izbornik gore.

<img src="docs/slike/cistacica-racunalo.jpg" alt="Aplikacija za čistačice, web verzija" width="800">

<img src="docs/slike/vlasnik-mobitel-okvir.jpg" alt="Aplikacija za vlasnike u okviru mobitela" width="800">

### Za čistačice

<p>
  <img src="docs/slike/cistacica-poslovi.jpg" alt="Slobodni poslovi" width="260">
  &nbsp;
  <img src="docs/slike/cistacica-posao.jpg" alt="Posao u tijeku" width="260">
</p>

- **Poslovi:** slobodni termini u odabranim kvartovima i gumb „Uzimam“ za preuzimanje posla
- **Raspored:** preuzeti poslovi po danima i otkazivanje uz pravilo od 48 sati
- **Posao u tijeku:**
  1. 4 fotografije pri ulasku i prijava zatečene štete
  2. popis zadataka
  3. 4 fotografije pri izlasku (dok nisu snimljene, „Gotovo“ ostaje zaključan)
- **Zarada:** mjesečni zbroj, Top 5 ljestvica i dežurstva
- **Profil:** dvije ocjene, kvartovi i dežurstvo

### Za vlasnike

<p>
  <img src="docs/slike/vlasnik-pregled.jpg" alt="Pregled dana" width="260">
  &nbsp;
  <img src="docs/slike/vlasnik-prije-poslije.jpg" alt="Usporedba prije i poslije" width="260">
</p>

- **Pregled:** današnje čišćenje uživo, korak po korak
- **Čišćenja:** nadolazeća i završena
- **Detalj čišćenja:** usporedba prije i poslije povlačenjem po fotografiji, za svaku prostoriju, i ocjena čišćenja
- **Apartmani:** povezani kalendari (Booking, Airbnb), način ulaska i dodatne usluge
- **Obračun:** mjesečni pregled i podaci za plaćanje

### Nadzorna ploča (admin)

<img src="docs/slike/admin-pregled.png" alt="Admin nadzorna ploča" width="800">

- **Pregled:**
  - poslovi danas i sutra
  - **nepokriveni termini** istaknuti crvenom bojom, s gumbom „Dodijeli“
  - pokrivenost subote
  - nove prijave, zadnji otkazi i Top 5
- **Raspored:** tjedni prikaz svih čišćenja
- **Čistačice:** tablica s ocjenama, dežurstvima i prijavama novih čistačica
- **Apartmani:** svi apartmani, vlasnici i cijene
- **Obračuni:** računi vlasnicima i isplate čistačicama

> Prototipovi zamišljaju da je danas **petak, 9. srpnja 2027.** Promjene traju dok je stranica otvorena. Osvježavanjem se sve vraća na početak.

## Kako usluga radi

**Vlasnici:**
- Čišćenja se slažu prema rezervacijama s Bookinga i Airbnba.
- Vlasnik vidi fotografije stanja prije i poslije svakog čišćenja i ocjenjuje svako čišćenje.
- Čišćenje manjeg apartmana stoji od 60 €. Cijena ovisi o veličini apartmana.
- Plaća se jednom mjesečno, prema jednom obračunu.

**Čistačice:**
- Same biraju kvartove i termine.
- Plaćene su po očišćenom apartmanu, a ne po satu, preko studentskog ugovora.
- Otkaz je bez posljedica do 48 sati prije termina. Kasniji otkaz smanjuje ocjenu pouzdanosti.
- Imaju dvije ocjene, kvalitetu i pouzdanost. Bolje ocijenjene prve vide nove poslove.
- Pet najbolje ocijenjenih čistačica svaki mjesec dobiva 50 € (Top 5).
- Dežurne čistačice dobivaju simboličnu naknadu i kad ne rade, a punu kad uskoče.
- Zatečenu štetu prijavljuju fotografijom pri ulasku.

## Pokretanje

Ništa se ne instalira:

1. Otvori mapu projekta.
2. Dvoklikni `index.html` ili bilo koju datoteku u mapi `prototip/`.

Za fontove (Google Fonts) treba internet. Bez njega sve radi, samo s običnim fontom.

Za pregled na mobitelu u istoj Wi-Fi mreži pokreni:

```bash
ruby -run -e httpd . -p 8000
```

Zatim na mobitelu otvori `http://<IP-adresa-Maca>:8000`. Detaljne upute su u [UPUTE.md](UPUTE.md).

## Struktura mapa

```
├── index.html            predstavljačka stranica
├── privatnost.html       pravila privatnosti (zasad prazno)
├── css/style.css         izgled stranice
├── js/main.js            izbornik, pitanja, animacije, obrazac
├── prototip/             gotovi prototipovi (ove se šalju)
│   ├── cistacica.html            web verzija
│   ├── cistacica-mobitel.html    u okviru mobitela
│   ├── vlasnik.html
│   ├── vlasnik-mobitel.html
│   ├── admin.html
│   └── admin-mobitel.html
├── prototip-izvor/       izvorni kod prototipova
│   ├── base.css          zajednički dizajn (gumbi, kartice, oznake…)
│   ├── base.js           zajedničke funkcije (datumi, ilustracije soba…)
│   ├── icons.svg         ikone
│   ├── build.js          slaže samostalne datoteke u prototip/
│   ├── okvir.html        okvir mobitela za vlasnik-mobitel i admin-mobitel
│   └── src/              po jedna datoteka za svaku aplikaciju
├── docs/slike/           slike ekrana za ovaj README
└── UPUTE.md              upute za objavu i slanje
```

## Izmjene prototipova

Datoteke u `prototip/` su **sastavljene**: ne mijenjaj ih izravno. Promjene radi u `prototip-izvor/`, pa ih ponovno sastavi naredbom (treba [Node.js](https://nodejs.org)):

```bash
node prototip-izvor/build.js
```

Skripta u svaku datoteku iz `prototip-izvor/src/` ugradi zajednički CSS, JS i ikone i rezultat spremi u `prototip/`. Zatim složi `vlasnik-mobitel.html` i `admin-mobitel.html`: u okvir mobitela iz `okvir.html` ugradi gotovu aplikaciju za vlasnika, odnosno admina. Izmjena u `src/vlasnik.html` ili `src/admin.html` zato vrijedi za obje verzije. `cistacica-mobitel.html` je prijašnja stranica za čistačice i ima zaseban izvorni kod.

## Dizajn

Jadranski, smiren i prozračan: morsko plava, pijesak i kamen, s maslinastim naglaskom.

| Boja | Hex | Uloga |
|---|---|---|
| ![](https://img.shields.io/badge/-%20%20%20-0E2A3B?style=flat-square) Duboka morska | `#0E2A3B` | naslovi, glavni gumbi, tamne sekcije |
| ![](https://img.shields.io/badge/-%20%20%20-1F5F7A?style=flat-square) Jadranska plava | `#1F5F7A` | linkovi, ikone |
| ![](https://img.shields.io/badge/-%20%20%20-F3ECE2?style=flat-square) Pijesak | `#F3ECE2` | pozadine sekcija |
| ![](https://img.shields.io/badge/-%20%20%20-D9CBB6?style=flat-square) Kamen | `#D9CBB6` | rubovi, detalji |
| ![](https://img.shields.io/badge/-%20%20%20-8A9A6B?style=flat-square) Maslina | `#8A9A6B` | naglasci, oznake, kvačice |
| ![](https://img.shields.io/badge/-%20%20%20-5F6E45?style=flat-square) Tamna maslina | `#5F6E45` | zeleni tekst, hover |
| ![](https://img.shields.io/badge/-%20%20%20-C0664A?style=flat-square) Terakota | `#C0664A` | upozorenja, nepokriveni termini |

- **Fontovi:**
  - [Fraunces](https://fonts.google.com/specimen/Fraunces) za naslove
  - [Manrope](https://fonts.google.com/specimen/Manrope) za tekst
- **Ikone:** jedan linijski stil, ugrađen kao SVG, bez vanjskih biblioteka
- **Fotografije:** ilustracije soba nacrtane su u kodu (SVG), bez fotografija ljudi
- **Responzivnost:**
  - širine od 360 do 1920 px
  - na računalu se prototipovi prikazuju u okviru mobitela, na mobitelu preko cijelog ekrana
- **Pristupačnost:** animacije se isključuju ako je na uređaju uključeno smanjeno kretanje (`prefers-reduced-motion`)

## Što još treba upisati

Podaci koji nedostaju vidljivo su označeni uglatim zagradama:

| Oznaka | Gdje | Što |
|---|---|---|
| `[CIJENA]` | stranica, vlasnik, admin | cijena za veće apartmane, pranje posteljine, potrošni materijal |
| `[VAŠ E-MAIL]` | stranica | kontakt e-mail |
| `[TEKST]` | `privatnost.html` | pravila privatnosti |
| `[IZNOS]` | čistačica, admin | naknada za dežurstvo |
| `[NAZIV]`, `[IBAN]`, `[POZIV NA BROJ]`, `[ROK]` | vlasnik → obračun | podaci za plaćanje |

## Objava i slanje na provjeru

Repozitorij je privatan, a stranica je javno objavljena na **Netlifyju** (besplatni plan):

| Što | Link |
|---|---|
| Predstavljačka stranica | https://cisto-app.netlify.app |
| Čistačice · web | https://cisto-app.netlify.app/prototip/cistacica.html |
| Čistačice · mobitel | https://cisto-app.netlify.app/prototip/cistacica-mobitel.html |
| Vlasnici · web | https://cisto-app.netlify.app/prototip/vlasnik.html |
| Vlasnici · mobitel | https://cisto-app.netlify.app/prototip/vlasnik-mobitel.html |
| Admin · web | https://cisto-app.netlify.app/prototip/admin.html |
| Admin · mobitel | https://cisto-app.netlify.app/prototip/admin-mobitel.html |

Svakome pošalji samo link koji ga se tiče. Na Netlify idu samo `index.html`, `privatnost.html`, `css/`, `js/` i `prototip/`. Izvorni kod, upute i ovaj README ne objavljuju se.

**Nova objava nakon izmjena:** na [app.netlify.com/projects/cisto-app](https://app.netlify.com/projects/cisto-app) otvori **Deploys** i povuci mapu projekta u okvir. Link ostaje isti. Netlify se ne osvježava sam nakon promjena na GitHubu. Ostali koraci su u [UPUTE.md](UPUTE.md).

## Napomene

- **Svi podaci u prototipovima su izmišljeni:** imena, apartmani, iznosi i ocjene. Iznosi po poslu za čistačice samo su primjeri, ne stvarne tarife.
- Na stranici nema izmišljenih statistika, recenzija ni broja korisnika.
- Obrazac za prijavu zasad nikamo ne šalje podatke, samo prikazuje poruku zahvale.
- **Admin prototip nema lozinku.** Prava aplikacija mora imati prijavu.
- Prototipovi imaju oznaku `noindex`, pa ih tražilice ne prikazuju.

---

<div align="center">
<sub>čisto.app · Split · privatni projekt, sva prava pridržana</sub>
</div>
