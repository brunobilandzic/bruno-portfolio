# Promjene

## Responzivnost

- Zaglavlje dopušta prelamanje imena, odabira jezika i navigacije. Na vrlo uskim prikazima navigacija je raspoređena u dva stupca. Zaglavlje se pomiče sa stranicom kada bi na uskom ili niskom zaslonu zauzelo previše prostora, a razmak za skok na sekciju prilagođen je tom rasporedu.
- Hero stupac može se suziti zajedno sa zaslonom. Naslov i razmaci prilagođavaju se užem prikazu, a gumbi na vrlo uskim zaslonima zauzimaju po jedan red.
- Širina portreta i atribut `sizes` koriste istu vrijednost na mobilnim zaslonima, pa preglednik može odabrati odgovarajuću WebP varijantu.
- Donje sekcije koriste stupce koji se mogu suziti. Dugi tekst, oznake repozitorija, kontrole certifikata i poveznice studija mogu se prelomiti unutar raspoložive širine.

## Provjera

- Produkcijski build i lint prošli su.
- Chrome je provjeren na širinama od 144 do 1440 CSS piksela, uključujući prikaz pri 144 CSS piksela i gustoći 2× te simulirano povećanje teksta na 200% pri širinama od 320 i 390 piksela. U tim provjerama stranica se nije vodoravno širila, a navigacija, gumbi i portret ostali su unutar okvira prikaza.

## Commit message

`Fix layout overflow on narrow screens`

## 2026-12-12 — Osvježeni projekti Pogon Studija

- Pogon Studio vodi izravno na `pogonstudio.hr`, a Vučna služba Deva na službenu domenu `vucnasluzbadeva.hr`. Prikazan je puni naziv Vučne službe Deva. Naziv demonstracijske stranice usklađen je s javnim izdanjem i lokaliziran kao „Instrukcije iz fizike” i „Physics Tutoring”.
- Zamijenjene su dvije sličice od 264 × 165 px s prikazima aktualnih stranica. Deva prikazuje vozilo i novi slogan, a Fizika prikazuje kalkulator gravitacije i ponudu za osnovnu i srednju školu. Dodane su naslovne snimke od 960 × 600 px za Pogon Studio, Devu i Fiziku.
- `npm run studio:refresh` iz javnih naslovnica generira WebP snimke. Čita iste adrese kao naslovnica portfolija, koristi Playwright i Sharp iz lokalnog Pogon Studija i zapisuje promijenjene datoteke nakon uspješnog snimanja. Opis naredbe i uvjeti za pokretanje dodani su u `README.md`.
- Ponovljeno snimanje preskočilo je svih pet identičnih datoteka. Lint i produkcijski statički build prošli su. Provjereni su hrvatski i engleski prikaz u izvezenom HTML-u, svih šest detaljnih stranica, sitemap i izvezene naslovne slike. Demo poveznice FVTrackera, SpomenarAppa i VegMea vratile su HTTP 200.

**Poruka za commit**

```text
refresh studio project previews
```

## 2026-12-12 — Jasnija poruka pri osvježavanju slika

- Nakon uspješnog snimanja identičnih slika naredba `npm run studio:refresh` sada ispisuje `up to date` i broj provjerenih slika. Kad se sadržaj promijeni, ispisuje broj ažuriranih slika.

**Poruka za commit**

```text
clarify studio refresh status
```

## 2026-12-12 — Responzivne snimke projekata Pogon Studija

- Odjeljak Studio prikazuje veće snimke stvarnih naslovnica Vučne službe Deva i Instrukcija iz fizike. Kartice su u dva stupca na širem zaslonu, a u jednom stupcu na uskom. Naslov i snimka vode na isti javni projekt.
- Na uskim zaslonima element `picture` odabire posebnu snimku mobilnog sučelja. Deva prikazuje mobilnu navigaciju, gumbe za poziv i WhatsApp te vozilo za vuču. Fizika prikazuje mobilnu navigaciju, okomito složene akcije i početak kalkulatora gravitacije. Snimke imaju opise na hrvatskom i engleskom.
- `npm run studio:refresh` za oba projekta generira desktop slike širine 480 i 960 px te mobilnu sliku širine 780 px snimljenu pri 390 × 844 CSS piksela s emuliranim dodirom. Upute su ažurirane u `README.md`.
- Lint i produkcijski statički build prošli su. Chrome je u hrvatskom i engleskom izvozu pri širinama od 144 do 1440 px potvrdio odabir odgovarajuće snimke, omjer i raspored kartica te poveznice. Prikaz je provjeren s isključenim JavaScriptom i bez vodoravnog prelijevanja.

**Poruka za commit**

```text
show responsive studio screenshots
```

## 2026-12-12 — Engleski naziv kartice Vučne službe Deva

- Engleska kartica u odjeljku Studio koristi naziv „Deva Towing Service”. Hrvatska kartica koristi „Vučna služba Deva”.

**Poruka za commit**

```text
translate deva project title
```

## 2026-12-12 — Usklađen naziv projekta Instrukcije iz fizike

- Studio kartica prikazuje „Instrukcije iz fizike” na hrvatskom i „Physics Tutoring” na engleskom. Dodatni naziv uklonjen je iz kartice, podataka projekta i dokumentacije.
- Tri WebP snimke preimenovane su prema nazivu projekta. Kartica i naredba `npm run studio:refresh` koriste nove putanje.
- Lint i produkcijski statički build prošli su. Provjereni su oba naslova te putanje i datoteke svih triju snimki u izvozu.

**Poruka za commit**

```text
remove obsolete physics project alias
```
