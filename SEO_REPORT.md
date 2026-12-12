# SEO pregled portfolija Brune Bilandžića

Stanje javne stranice provjereno je 2. prosinca 2026. Predviđena kanonska domena je `https://brunobilandzic.from.hr/`. Izmjene i provjere provedene su lokalno, bez deploymenta i `git push`.

## Početno stanje i nalazi

- Next.js 16 App Router statički izvozi odabir jezika (`/`), hrvatski i engleski profil te po tri studije slučaja na oba jezika. Oba layouta koriste zajednički `metadataBase`, a HTML, robots i sitemap koriste postojeće pravilo za produkcijsko indeksiranje. `hreflang` je već povezan između prijevoda, a `x-default` upućuje na odabir jezika za početne stranice i na hrvatsku verziju za projekte.
- Svih devet javnih URL-ova vraća `308` s domene bez `www` i zatim `200` s domene `www`. Svih devet odgovora s korisničkim agentom `Googlebot` sadrži `index, follow` i canonical na domeni bez `www`. U tim odgovorima nije pronađen `X-Robots-Tag`. Canonical, `hreflang` i sitemap time upućuju na adresu koja preusmjerava u suprotnom smjeru. [Google o kanonskim URL-ovima](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- Produkcijski `robots.txt` dopušta dohvat i navodi `sitemap.xml`. Sitemap se dohvaća nakon preusmjeravanja i sadrži devet URL-ova. `/en` se na krajnjem hostu normalizira na `/en/`, dok `/en/index.html` i nepostojeći `/en/projects/make-suggestions/` vraćaju `404`. Zaštićena `vercel.app` adresa projekta vraća `302` prema prijavi i `X-Robots-Tag: noindex`.
- Google Search Console verifikacija, obrada sitemapa i prihvaćeni zahtjev za indeksiranje navedeni su u zadatku. Javni HTTP test potvrđuje dostupnost HTML-a i direktive. Odabrani canonical i status pojedinačnih URL-ova u Googleovu indeksu provjeravaju se u Search Consoleu.
- Početni naslov na `/` sadržavao je samo ime, projekti su koristili isti generički predložak naslova, a sve rute istu sliku za dijeljenje. JSON-LD se svodio na `Person` na jezičnim profilima i zapis o izvornom kodu na studijama slučaja.
- Opisi projekata sadržavali su svrhu, tehnologije i funkcionalnosti. Nedostajao je zaseban opis autorova doprinosa, a VegMe nije imao odlomak o problemu. Make Suggestions postoji kao javni repozitorij izvan trenutačnog portfolija. [Make Suggestions](https://github.com/brunobilandzic/make_suggestions)
- Produkcijski link za Instrukcije iz fizike vratio je `404`. Izvorni link za Vučnu službu preusmjerava na Vučnu službu Deva. Na službenoj stranici Pogon Studija potvrđene su nove adrese za oba projekta. [Pogon Studio](https://www.pogonstudio.hr/)
- Next.js je izvozio neoptimizirane `<Image>` elemente. Projektne stranice i mobilne kartice koristile su iste snimke širine 1440 px, a galerija je za pregled učitavala originalne JPEG-ove. Oba Geist fonta bila su predučitana i na odabiru jezika, koji koristi samo Geist Sans.

## Implementirana poboljšanja

- Svaka ruta ima vlastiti naslov i opis na jeziku sadržaja. Isti se tekst koristi u Open Graphu i Twitter karticama. Profil koristi `og:type=profile`, a svaka studija dobiva vlastitu sliku od 1200 × 630 px izrađenu iz postojeće snimke demonstracijske aplikacije. Lokalizirani `og:image:alt` i `twitter:image:alt` opisuju prikaz. Favicon je dostupan kao PNG od 64 × 64 px na postojećoj adresi `/icon.png`. [Googleove smjernice za favicon](https://developers.google.com/search/docs/appearance/favicon-in-search)
- `WebSite` opisuje cijeli portfolio na `/`. `ProfilePage` na `/hr/` i `/en/` upućuje na isti `Person` s javnim GitHub profilom, obrazovanjem, lokacijom i tehnologijama iz portfolija. `Bruno Bilandzic` odgovara imenu na GitHubu i zapisan je kao `alternateName`. Naziv osobe s dijakriticima ostaje dio vidljivog sadržaja. [GitHub profil](https://github.com/brunobilandzic) · [Googleova dokumentacija za profilne stranice](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- Studije slučaja povezuju `WebPage`, `SoftwareApplication`, `SoftwareSourceCode` i `BreadcrumbList`. Navigacija prati postojeći put od odjeljka projekata do studije. Podaci opisuju stvarne aplikacije i njihove funkcionalnosti. Poseban Googleov rezultat za softverske aplikacije zahtijeva podatke o ponudi i recenzijama, kojih ove studije nemaju. [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) · [Googleovi zahtjevi za rezultate softverskih aplikacija](https://developers.google.com/search/docs/appearance/structured-data/software-app)
- Lokalizirani uvod povezuje Split, magisterij računarstva, full-stack razvoj, React i Next.js s vidljivim sadržajem. Dopunjeni su problem kod VegMea i vlastiti doprinos za FVTracker, SpomenarApp i VegMe. Javni GitHub i demo linkovi prikazani su u svakoj pripadnoj studiji. [FVTracker](https://github.com/brunobilandzic/fvtracker) · [SpomenarApp](https://github.com/brunobilandzic/spomenarapp) · [VegMe](https://github.com/brunobilandzic/vegme)
- Naslov Pogon Studija vodi na službeno web-mjesto. Oba demo linka vode izravno na potvrđene adrese. LinkedIn poveznica nije potvrđena na postojećem portfoliju, javnom GitHub profilu ni Pogon Studiju pa nije dodana u `sameAs`. [Vučna služba Deva](https://vucna-sluzba-deva.vercel.app/) · [Instrukcije iz fizike](https://instrukcije-iz-fizike.vercel.app/)
- Prvi screenshot studije ima visok prioritet. `srcset` omogućuje odabir WebP slike širine 720 ili 1440 px prema prikazu i gustoći piksela. Slike u karticama, certifikati i studijski prikazi koriste odgođeno učitavanje i deklarirane dimenzije. Galerija učitava WebP preglede i zadržava poveznice na originalne JPG-ove. Povezane sličice Pogon Studija smanjene su na 264 × 165 px.
- Interaktivne komponente dobivaju samo trenutni prijevod i svoje podatke sa servera. Uklonjen je klijentski `next/image` s ruta koje koriste unaprijed pripremljene slike za statički izvoz. Geist Sans se predučitava kao lokalni varijabilni font. Geist Mono učitava se na jezičnim rutama kad ga stilovi koriste u navigaciji i oznakama.

## Meta podaci po URL-u

Canonical i `og:url` za svaki redak odgovaraju domeni `https://brunobilandzic.from.hr` i navedenoj putanji. `twitter:card` ima vrijednost `summary_large_image` na svakoj ruti. Slike se dohvaćaju s iste produkcijske domene.

| Putanja | Jezik | Title | Meta description | Slika |
| --- | --- | --- | --- | --- |
| `/` | HR | Bruno Bilandžić \| Portfolio | Osobni portfolio Brune Bilandžića iz Splita. Projekti web aplikacija, obrazovanje i Pogon Studio na hrvatskom i engleskom. | `/social.png` |
| `/hr/` | HR | Bruno Bilandžić \| Web Developer i magistar računarstva | Magistar računarstva iz Splita s fokusom na razvoj web aplikacija. Istražite moje projekte u Reactu i Next.js-u, obrazovanje i Pogon Studio. | `/social.png` |
| `/en/` | EN | Bruno Bilandžić \| Full-Stack Developer in Split | Full-stack developer in Split, Croatia, with a master’s degree in computing. Explore my React and Next.js projects, education and work at Pogon Studio. | `/social.png` |
| `/hr/projects/fvtracker/` | HR | FVTracker \| Aplikacija za proizvodnju voća i povrća | FVTracker je moj diplomski rad u Next.js-u, Reactu i MongoDB-u za upravljanje uzgojem, proizvodnjom i skladištenjem voća i povrća. | `/social/fvtracker.jpg` |
| `/en/projects/fvtracker/` | EN | FVTracker \| Fruit and Vegetable Production Software | Explore FVTracker, my master’s thesis built with Next.js, React and MongoDB to manage fruit and vegetable cultivation, production and warehousing. | `/social/fvtracker.jpg` |
| `/hr/projects/spomenarapp/` | HR | SpomenarApp \| Digitalni spomenar u Reactu | SpomenarApp je moj završni rad na FESB-u. U aplikaciji izrađenoj u Reactu i Expressu možeš sastaviti, pregledavati i ispunjavati zbirke pitanja. | `/social/spomenarapp.jpg` |
| `/en/projects/spomenarapp/` | EN | SpomenarApp \| Create and Answer Question Collections | SpomenarApp brings the traditional spomenar online. See how I built question collections and answers for my undergraduate thesis with React and Express. | `/social/spomenarapp.jpg` |
| `/hr/projects/vegme/` | HR | VegMe \| Web aplikacija za tjedno naručivanje jela | VegMe je aplikacija za tjedno naručivanje jela izrađena u Reactu i Node.js-u. Pregledaj ogledni jelovnik i profile kuhara te isprobaj košaricu. | `/social/vegme.jpg` |
| `/en/projects/vegme/` | EN | VegMe \| Weekly Meal Ordering Web App | Explore VegMe, a React and Node.js web app for weekly meal ordering. Try the sample menu, cook profiles and cart in the public demo. | `/social/vegme.jpg` |

## Promijenjene datoteke

| Datoteke | Promjena |
| --- | --- |
| `src/lib/seo.js`, `src/lib/structured-data.js` | Generiranje lokaliziranih metapodataka i JSON-LD grafova |
| `src/content/site.js`, `src/content/projects.js` | Profil, opisi, doprinosi, veze na projekte i deklaracije slikovnih datoteka |
| `src/app/(entry)/page.js`, `src/app/(localized)/[locale]/page.js`, `src/app/(localized)/[locale]/projects/[slug]/page.js` | Primjena metapodataka i JSON-LD-a, sadržaj i poveznice |
| `src/app/(localized)/[locale]/layout.js`, `src/components/document.js`, `src/app/globals.css` | Učitavanje pisama po rutama, deklaracija favicona i stil poveznice na studio |
| `src/components/project.js`, `src/components/certificates.js`, `src/components/contact.js` | Responzivne slike i ograničavanje podataka u klijentskim komponentama |
| `public/projects/*-demo-720.webp`, `public/certificates/*-preview.webp`, `public/studio/*.webp`, `public/social/{fvtracker,spomenarapp,vegme}.jpg` | Mobilne snimke, manji pregledi certifikata i studija te slike za dijeljenje |
| `README.md`, `SEO_REPORT.md` | Održavanje metapodataka i slika te ovaj pregled |

## Rezultati provjera

- `npm run lint`, produkcijski i preview `npm run build` te `git diff --check` prošli su. `npm run test --if-present` potvrdio je da projekt nema definiranu zasebnu testnu skriptu.
- Na svih devet izvezenih HTML stranica provjereni su jedinstveni `title` i `description`, `html lang`, canonical, `hreflang` (`hr`, `en`, `x-default`), Open Graph, Twitter, favicon, jedan `main`, jedan `h1` i redoslijed podnaslova. Meta podaci i jezične alternative provjereni su u `<head>`. Provjerene su interne poveznice, sidra, slikovne datoteke i JSON-LD veze. Projektne slike imaju lokalizirani alternativni tekst. Studijske sličice imaju prazan `alt` jer je ime projekta dio iste poveznice.
- Izvoz s `VERCEL_ENV=production` i `VERCEL_TARGET_ENV=production` generirao je `index, follow` i sitemap s točno devet URL-ova, s alternativama koje odgovaraju HTML-u. Izvoz za preview generirao je `noindex, nofollow` i prazan sitemap čak uz `SITE_INDEXABLE=true`. `robots.txt` ne oglašava preview sitemap. Generirani `404.html` ima robots `noindex`.
- Javni GitHub profil, poveznice na repozitorije i demo verzije FVTrackera, SpomenarAppa i VegMea vratili su `200`. Potvrđene su nove adrese oba studijska projekta i službena adresa Pogon Studija.

## Mobilne performanse

Stari i novi produkcijski izvoz mjereni su u lokalnom Chromeu na 390 × 844 px uz gustoću 2×, usporenje procesora 4×, latenciju 150 ms, preuzimanje 1,6 Mbit/s i isključenu predmemoriju. LCP je medijan triju učitavanja. CLS je najveća vrijednost u tim učitavanjima. Veličina JavaScripta je zbroj početnih `.js` datoteka pojedinačno komprimiranih gzipom.

| Ruta | LCP prije → poslije | CLS prije → poslije | Početni JS gzip prije → poslije |
| --- | ---: | ---: | ---: |
| `/` | 1.172 → 996 ms | 0,00045 → 0,00045 | 171,0 → 170,9 KiB |
| `/hr/` | 1.492 → 1.100 ms | 0,00008 → 0,00008 | 180,1 → 172,4 KiB |
| `/en/projects/vegme/` | 1.488 → 1.168 ms | 0 → 0 | 176,7 → 170,9 KiB |

- Odabir jezika u Chromeu učitava jednu font datoteku umjesto dvije i izbjegava 69,5 KiB za Geist Mono. U projektu VegMe stvarno je odabrana slika od 720 px, čija je veličina pala s 98,7 na 27,5 KiB. Prvi pregled certifikata smanjen je s 345,6 na 100,6 KiB, a oba studijska prikaza zajedno s 96,0 na 11,1 KiB.
- Na izmjerenim rutama sadržaj je stao u širinu od 390 px. U mobilnom Chromeu potvrđeni su pomak naprijed i natrag u galeriji te uspješan tijek obrasca sa simuliranim FormSubmit odgovorom, bez slanja poruke.
- PageSpeed Insights API vratio je `429`. Terenske vrijednosti INP-a, LCP-a i CLS-a ostaju neprovjerene. Laboratorijski rezultati i funkcionalne provjere opisuju lokalni izvoz. [Mjerenje Web Vitalsa](https://web.dev/articles/vitals-measurement-getting-started)

## Preostale preporuke i ručna konfiguracija

1. U **Vercel → Project → Settings → Domains** spojiti `brunobilandzic.from.hr` izravno na Production pa postaviti `308` s `www.brunobilandzic.from.hr` na domenu bez `www`, uz očuvanje putanje i parametara. Provjeriti da kanonske stranice, `robots.txt` i `sitemap.xml` izravno vraćaju `200`. [Vercel upute](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting)
2. Za produkcijske buildove provjeriti da Vercel izlaže sistemske varijable. Ako su isključene, `SITE_INDEXABLE=true` postaviti samo u Production. Preview zadržava zaštitu i zaseban URL. [Vercel sistemske varijable](https://vercel.com/docs/environment-variables/system-environment-variables)
3. Nakon objave provjeriti u Search Consoleu Googleov odabrani canonical za `/`, `/hr/`, `/en/` i barem jednu projektnu rutu. Po potrebi ponovno predati isti sitemap s domene bez `www`. Provjeriti `ProfilePage` i `BreadcrumbList` u Rich Results Testu te generirane slike za dijeljenje na javnim adresama. Ažurirati staru adresu `vercel.app` u polju Website GitHub repozitorija na kanonsku domenu.
4. Pratiti mobilne Core Web Vitals u Search Consoleu ili CrUX-u kad postoji uzorak stvarnih posjeta. Terenske rezultate tumačiti na 75. percentilu. [Web Vitals](https://web.dev/articles/vitals)
