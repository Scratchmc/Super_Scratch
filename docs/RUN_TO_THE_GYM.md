# RUN TO THE GYM — Nina en Hugo

Level-ID run-to-the-gym · versie 1 · Medium · richttijd 30–60 seconden · branch level/run-to-the-gym.

Start lokaal met npm run dev en kies RUN TO THE GYM in het avonturenmenu. Loop met ← en →, spring met Spatie en gebruik ↑ bij de achterdeur van de snackbar.

| Moment | Speelroute |
| --- | --- |
| Winkelstraat | Mike begint op een veilige stoep. Munten markeren de eerste springveer en de bewegende brugdelen. Gevels, geparkeerde fietsen, rijdende auto's, vogels, terrasparasols en bloembakken geven de route diepte. |
| Eerste fastfoodaanval | Joep gooit burgers en Sam pizza vanaf platforms. Een hogere muntenroute is bereikbaar via de springveren. Sneakers geven tijdelijk een hogere sprong. |
| Snackbar | Achter de deur rond x=4130 ligt een optionele voorraadruimte met negen munten, een bonus en één geheime beloning. De deur links brengt Mike terug naar straatniveau. De wortel geeft extra snelheid aan het einde van dit gebied. |
| Laatste sprint | De vlag rond x=4870 is het enige checkpoint. Een waterfles ligt op een hoger platform. Joep en Sam duiken verderop opnieuw op met Bo, verdeeld over drie hoogtes. Bewegende brugdelen en springveren onderbreken de aanvalsgolven. |
| Mike's Gym | De neonreclame markeert de finish. Bij nadering gaan de deuren open. De overwinningssprite en de resultaatillustratie tonen de medaille. De bestaande finishfunctie kent eenmaal de normale punten toe. |

De sprites en de uitgewerkte kaartillustratie volgen de aangeleverde ontwerpafbeelding. Er was één van de vier genoemde referentiebeelden beschikbaar. De HUD volgt de bestaande Super Scratch-interface. De burgers en pizza's gebruiken de bestaande gerichte projectielbanen. De gebogen bogen op de ontwerpafbeelding komen terug in de illustratie. Joep en Sam keren terug in de tweede aanvalsgolf met dezelfde gezichten en outfits.

| Controle | Resultaat |
| --- | --- |
| Volledige hoofdroute | 35,47 s met gesimuleerde standaardbediening, zonder schade, levensverlies of bonusroute. |
| Opzettelijk levensverlies vóór het checkpoint | 42,62 s tot finish. Mike kwam terug op de veilige startstoep. |
| Opzettelijk levensverlies bij het checkpoint | 37,54 s tot finish. Het checkpoint bleef actief. Drie hartjes, verwijderd voedsel en vervallen power-ups gecontroleerd. |
| Gefaseerde aanvallen | Bestaande schutters maken burgers en pizza's aan met een eigen beeld per afzender. De normale route zag voedsel van meerdere vrienden. |
| Power-ups | Sneakers, wortel en water opgepakt. Water vangt één treffer op. De nog actieve effecten verdwijnen bij levensverlies. |
| Geheim en finish | Heen- en terugweg, eenmalige geheime beloning, openende gymdeuren en één voltooiingsmelding gecontroleerd. |
| Validatie en regressies | 136 automatische tests geslaagd. Tijdelijk proeflevel gevalideerd en verwijderd. Eindregister opnieuw gevalideerd in de productiebuild. |
| Browser | De ingebouwde browser gaf een time-out op de lokale Vite-server. Speeltest met echte toetsen, audio, GPU-weergave en vijf gameplay-screenshots staan nog open. |

Het levelbestand staat in public/levels/run-to-the-gym/level.json. Het eigen materiaal staat in public/assets/run-to-the-gym. scripts/generate-run-to-the-gym.mjs genereert de sprites, animaties en leveldata. tests/run-to-the-gym.test.ts bevat zes gerichte speltests. De gedeelde code in src/mechanics/challenges.ts en src/scenes/GameScene.ts geeft bestaande projectielen optioneel een eigen beeld per schutter. Botsingen, tempo, schade en timers volgen de bestaande code. Ook het levelregister en de registertest zijn aangevuld.
