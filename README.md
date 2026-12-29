# jonb.be

Het TV-menu van jonb.be. De spellen zelf staan in hun eigen repo en draaien onder hetzelfde adres:

| Kaart | Spel | Repo | Adres |
|---|---|---|---|
| Music | Draaitafel | `jonfreak89/hitster` | `/hitster/` |
| Quiz | Game Night | `jonfreak89/GN` | `/GN/tv.html` |
| Escape | Tijdscheur | deze repo, map `escape/` | `/escape/` |

## Bestanden

- `index.html`: het menu op de TV (kaarten, QR-code "Speel mee", wie er binnen is).
- `join/index.html`: het wachtscherm op de telefoon. Eén keer naam, poppetje en kleur kiezen; daarna volgt de telefoon de TV naar elk spel.
- `jonb.js`: het gedeelde stukje (TV-menu met afstandsbediening, overgang, kamer, profiel, volgen). Dezelfde kopie staat in `hitster/jonb.js` en `GN/js/jonb.js`. Pas je het aan, kopieer het dan naar alle drie.
- `escape/`: het spel Tijdscheur (escaperoom op TV en telefoons).
  - `js/game.js`: de kamer zelf. Alle puzzels, aanwijzingen, hints en teksten van KLOK staan bovenin bij `STAGES`. Een nieuwe kamer of puzzel maak je daar.
  - `js/tv.js` en `index.html`: het TV-scherm. `js/play.js` en `play.html`: de telefoon. `js/net.js`: de verbinding (uit Game Night). `css/escape.css`: de vormgeving.
  - Testen in één browser: open `/escape/?local=1` en in andere tabbladen `/escape/play.html?c=CODE&local=1`.
- `CNAME`: het domein jonb.be.

## Intro, geluid en muziek

- De intro en het menu staan helemaal in `index.html` en wachten op niets van buiten: letters, `jonb.js` en de QR-code laden op de achtergrond. Eerste bezoek: 0,85 s intro; terug uit een spel: 0,2 s. Een toets tijdens de intro slaat hem over.
- Geluid en muziek worden ter plekke gemaakt met de Web Audio API (blok `SND` in `index.html`): geen geluidsbestanden, dus geen laadtijd en geen vertraging op een toets.
- Het muziekje is één lus van 4 maten (116 bpm) met drie sferen: Music (disco), Quiz (speels) en Escape (tikkende klok). De sfeer volgt de gekozen kaart. Noten staan in `PROG`, `LEAD` en `play()`.
- Browsers laten pas geluid toe na de eerste toets of tik; tot dan staat onderaan een hint. Geluid uit/aan: de 🔊-knop rechtsboven (▲ vanaf Music of Quiz, dan OK) of toets M. De keuze wordt onthouden (`jonb_sound`).

## De telefoon voelt levend (JONB.feel)

Zit in `jonb.js`, dus in elk spel hetzelfde. `JONB.feel.on()` op de telefoonpagina en elke knop veert in, geeft een rimpel, een tikje geluid en (op Android) een korte tril. Een spel roept zelf de momenten aan: `ok()` (goed: confetti), `bad()` (fout: schudden), `turn()` (jouw beurt), `pick()` (antwoord binnen), `win()`, `hello()`, `toast(tekst)` en `enter(element)` voor een scherm dat binnenschuift. Geef `''` mee om geen tekstballon te tonen. Geluid en trillen kunnen uit op het wachtscherm (`/join/`); dat wordt onthouden (`jonb_feel`). iPhones kunnen niet trillen vanuit een website.

## Eén keer scannen

1. Het menu maakt per avond een kamercode van 4 letters en toont een QR-code naar `/join/?r=CODE`.
2. De TV meldt via gratis openbare berichtenservers (MQTT, dezelfde die de spellen als reserveweg gebruiken) waar hij is: `menu`, `music` + spelcode of `quiz` + spelcode.
3. Telefoons die de kamer kennen luisteren mee en gaan naar het juiste adres. Ze gaan alleen naar vaste plekken op deze site, nooit naar een adres uit een bericht.
4. De QR-codes in de spellen bevatten de kamer ook (`&j=CODE`), dus wie daar scant volgt de TV daarna ook.

