# čisto.app: upute za stranicu

Stranica je obična statička web stranica: tri datoteke i dvije mape, bez instalacije i bez baze podataka.

```
app new/
├── index.html        ← cijela stranica
├── privatnost.html   ← "Pravila privatnosti" (zasad prazna)
├── css/style.css     ← izgled (boje, fontovi, raspored)
└── js/main.js        ← izbornik, pitanja, obrazac
```

## 1. Otvaranje na računalu

1. Otvori mapu **app new** na radnoj površini.
2. Dvoklikni **index.html**. Stranica se otvara u pregledniku (Safari, Chrome…).

To je sve. Za fontove treba internet; bez njega stranica radi, samo s običnim fontom.

## 2. Gdje upisati podatke koji nedostaju

Na stranici su vidljiva mjesta za upis u uglatim zagradama:

- `[CIJENA]`: cijene za veće apartmane, pranje posteljine i potrošni materijal
- `[VAŠ E-MAIL]`: e-mail adresa (kontakt i podnožje)
- `[TEKST]`: tekst pravila privatnosti (u `privatnost.html`)

Otvori `index.html` u bilo kojem uređivaču teksta (npr. TextEdit u načinu "Običan tekst" ili besplatni Visual Studio Code), potraži (Cmd+F) npr. `[CIJENA]` i zamijeni cijeli `<span class="ph">[CIJENA]</span>` svojim tekstom, npr. `75 €`.

## 3. Objava na internetu (besplatno)

### Najlakše: Netlify Drop (bez računa za prvu probu)
1. Otvori **https://app.netlify.com/drop** u pregledniku.
2. Povuci cijelu mapu **app new** u okvir na stranici.
3. Za nekoliko sekundi dobiješ javni link oblika `https://nesto-nasumicno.netlify.app`.
4. Ako napraviš besplatan račun, link ostaje trajno, a možeš mu promijeniti ime ili kasnije spojiti domenu **čisto.app**.

Kad nešto promijeniš, u Netlifyju otvori svoju stranicu → **Deploys** → ponovno povuci mapu.

### Alternativa: Vercel
1. Napravi besplatan račun na **https://vercel.com**.
2. Najjednostavnije je mapu staviti na GitHub i u Vercelu kliknuti **Add New → Project** i odabrati je. Vercel sam prepoznaje statičku stranicu i ništa ne treba podešavati.

Za nekoga tko nije programer Netlify Drop je jednostavniji.

### Vlastita domena čisto.app
Domena sa slovom "č" tehnički se zapisuje u posebnom obliku koji počinje s `xn--` (tzv. punycode); registrar će ti ga pokazati. Kad je kupiš kod registrara, u Netlifyju idi na **Domain management → Add a domain** i slijedi upute. Netlify sam postavlja HTTPS, što je za `.app` domene obavezno.

## 4. Kako je pogledati na mobitelu

**Najlakše:** objavi stranicu na Netlify (korak 3) i otvori dobiveni link na mobitelu.

**Bez objave, na kućnom Wi-Fiju:**
1. Mac i mobitel moraju biti na istoj Wi-Fi mreži.
2. Na Macu otvori aplikaciju **Terminal** i upiši (pa pritisni Enter):
   ```
   cd ~/Desktop/"app new" && ruby -run -e httpd . -p 8000
   ```
   (Ruby je već ugrađen u macOS. Ako se pojavi prozor koji traži instalaciju alata za razvojne programere, slobodno ga odbij i koristi Netlify link.)
3. Saznaj IP adresu Maca: **Postavke sustava → Wi-Fi → Detalji** (nešto poput `192.168.1.23`).
4. Na mobitelu u pregledniku upiši `http://192.168.1.23:8000` (sa svojom adresom).
5. Kad završiš, u Terminalu pritisni **Ctrl+C**.

## 5. Prototipovi aplikacije (šest zasebnih stranica)

U mapi **prototip** su tri aplikacije koje se mogu klikati i koje pokazuju kako bi aplikacija izgledala u radu. Svaka postoji u dvije verzije:

- **web stranica** (`cistacica.html`, `vlasnik.html`, `admin.html`): na računalu je preko cijelog ekrana, s izbornikom sa strane;
- **mobitel u okviru** (`cistacica-mobitel.html`, `vlasnik-mobitel.html`, `admin-mobitel.html`): na računalu je lijevo kratki opis, a desno aplikacija u okviru mobitela.

Na mobitelu obje verzije izgledaju jednako, preko cijelog ekrana.

| Datoteka | Za koga | Što se može isprobati |
|---|---|---|
| `prototip/cistacica.html` i `cistacica-mobitel.html` | čistačice | slobodni poslovi po kvartovima i „Uzimam“, raspored i otkaz (pravilo 48 h), posao u tijeku s fotografijama pri ulasku/izlasku, checklistom i prijavom štete, zarada i Top 5, profil i kvartovi |
| `prototip/vlasnik.html` i `vlasnik-mobitel.html` | vlasnike apartmana | pregled dana s čišćenjem uživo, popis čišćenja, fotografije prije/poslije (povlačenjem), ocjenjivanje, apartmani i dodatne usluge, mjesečni obračun |
| `prototip/admin.html` i `admin-mobitel.html` | tebe (admin) | nadzorna ploča: danas/sutra, nepokriveni termini i „Dodijeli“, tjedni raspored, čistačice i prijave, apartmani, obračuni |

**Svaka datoteka radi sama za sebe.** Sve (dizajn, ikone, logika) je unutra, pa je možeš poslati kao privitak (e-mail, WhatsApp) ili samo otvoriti dvoklikom.

**Slanje linkom:** stranica je objavljena na **https://cisto-app.netlify.app**, a prototipovi su na adresama:
- `https://cisto-app.netlify.app/prototip/cistacica.html` i `.../prototip/cistacica-mobitel.html`
- `https://cisto-app.netlify.app/prototip/vlasnik.html` i `.../prototip/vlasnik-mobitel.html`
- `https://cisto-app.netlify.app/prototip/admin.html` i `.../prototip/admin-mobitel.html`

Svakome pošalji samo onaj link koji ga se tiče. Prototipovi nisu povezani s glavnom stranicom ni međusobno, a tražilicama je rečeno da ih ne prikazuju (noindex).

Važno:
- **Admin stranica nema lozinku.** Tko ima link, može je otvoriti. Zasad to nije problem jer su svi podaci izmišljeni, ali u pravoj aplikaciji admin mora imati prijavu.
- Promjene (uzet posao, ocjena, dodijeljena čistačica…) traju dok je stranica otvorena. Osvježavanjem se sve vraća na početak, što je zgodno za ponovno pokazivanje.
- Prototipovi zamišljaju da je danas **petak, 9. srpnja 2027.**
- Mjesta za upis: `[CIJENA]` (veći apartmani i dodatne usluge), `[IZNOS]` (naknada za dežurstvo), `[NAZIV]`, `[IBAN]`, `[POZIV NA BROJ]` i `[ROK]` (podaci za plaćanje u obračunu vlasnika). Iznosi po poslu za čistačice (npr. 34 €) i sve ocjene su primjeri, ne stvarne tarife.

## Napomene
- Obrazac za kontakt zasad nikamo ne šalje podatke, samo prikazuje poruku zahvale. Kad budeš htio primati poruke, najlakše je uključiti **Netlify Forms** (besplatno, uz malu izmjenu obrasca).
- Podaci u prikazima aplikacije (imena, kvartovi, iznosi, ocjene) su izmišljeni i služe samo kao ilustracija.
