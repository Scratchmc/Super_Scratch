# The Dragon’s Key — Kimi

Versie 1 · Hard · doelduur 60 seconden · branch level/the-dragons-key.

Start lokaal met npm run dev en kies The Dragon’s Key in het avonturenmenu. Gebruik ← en → om te lopen, Spatie om te springen en ↑ voor de cel, de prinses en de schatkamer. Raak vijanden van boven.

| Moment | Bouw en route |
| --- | --- |
| Diepe bos | Brede veilige start, gouden munten, gelaagde bomen, mist en paarse kristallen. Een goblin introduceert het ontwijken en bespringen van vijanden. |
| Bosuitdaging | Goblins en jonge draken patrouilleren afzonderlijk. Afwisselend horizontale en verticale brugdelen staan boven stekels. Munten markeren de sprongen. Bewegende bomen hebben geen botsing. |
| Kasteel | Steen vervangt mos. Rode vlaggen, fakkels en spinnenwebben markeren de kamers. ↑ achter de waterval brengt je bij de optionele kist. De traliedeur links brengt je terug. |
| Arena | Blauwe vlag vlak vóór de arena, met een hart en tijdelijk schild. Bij binnenkomst verdwijnt de muur in puin en komt de draak op. Drie sprongtreffers verslaan hem. Na levensverlies blijft schade aan de draak staan. |
| Redding | Neem de verschenen sleutel, open de cel met ↑, spreek de prinses aan met ↑ en loop naar de finishvlag. De voltooiingskaart toont de viering. |

Er is één ontwerpafbeelding aangeleverd. De kaartillustratie, kleurkeuze, personages en omgeving volgen die referentie. Het speelbare bos spreidt de obstakels verder uit dan de illustratie. De game gebruikt de bestaande toetsen, HUD, gezondheidsbalk en trefferanimaties. Het zwaard hoort bij het uiterlijk van de ridder. Aanvallen werken met de bestaande sprongtreffer. De engine heeft een schade- en overwinningsanimatie en voert de bestaande respawn uit, zonder afzonderlijke sterfanimatie. De bomen bewegen decoratief; stekels, vijanden en brugdelen bepalen de botsingen.

| Controle | Resultaat |
| --- | --- |
| Volledige hoofdroute, gesimuleerde standaardbediening | 57,53 seconden |
| Geforceerd levensverlies na één treffer op de draak | 60,65 seconden. Respawn op de veilige vlag met drie hartjes. De draak behoudt twee van zijn drie gezondheidspunten en blijft verslaanbaar. |
| Arena en redding | Vuurballen waargenomen in simulatie. De sleutel, prinsesinteractie en finish werken zonder bezoek aan de schatkamer. |
| Waterval en schild | Heen- en terugweg, eenmalige geheime beloning, kist, schildduur en geblokkeerde voortijdige finish getest. |
| Validatie en regressies | 125 tests geslaagd. Tijdelijk proeflevel gevalideerd en verwijderd. Eindregister opnieuw gevalideerd in de productiebuild. |
| Browser | De ingebouwde browser gaf een time-out op de lokale Vite-server. Handmatig spelen, vijf gameplay-screenshots en beoordeling van HUD, camerabeeld en gezondheidsbalk in de browser staan nog open. |

Het levelbestand staat in public/levels/the-dragons-key/level.json. De eigen beelden en spritesheets staan in public/assets/the-dragons-key en zijn op de kaartillustratie na reproduceerbaar met scripts/generate-dragons-key.mjs. De tests staan in tests/dragons-key.test.ts. Het levelregister en de registertest zijn aangevuld. De enige gedeelde wijziging zit in src/levels/schema.ts, dat één of twee makers accepteert. De bestaande namen en het spelgedrag zijn behouden.
