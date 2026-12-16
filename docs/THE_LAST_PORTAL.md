# The Last Portal — Teun en Daan

Level-ID the-last-portal · versie 1 · Hard · doelduur 60 seconden.

Start in deze checkout met npm run dev en kies THE LAST PORTAL in het avonturenmenu. Loop met ← en →, spring met Spatie en gebruik ↑ bij beide kasten.

| Gebied | Positie | Route |
| --- | ---: | --- |
| Introductie | 0–2470 | Onderzoek het verlaten lab. Gebruik de eerste bewegende brugdelen en spring naar de bovenste munten. |
| Aliens | 2470–5600 | Passeer zware wachters, snelle verkenners en beschadigde vloeren. Activeer het rode checkpoint. |
| Geheime kast | 5600–8150 | Volg de overgebleven labvloer naar de scheve kast bij x=7920. Druk ↑. Het geheim levert eenmaal 500 punten op. |
| Zwart gat | 8350–10400 | Spring langs het zwevende puin. De zone helpt je naar het draaiende portaal. De kast links brengt je desgewenst terug naar het lab. |
| Woonkamer | 10600–15520 | Je krijgt een tweede checkpoint. Passeer de meubels en onderbrekingen, open de serumkast rechts met ↑ en loop naar de finishvlag. |

De op de conceptkaart afgebeelde fles vlak bij de eerste kast is in het spel voorbehouden aan de woonkamer, zoals de bouwprompt beschrijft. De woonkamer heeft een extra checkpoint om de lange route na de overgang niet te hoeven herhalen. De engine toont de slotillustratie bij de finish. Bij het openen van de serumkast zie je de fles en verschijnt de eerste melding over het einde van het verhaal.

De kaartillustratie gebruikt de ingezonden conceptkaart als visuele referentie. De in-game beelden zijn afzonderlijke sprites met eenvoudiger vormen om botsingsvlakken te kunnen lezen. Er is één van de ontwerpafbeeldingen aangeleverd. De zichtbare sprites en regiokleuren zijn aan die afbeelding en de tekst getoetst. De volledige vergelijking van in-game compositie met de ontwerpkaart wacht op browserbeelden.

| Controle | Resultaat |
| --- | --- |
| Normale invoersimulatie | 58,99 s van start tot finish |
| Geforceerd levensverlies vóór het portaal | 58,66 s tot finish, herstel bij het labcheckpoint |
| Geforceerd levensverlies na het portaal | 58,95 s tot finish, herstel bij het woonkamercheckpoint |
| Geheime kast | Heen en terug getest, 500 punten uitsluitend bij het eerste bezoek |
| Serum | Finish geblokkeerd vóór openen. Sleutel, beloning en slotmelding werken. Een tweede opening verdubbelt de score niet. Serum blijft bij levensverlies behouden. |
| Validatie en regressies | 121 tests geslaagd. Tijdelijk proeflevel toegevoegd, gevalideerd en verwijderd. Eindregister opnieuw gevalideerd in de productiebuild. |
| Handmatige browsercontrole | De ingebouwde browser gaf een time-out op de lokale preview. Gameplay-screenshots, hertesten met echte toetsen, audio en visuele eindbeoordeling staan nog open. |

Het levelbestand staat in public/levels/the-last-portal/level.json. Eigen beelden en geluid staan in public/assets/the-last-portal. Het script scripts/generate-last-portal.mjs genereert de sprites, animaties en WAV-effecten en schrijft het levelregister. De kaartillustratie is een apart bestand. De nieuwe regressies staan in tests/last-portal.test.ts. Er is geen nieuwe spelmechaniek toegevoegd.
