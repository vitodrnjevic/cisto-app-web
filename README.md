<p align="center">
  <img src="docs/banner.svg" alt="čisto.app – Apartman spreman za sljedećeg gosta. Svaki put." width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/faza-prototip-8A9A6B?style=flat-square&labelColor=0E2A3B" alt="Faza: prototip">
  <img src="https://img.shields.io/badge/pilot-svibanj%E2%80%93listopad%202027-1F5F7A?style=flat-square&labelColor=0E2A3B" alt="Pilot: svibanj–listopad 2027">
  <img src="https://img.shields.io/badge/tr%C5%BEi%C5%A1te-Split-C0664A?style=flat-square&labelColor=0E2A3B" alt="Tržište: Split">
  <img src="https://img.shields.io/badge/repozitorij-privatno-5F6E45?style=flat-square&labelColor=0E2A3B" alt="Repozitorij: privatno">
</p>

<p align="center">
  <a href="https://cisto-app.netlify.app"><b>Web stranica</b></a>
  &nbsp;·&nbsp;
  <a href="#demo">Demo</a>
  &nbsp;·&nbsp;
  <a href="#proizvod">Proizvod</a>
  &nbsp;·&nbsp;
  <a href="#arhitektura">Arhitektura</a>
  &nbsp;·&nbsp;
  <a href="#dizajn-sustav">Dizajn sustav</a>
  &nbsp;·&nbsp;
  <a href="#razvoj-i-objava">Razvoj i objava</a>
</p>

> [!IMPORTANT]
> **Interni repozitorij.** Sadržaj je povjeren samo članovima tima. Svi podaci u prototipovima (imena, apartmani, iznosi i ocjene) izmišljeni su i služe isključivo za prikaz.

<br>

## Pregled

**čisto.app** je usluga čišćenja apartmana za kratkoročni najam u Splitu. Vlasnike apartmana povezuje s provjerenim čistačicama, većinom studenticama. Čišćenja se raspoređuju prema rezervacijama s Bookinga i Airbnba. Svako čišćenje dokumentira se fotografijama prije i poslije, a vlasnik ga ocjenjuje.

Ovaj repozitorij sadrži predstavljačku web stranicu i klikabilne prototipove triju aplikacija, za čistačice, vlasnike i operativu. Prototipovi služe za provjeru koncepta s budućim korisnicima prije razvoja produkcijske aplikacije.

| Ključni podaci | |
|---|---|
| **Tržište** | Split, kratkoročni najam apartmana |
| **Korisnici** | vlasnici apartmana · čistačice · operativa (admin) |
| **Faza** | prototip, bez pozadinskog sustava |
| **Pilot** | sezona 2027., od svibnja do listopada |

<br>

## Demo

Sve stranice su javno dostupne, a prototipovi su skriveni od tražilica (`noindex`). Svaki prototip postoji u dvije verzije, a obje rade na računalu i na mobitelu:

- **Web:** preko cijelog ekrana, s bočnim izbornikom;
- **Mobitel:** aplikacija u okviru mobitela, s kratkim opisom.