Het profiel staat op de telefoon in `localStorage` (`jonb_profile`) en wordt door beide spellen gelezen en bijgewerkt.

## Een spel toevoegen

1. Kaart toevoegen in `index.html` (`<a class="card" href="..." data-id="..." data-name="...">`).
2. In `jonb.js`: een kleur bij `LOOK` en een adres bij `DEST`.
3. In het spel: `jonb.js` laden, op de TV `JONB.init(...)` en `JONB.tv(id, code)`, op de telefoon `JONB.phone(id, code)` en `JONB.profile()`.

## Café (één gsm, de hele tafel)

- Kaart **Café** in het menu, en kort adres `jonb.be/cafe` (stuurt door naar `/GN/cafe.html`).
- Op de tv toont OK een QR-code: je speelt het op één gsm die je rondgeeft. Met muis of vinger ga je er meteen heen.
- Gebruikt de vragen van Game Night (quiz, Wie van ons, Liever, Hoe goed ken je) plus nieuwe vragen in `GN/data/cafe.js`
  (leer elkaar kennen, diep, ik heb nog nooit, liever, intiem 18+ alleen bij Stout).
- Thema's staan in `GN/data/cafe-themas.js`: per thema quizcategorieën, eigen vragen en een zoekpatroon dat bestaande vragen herkent.

## Jukebox (muziekquiz op één gsm)

- Kaart **Jukebox** in het menu, adres `jonb.be/jukebox`. Op de tv toont OK een QR-code, net als bij Café.
- `jukebox/index.html` is het scherm, `jukebox/spel.js` de spellen, `jukebox/teksten.js` de vragen en stellingen.
- `/hitster/zalen.js` heeft alle tekeningen van de plekken, gedeeld door Draaitafel, Jukebox en de Quiz.
- `/hitster/gezichten.js` hoort bij **Wie zingt dit?** (tv en Jukebox): 110 personages, hun liedjes, en 23 groepen artiesten die op elkaar lijken.
- `/hitster/fotos.js` zijn de foto's: ruim 460 van personages en ruim 2600 van artiesten, als bestandsnummers op Wikimedia Commons (pageid, basis 36). Allemaal op een overzicht nagekeken op 29 dec. 2026.
  - Personages: mensen in kostuum. Artiesten: de foto die het dichtst bij het jaar van het liedje ligt; zonder gekozen foto de artiestenfoto van Deezer.
  - Adres, maker en licentie worden per ronde in één vraag bij Commons opgehaald. Maker en licentie staan bij elke foto.
  - Een liedje erbij: een regel in `CSONG_RAW` (`personage|titel|zanger|jaar`), alleen als dat personage het (bijna) alleen zingt.
- `jukebox/decor.js` is het decor boven het spel: op een festival het podium van de band (uit `festivals.js`), anders een zaal per pakket (`PACK_VEN`). Bij meerdere pakketten blijft het een café tot het antwoord, want het decor zou het jaar verklappen.
- Deelt met Draaitafel: `/hitster/songs.js`, `/hitster/festivals.js` en `/hitster/muziek.js` (pakketten, festivals, Deezer).
  Een nieuw nummer, pakket of festival in Draaitafel zit dus vanzelf ook in Jukebox. De naam van een nieuw pakket moet wel in `teksten.js` bij `packs`.
- Spellen: Tijdlijn, Door elkaar (16 soorten), Hete aardappel, Soundtrack van…, Hitbattle.
- Niet op één gsm: Muziekbingo en Bordspel (ieder heeft een eigen kaart of scherm nodig), Bandtour en de Escaperoom.

## Pauze en terug: overal hetzelfde

`jonb.js` heeft één pauzemenu voor alle spellen: `JONB.pauze({resume, next, time, hint, skip, skipRound, score, players, settings, stop, home})`. Een spel geeft alleen mee wat het kent; volgorde en woorden liggen vast.
`JONB.pauzeSync(aan, maak)` houdt het gelijk met de tv, `JONB.pauzeGast` is voor wie geen spelleider is, `JONB.terug(fn)` vangt de terug-knop van de telefoon op.
Wijzig je `jonb.js`, kopieer het dan ook naar `hitster/jonb.js` en `GN/js/jonb.js`.
