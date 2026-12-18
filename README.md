# Smoki Live Draw Arena

Egy giveaway oldalt csinálok, olyasmi mint a nightbot, csak saját design kéne, nem csak sima alap valami. Az első kép (banner) csak design miatt van, a szöveg és a dátum sem jó rajta. A második kép a jelenlegi oldalam (Smoki Giveaway, BetFury chat participants): API (Token loaded from config.js, Test connection), Giveaway (Prize, Winners, Duration (min, max 350), Excluded usernames, Start / End now / Cancel), Status (CLOSED, time left, eligible entrants, Prize/Winners/Started/Last update, Search entrant), Draw (Draw winners, Copy winners), History. Ezek a funkciók maradjanak meg, a lényeg hogy egy szuper UI/UX-et kéne összerakni, háttérrel, gombokkal stb. Az oldal designja a kaszinónkat kéne hogy figyelembe vegye: https://betfury.ac/

Az elfogadott design irány ("Live Draw Arena"):

1. Hangulat és színek
- Alap: BetFury stílus, nagyon sötét kékes-fekete háttér, sárga-arany kiemelés (főgombok, nyeremény, győztesek).
- Smoki réteg: a bannerről a piros neon fény másodlagos színként: a „LIVE” állapotnál, a visszaszámlálásnál.
- Háttér: sötét, elmosott kaszinós jelenet (zsetonok, mikrofon), fölötte lassan mozgó arany és piros fényfoltok és apró szikrák. Legyen jelen, de ne vonja el a figyelmet.
- Betűk: vastag, kicsit dőlt display betű a címekhez, mint a „COMMUNITY STREAM” felirat a bannerен. A többi szöveg letisztult sans, pl. Inter vagy Manrope.

2. Elrendezés
- Fejléc: Smoki avatar keretben, „Smoki Giveaway × BetFury” logó, jobb oldalon élő státusz-jelvény (CLOSED / LIVE / DRAWING).
- Középen a fő kártya: nagy, kör alakú visszaszámláló, ami fogy, ahogy telik az idő. Mellette a nyeremény nagy arany számokkal, alatta a résztvevők száma, ami felpörögve nő, amikor valaki csatlakozik.
- Bal oldalt a beállítások: nyeremény, győztesek száma, időtartam, +/− léptetők és gyors gombok (5, 10, 30 perc). A kizárt felhasználók eltávolítható címkékként, nem sima szövegmezőben.
- Az API rész a jobb felső sarokba egy kis zöld vagy piros ponttá („Connected”), nem kell neki külön kártya.

3. A sorsolás (fő attrakció)
- Slot-tárcsa: a nevek tárcsákon pörögnek, és egyenként állnak meg a győzteseken. (Alternatíva: ládanyitós vízszintes csík arany jelölővel, CS:GO case opening stílus.)
- Győzelem: konfetti, arany fényvillanás, a győztesek kártyákon csúsznak be, pl. „#1 MoonRider 🏆”. A „Copy winners” gomb kattintásra rövid „Copied ✓” visszajelzést ad.

4. Gombok
- Lekerekítettek, kicsit kidomborodók, arany átmenettel és fénnyel, mint a dátumos felirat a banneren. Rámutatáskor erősebben világítanak, kattintáskor kicsit „besüllyednek”.
- Mindig csak az aktív lépés gombja világít: Start → End → Draw. A többi halványan látszik.
- A Cancel piros keretes gomb, megerősítést kér.

5. Előzmények
Idővonal-kártyák: időpont, nyeremény-jelvény, résztvevők száma, a győztesek névcímkékként. Rákattintva lenyílik a teljes lista.

Az extrák (OBS overlay mód, !join sáv / élő hírfolyam, hangeffektek, billentyűparancsok) most nem kellenek.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9ca40995-e0f8-4935-9da8-e5c4c2e9062f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