| Korisnik | Web | Mobitel |
|---|---|---|
| **Predstavljačka stranica** | [cisto-app.netlify.app](https://cisto-app.netlify.app) | – |
| **Čistačice** | [Otvori →](https://cisto-app.netlify.app/prototip/cistacica.html) | [Otvori →](https://cisto-app.netlify.app/prototip/cistacica-mobitel.html) |
| **Vlasnici apartmana** | [Otvori →](https://cisto-app.netlify.app/prototip/vlasnik.html) | [Otvori →](https://cisto-app.netlify.app/prototip/vlasnik-mobitel.html) |
| **Operativa (admin)** | [Otvori →](https://cisto-app.netlify.app/prototip/admin.html) | [Otvori →](https://cisto-app.netlify.app/prototip/admin-mobitel.html) |

> [!NOTE]
> Prototipovi se odvijaju na izmišljeni dan, **petak 9. srpnja 2027.** Promjene traju dok je stranica otvorena. Osvježavanjem se demo vraća na početno stanje.

<br>

## Proizvod

<p align="center">
  <img src="docs/slike/stranica-hero.png" alt="Predstavljačka stranica" width="100%">
  <br><sub><b>Predstavljačka stranica</b> · usluga, način rada, cijene, česta pitanja i prijava</sub>
</p>

### Aplikacija za čistačice

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/slike/cistacica-poslovi.jpg" alt="Slobodni poslovi"></td>
    <td width="50%" valign="top"><img src="docs/slike/cistacica-posao.jpg" alt="Posao u tijeku"></td>
  </tr>
  <tr>
    <td align="center"><sub>Slobodni poslovi u odabranim kvartovima</sub></td>
    <td align="center"><sub>Posao u tijeku s fotografijama i zadacima</sub></td>
  </tr>
</table>

| Modul | Funkcionalnost |
|---|---|
| **Poslovi** | slobodni termini u odabranim kvartovima, preuzimanje jednim klikom |
| **Raspored** | preuzeti termini po danima, otkazivanje uz pravilo od 48 sati, dežurstvo |
| **Posao u tijeku** | 4 fotografije pri ulasku, prijava zatečene štete, popis zadataka, 4 fotografije pri izlasku. Posao se može završiti tek kad su sve fotografije snimljene |
| **Zarada** | mjesečni zbroj, Top 5 ljestvica, dežurstva, popis očišćenih apartmana |
| **Profil** | ocjene kvalitete i pouzdanosti, kvartovi, dežurstvo subotom, pravila |

<p align="center">
  <img src="docs/slike/cistacica-racunalo.jpg" alt="Aplikacija za čistačice na računalu" width="100%">
  <br><sub>Web verzija aplikacije za čistačice</sub>
</p>

### Aplikacija za vlasnike

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/slike/vlasnik-pregled.jpg" alt="Pregled dana"></td>
    <td width="50%" valign="top"><img src="docs/slike/vlasnik-prije-poslije.jpg" alt="Prije i poslije"></td>
  </tr>
  <tr>
    <td align="center"><sub>Pregled dana s čišćenjem uživo</sub></td>
    <td align="center"><sub>Usporedba fotografija prije i poslije</sub></td>
  </tr>
</table>

| Modul | Funkcionalnost |
|---|---|
| **Pregled** | današnje čišćenje uživo, korak po korak, i sljedeća čišćenja |
| **Čišćenja** | nadolazeća i završena čišćenja, ocjenjivanje |
| **Detalj čišćenja** | usporedba prije i poslije povlačenjem po fotografiji, za svaku prostoriju |
| **Apartmani** | povezani kalendari (Booking, Airbnb), način ulaska, dodatne usluge |
| **Obračun** | mjesečni pregled čišćenja i podaci za plaćanje |

<p align="center">
  <img src="docs/slike/vlasnik-mobitel-okvir.jpg" alt="Aplikacija za vlasnike u okviru mobitela" width="100%">
  <br><sub>Mobilna verzija aplikacije za vlasnike</sub>
</p>

### Nadzorna ploča za operativu

<p align="center">
  <img src="docs/slike/admin-pregled.png" alt="Nadzorna ploča" width="100%">
</p>

| Modul | Funkcionalnost |
|---|---|
| **Pregled** | poslovi danas i sutra, istaknuti nepokriveni termini s dodjelom čistačice, pokrivenost subote, nove prijave, zadnji otkazi, Top 5 |
| **Raspored** | tjedni prikaz svih čišćenja |
| **Čistačice** | ocjene, dežurstva, profili i prijave novih čistačica |
| **Apartmani** | apartmani, vlasnici i cijene |
| **Obračuni** | računi vlasnicima i isplate čistačicama |

<br>

## Poslovna pravila

Prototipovi i predstavljačka stranica temelje se na sljedećim pravilima:

| Područje | Pravilo |
|---|---|
| **Cijena čišćenja** | od 60 € po čišćenju za manji apartman. Cijena ovisi o veličini apartmana |
| **Naplata** | jednom mjesečno, prema jednom preglednom obračunu |
| **Dokumentacija** | fotografije pri ulasku i izlasku za svako čišćenje, vidljive vlasniku |
| **Ocjenjivanje** | vlasnik ocjenjuje svako čišćenje |
| **Isplata čistačicama** | po očišćenom apartmanu, a ne po satu, preko studentskog ugovora |
| **Otkazivanje** | bez posljedica do 48 sati prije termina. Kasniji otkaz smanjuje ocjenu pouzdanosti |
| **Ocjene čistačica** | kvaliteta i pouzdanost. Bolje ocijenjene čistačice prve vide nove poslove |
| **Nagrada Top 5** | pet najbolje ocijenjenih čistačica svaki mjesec dobiva 50 € |
| **Dežurstvo** | simbolična naknada za dežurstvo, puna naknada kad dežurna čistačica uskoči |
| **Odgovornost** | zatečena šteta prijavljuje se fotografijom pri ulasku. Štetu koju prouzroči snosi čistačica |

<br>

## Arhitektura

Projekt je namjerno jednostavan: **statički HTML, CSS i JavaScript, bez frameworka i bez pozadinskog sustava**. Sve se otvara izravno u pregledniku. Prototipovi se objavljuju kao samostalne HTML datoteke koje se mogu poslati i kao privitak.

| Sloj | Tehnologija |
|---|---|
| Sučelje | HTML5, CSS (custom properties, grid, container queries), vanilla JavaScript |
| Tipografija | Fraunces i Manrope (Google Fonts) |
| Ikone i ilustracije | vlastiti SVG sprite, ilustracije prostorija crtane u kodu |
| Slaganje prototipova | Node.js skripta [`prototip-izvor/build.js`](prototip-izvor/build.js), bez dodatnih paketa |
| Hosting | Netlify (statički hosting, HTTPS) |
| Izvorni kod | GitHub, privatni repozitorij |

```mermaid
flowchart LR
    subgraph izvor["prototip-izvor/"]
        A["base.css · base.js · icons.svg"]
        B["src/*.html"]
        C["okvir.html"]
    end
    A --> D{{"build.js"}}
    B --> D
    C --> D
    D --> E["prototip/cistacica.html<br>prototip/vlasnik.html<br>prototip/admin.html"]
    D --> F["prototip/vlasnik-mobitel.html<br>prototip/admin-mobitel.html"]
    B -. "prijašnja verzija" .-> G["prototip/cistacica-mobitel.html"]
    E & F & G --> H(("Netlify"))
```

<details>
<summary><b>Struktura repozitorija</b></summary>
<br>

```
.
├── index.html                 predstavljačka stranica
├── privatnost.html            pravila privatnosti
├── css/style.css              stilovi predstavljačke stranice
├── js/main.js                 izbornik, česta pitanja, animacije, obrazac
├── prototip/                  složeni prototipovi (objavljuju se)
│   ├── cistacica.html         ·  web
│   ├── cistacica-mobitel.html ·  mobitel
│   ├── vlasnik.html           ·  web
│   ├── vlasnik-mobitel.html   ·  mobitel
│   ├── admin.html             ·  web
│   └── admin-mobitel.html     ·  mobitel
├── prototip-izvor/            izvorni kod prototipova
│   ├── base.css               zajednički dizajn sustav
│   ├── base.js                zajedničke funkcije
│   ├── icons.svg              ikone
│   ├── okvir.html             okvir mobitela
│   ├── build.js               skripta za slaganje
│   └── src/                   po jedna datoteka za svaku aplikaciju
├── docs/                      slike za dokumentaciju
├── UPUTE.md                   upute za objavu i slanje
└── README.md
```

</details>

<br>

## Dizajn sustav

Vizualni identitet temelji se na jadranskom ugođaju: duboka morska plava, pijesak i kamen, uz maslinasti naglasak.

<p align="center">
  <img src="docs/paleta.svg" alt="Paleta boja" width="100%">
</p>

| Element | Odluka |
|---|---|
| **Naslovi** | Fraunces, serif, 500–600 |
| **Tekst** | Manrope, 400–800 |
| **Glavni gumbi** | duboka morska plava s bijelim tekstom, radi dovoljnog kontrasta |
| **Naglasci** | maslina za oznake i potvrde, terakota isključivo za upozorenja |
| **Oblici** | zaobljene kartice (20–28 px), mekane sjene, tanki rubovi boje kamena |
| **Ikone** | jedan linijski stil, bez emojija i bez fotografija ljudi |
| **Responzivnost** | od 360 do 1920 px, s rasporedom posebno prilagođenim mobitelu |
| **Pristupačnost** | animacije se isključuju uz `prefers-reduced-motion`, a polja obrasca imaju 16 px pa iOS ne zumira |

<br>

## Razvoj i objava

### Lokalno pokretanje

Nije potrebna nikakva instalacija. Dovoljno je otvoriti `index.html` ili bilo koju datoteku iz mape `prototip/`. Za pregled na mobitelu unutar iste Wi-Fi mreže pokreni:

```bash
ruby -run -e httpd . -p 8000
```

Zatim na mobitelu otvori `http://<IP-adresa-računala>:8000`.

### Izmjene prototipova

Datoteke u `prototip/` su složene, pa se ne uređuju izravno. Izmjene se rade u `prototip-izvor/`, a zatim se pokreće (potreban je [Node.js](https://nodejs.org)):

```bash
node prototip-izvor/build.js
```

Mobilne verzije za vlasnika i admina slažu se iz istog izvornog koda kao web verzije, pa se izmjena automatski prenosi u obje. `cistacica-mobitel.html` je prijašnja verzija aplikacije za čistačice i ima zaseban izvorni kod.

### Objava

Stranica je objavljena na Netlifyju, na projektu [`cisto-app`](https://app.netlify.com/projects/cisto-app). Objavljuju se samo `index.html`, `privatnost.html`, `css/`, `js/` i `prototip/`, dok izvorni kod i dokumentacija ostaju privatni. Netlify se ne osvježava automatski nakon promjena na GitHubu: nova verzija objavljuje se ručno, u odjeljku **Deploys**. Detaljni koraci su u [UPUTE.md](UPUTE.md).

<br>

## Prije pilota

Otvorene stavke prije puštanja usluge u rad:

- [ ] Upisati cijene za veće apartmane i dodatne usluge, oznaka `[CIJENA]`
- [ ] Upisati naknadu za dežurstvo, oznaka `[IZNOS]`
- [ ] Upisati podatke za plaćanje: `[NAZIV]`, `[IBAN]`, `[POZIV NA BROJ]` i `[ROK]`
- [ ] Upisati kontakt e-mail, oznaka `[VAŠ E-MAIL]`
- [ ] Napisati pravila privatnosti, oznaka `[TEKST]` u `privatnost.html`
- [ ] Povezati obrazac za prijavu s primanjem poruka. Obrazac zasad ne šalje podatke
- [ ] Zaštititi nadzornu ploču prijavom. Prototip nema lozinku

<br>

---

<p align="center">
  <img src="https://img.shields.io/badge/%C4%8Disto.app-Split-0E2A3B?style=flat-square" alt="čisto.app · Split">
  <br><br>
  <sub>© 2027 čisto.app · Split. Sva prava pridržana.<br>Povjerljivo: ovaj repozitorij i njegov sadržaj namijenjeni su isključivo internoj upotrebi.</sub>
</p>
