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
