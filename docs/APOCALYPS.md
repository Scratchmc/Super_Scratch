# APOCALYPS — Max

Level-ID apocalyps · versie 1 · Hard · doelduur 30–60 seconden · branch level/apocalyps.

Start lokaal met npm run dev en kies APOCALYPS in het avonturenmenu. Gebruik ← en → om te lopen, Spatie om te springen en ↑ voor de ladders, het luik, de kist en de noodpers.

| Moment | Route |
| --- | --- |
| Opslagruimte | Veilige start links. Alex draagt een zaklamp. Kisten, munten en de eerste trage zombies leiden naar de bunkergangen. |
| Bunkergangen | Spring over gebroken vloeren en stekels. Gebruik bewegende brugdelen of klim naar munten op de balkons. Rode lampen en meldingen waarschuwen vóór het vallende puin. |
| Laboratorium | Groene onderzoekstanks, ventilatoren, bewakingsrobots en verschillende mutanten. Alex hoort eerst gebons. Daarna verdwijnt het beschadigde paneel en verschijnt er verderop een mutant. |
| Geheime ruimte | ↑ bij het luik rond x=6810 brengt Alex naar de voorraadkamer. De kamer geeft eenmaal 500 punten, acht losse munten en een kist met twaalf munten en bonuspunten. ↑ bij de ladder links brengt Alex terug naar de hoofdroute. |
| Arena en ontsnapping | Ontwijk de Grote Mutant en zijn schoten en bedien de noodpers rechts in de arena met ↑. De pers schakelt de baas uit, de deur opent en het volgende traject krijgt vallend puin. Volg de route naar de groene uitgang. |

Bij levensverlies keert Alex terug naar de opslagruimte, met de bestaande drie hartjes. Verzamelde munten en verslagen vijanden blijven geregistreerd. Ook na een val tijdens de ontsnapping blijft de geopende deur open. De val van de pers wordt uitgebeeld door een overgang van de hoge naar de lage positie. Instorting betekent lokaal vallend puin en rode waarschuwingen; de vloer verdwijnt niet en er is geen aftelklok. Er zijn geen checkpoints, power-ups of nieuwe geprogrammeerde spelmechanieken.

| Controle | Resultaat |
| --- | --- |
| Volledige hoofdroute | 45,33 s met gesimuleerde standaardbediening, zonder bezoek aan de voorraadkamer. |
| Verlies bij de arena | 77,86 s, inclusief de herhaalde route vanaf de opslagruimte. Munten bleven behouden en Alex kreeg drie hartjes terug. |
| Waarschuwing en hinderlaag | Waarschuwing vóór vallend puin, beweging van het puin en voldoende afstand bij het verschijnen van de verborgen mutant automatisch gecontroleerd. |
| Noodpers en ontsnapping | Een sprong beschadigt de baas niet. De hendel schakelt de baas uit, opent de deur en activeert het puin. De deur blijft open na verlies van een leven. Een poging om vóór de noodpers te finishen mislukt. |
| Optionele route | Teleport heen en terug en eenmalige kist- en geheimbeloning gecontroleerd. |
| Validatie en regressies | Alle 130 automatische tests, levelvalidatie en productiebuild geslaagd. Tijdelijk proeflevel toegevoegd, gevalideerd en verwijderd. |
| Browser | De ingebouwde browser gaf een time-out op de lokale Vite-server. Handmatig spelen, audio en visuele beoordeling in de browser, inclusief vijf gameplay-screenshots, staan nog open. |

Eén ontwerpkaart is aangeleverd. De gelaagde bunkers, groene tanks, rode arena, zaklamp en voorraadruimte volgen die kaart. De in-game beelden gebruiken een kleiner pixelraster dan de kaartillustratie. De symbolen en opmaak van de gedeelde HUD volgen Super Scratch. Een definitieve vergelijking op vormgeving, camera en HUD vraagt gameplaybeelden.

Leveldata staat in public/levels/apocalyps/level.json. Sprites en kaartillustratie staan in public/assets/apocalyps. scripts/generate-apocalyps.mjs genereert de pixelart en JSON en voegt de registerregel toe. tests/apocalyps.test.ts bevat twee volledige invoersimulaties en drie gerichte tests. De test voor het avonturenregister is uitgebreid met APOCALYPS.
