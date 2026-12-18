# AGENTS.md: overdracht voor AI-agents

Dit is een werklog en overdracht, zodat een volgende sessie direct verder kan. De technische architectuur staat in `.github/copilot-instructions.md`. **Houd dit bestand bij na elke feature:** werk de geschiedenis, de beslissingen en de ideeënlijst bij.

## Project & mensen
- **Marcus' Slangen Rijk**: een slangenspel (zoals slither.io) in één bestand, `index.html`. Je speelt van bovenaf, met een lichte 3D-kanteling.
- Gemaakt door een vader (@RemkoAllseas) met zijn zoon **Marcus (7)**. Marcus bedenkt de features; de UI is Nederlands.
- Doelgroep: Marcus (7). De **Blox-stijl** is voor kinderen van ongeveer 10 jaar.
- Het moet speelbaar zijn op de **iPad** (vegen om te sturen) en op de computer (muis of toetsen).
- Het spel staat online op **gewoonmarcus.nl**. Alleen `index.html` wordt geüpload; er is geen handout of ander materiaal. Verwijs spelers dus naar gewoonmarcus.nl, nooit naar radicalpolder.com (dat is een ander project).

## Werkafspraken (voorkeuren van de gebruiker)
- Antwoord **in het Nederlands** (of in de taal van de vraag) en houd het kort.
- Bouw grotere verzoeken **één punt per keer**. Doe na elk punt een eigen testrun en daarna een **git commit**, met de trailer `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`. Push elke commit ook naar GitHub: `origin` = https://github.com/okmer/MarcusSlangenRijk.git (branch `main`).
- Houd het één standalone HTML-bestand, zonder dependencies of build.
- Kinderen lezen weinig: zet uitleg achter een ℹ️-knop of in plaatjes, niet als tekst in beeld.
- Het spel moet eerlijk en op skill blijven. Geen onverwachte grote slangen: nieuwe slangen komen uit holletjes en je ziet eerst 2 seconden een waarschuwing.
- Niets is door een mens op een echte iPad getest, tenzij de gebruiker dat meldt.

## Testen (geen Node aanwezig)
- `sh tools/runall.sh` draait alle headless tests met macOS `jsc` via `tools/run.py`. Dat duurt ongeveer 2 minuten en elke test moet "ALL OK" printen.
- Eén test draaien: `python3 tools/run.py tools/tests/09_eiland_in_speelveld.js`.
- De shim in `run.py` faket canvas, DOM (`els.<id>`), localStorage en tijd (`__now`). Hij heeft helpers `step(frames)` (update en render) en `assert`. Elke test begint met een verse save.
- `tools/tests/07b_baasbot_per_land.js` is een trage benchmark: een bot vecht tegen de eindbaas op elk land. Die draai je handmatig.
- Screenshots: `python3 tools/shot.py out/naam "<js na het laden>" [virtual_ms]` maakt een PNG met headless Chrome. Let op:
  - Virtual time slaat frames over.
  - Bekijk een PNG pas nadat het commando klaar is.
- Testen zijn snel flaky door random spawns. Isoleer ze door `orbs`, `fruits` en `holes` te legen, `G.aiCount=0` te zetten en de speler `invuln=999` te geven.

## Geschiedenis (commits)
- Sinds 1.53.0 beweegt Marcus op het menupodium in een lus van 10 seconden (`heroKid(t)`): ademen en knipperen (`o.blink`), naar de slang kijken, zwaaien met een vloeiend opgaande arm (`o.raise`) en de andere kant op kijken. `stepHeroStage` tekent het podium op ongeveer 30 fps opnieuw, alleen als het menu zichtbaar is, het tabblad niet verborgen is en de winkel en uitleg dicht zijn. Bij verminderde beweging blijft het stilstaande zwaaibeeld. Tikken op het podium opent nog steeds de Hoedenwinkel.
- Sinds 1.52.0 rijdt Marcus op de slang van P1, zoals een zandwormrijder in Dune. Dit is alleen visueel; P2 heeft geen ruiter.
  - `riderSpot(s)` zet hem op het lijf, `r*1.3` achter de kop. `riderU=r*.1275` maakt hem 1,5× zo groot (dat vroeg de gebruiker). Pose `ride` stuurt met de handen mee (`o.steer`, en `o.hands` geeft de handposities door). `reinVoxels` tekent de gouden ringen aan de kop en de touwen als blokjesketting.
  - `stepRider(dt)` (op `G.rider`, dus per ronde opnieuw) loopt door `ride → fall → wait → run → jump → ride`. Bij de landing juicht hij even.
  - P1 respawnt via `respawnSpot()` op 220–340 px van Marcus: vrije grond, geen muur of lava, zo ver mogelijk van andere slangen. De solo-camera volgt Marcus zolang P1 dood is.
  - Bij elke start van `run` moet `R.hx` worden gewist, anders meet hij de oude koppositie als snelheid en springt hij vanaf de tweede keer direct op de slang. De loopsnelheid ligt tussen 480 en 900.
  - Het naamkaartje en de spawnpijl staan boven Marcus' pet (`riderTop()`) in plaats van boven de kop.
  - Test: `16_ruiter.js` (drie keer af en terug).
- Sinds 1.51.0 bestaat Marcus zelf als voxelfiguur (`voxelMarcus(box,x,y,base,u,a,pose,t)`, kleuren in `MARCUS`, dino-pixels in `MARCUS_DINO`), naar de sprites van zijn Unity-spel GewoonMarcus: blauwe pet met vlekjes, bruin haar, petrol dino-shirt, zalmroze broek, blauwe sneakers. Poses: `idle`, `walk`, `wave`, `cheer`. `drawHeroStage(...,kid)` zet hem met een pose op een vierde podiumkolom (menu zwaait, uitslag juicht bij winst); de winkel blijft zonder. Op het eiland loopt hij in de voxelscène (`kid`, `kidStep`, `kidVoxels`, ook in de Canvas-terugval) over gebouwde tegels, iets vóór het midden (`KID_OFF`); tikken laat hem zwaaien met een tekstballon, bouwen laat hem juichen. De eilandhuisdieren zijn nu ook voxelslangen (`petVoxels`; spoor in wereld-x/z, zodat ze in de diepte correct langs Marcus en de gebouwen gaan); `drawBubble` tekent alleen nog de tekstballon.
- Sinds 1.50.0 toont het menu één volgend doel (`nextGoal()` → `#goalBtn` in de heldenkaart): eerst bouwen als dat kan (tik opent het eiland, met +N-badge op Mijn eiland), anders blokjes sparen voor een stukje, en als alles gebouwd is de volgende baas. `landProgress` zegt "Nog X blokjes" als je nog niet kunt bouwen. Houd de doelkaart één regel hoog, anders ontstaat er naast de skins een gat.
- Sinds 1.49.0 staat de eilandstatus in de HTML-balk `#islBar` (`renderIslBar`): blokjes, voortgang via `landProgress` (gedeeld met het resultaatscherm), het volgende land als 3D-tegel (`tile:<k>:<land>`) en prijzen. Het canvas is 700 breed; `placeIsland()` zet `OY` lager als er nog geen klaar-eilanden onderaan staan. Bouwknoppen tonen 3D-tegels in plaats van emoji en blijven hun themanaam als tekst houden (check_webgl leest die). Op de telefoon staan ze in een raster van 3.
- Sinds 1.48.0 kiest `LAND_MUSIC[deco]` = [grondtoon (MIDI), toonladder uit `SCALES`, bpm, golfvorm] de muziek per land; `scheduleMusic(style,'round'|'boss'|'calm')` speelt melodie (`MEL`), bas en tikjes. Menu en eiland hebben rustige muziek via `calmMusic` (setInterval, alleen na de eerste aanraking, nooit bij mute, verborgen tab of tijdens het spel). `SFX.weapon(k)` geeft elk baaswapen een eigen waarschuwing. `BASS`/`HAPPY` blijven voor de feestbeat van de kast.
- Naam, Rekenen en Missie blijven zichtbaar bovenaan het menu (eerder expliciet gevraagd; een uitklap- of ouderpaneel past niet bij de simpele UX). Sinds 1.47.1 staan ze op smalle schermen in twee rijen: Naam + Rekenen naast elkaar, Missie eronder.
- Sinds 1.47.0 toont de ℹ️-uitleg eerst plaatjeskaarten (`HELP_CARDS`: icoon-id(s) + korte zin, `.hCard`), daarna `<details>` "Voor ouders" met de volledige tekst (`HELP`, zonder emoji) en "Wat is er nieuw?". Eilandkaarten gebruiken `tile:<k>`-iconen (`voxelTile`, gedeeld met `voxelIsland`) en de themanaam via `toolName(k)`. De 2P-kaart verbergt zich op telefoons.
- Sinds 1.46.0 zijn er geen platte 2D-kronen of portretten meer in het gevecht. De VS-kaarten tekenen `drawIcon('p1')` en `'bosshead:<h>'` (gespiegeld, met kroon). Het icoon `'crown'` is het arenamodel uit `voxelHat`; de stervende baas draagt die kroon in WebGL en Canvas. `hudIcon` cachet per resolutie (72/160/320).
- Sinds 1.45.0 gebruikt het speelveld geen emoji meer. `drawIcon(ctx,id,x,y,size)` tekent een pickup-sprite of een transparant voxelicoon (`hudIcon`, gecachet; `drawVoxelThumb` met `bg=null` maakt de achtergrond doorzichtig via zwart/wit-matting). `txt`, `pill`, `setMsg` en `pop` krijgen een icoon-id mee; `nameOf` is tekst en `nameIcon` geeft het icoon. Nieuwe pixelmodellen staan in `ICON_PIX`; wapens via `weaponIcon(w)`. De sr-only `rewardText` mag emoji houden. Eiland- en help-emoji volgen in latere stappen.
- Sinds 1.44.0 zijn uitslag (`showResult`) en pauze (`renderPause`) Blox-kaarten (`.resCard`) over het wazige speelveld: 3D-podium (`drawHeroStage`), voxelsterren (`drawStarVoxel`), telbalk voor blokjes (`countGain`, niet bij verminderde beweging), voxelchips (`resChip`/`drawResIcon`, tekst via `textContent`) en de eilandbalk (`renderResLand`). `#resText` blijft als verborgen samenvatting (aria-live) met de oude zin. Op kleine schermen (`body.cardScreen`) verdwijnen de hoekknoppen en heeft de pauzekaart een eigen geluidsknop (`#pauseMute`); liggend krijgen beide kaarten twee kolommen. Bij een resize tijdens pauze of uitslag tekent `render()` het veld opnieuw.
- Voxelkleuren (`box()`) moeten hex zijn: de WebGL-kleurparser leest elke niet-hex-kleur als `hsl`, dus `rgba(...)` wordt zwart. Meng een overlay zoals `LANDS[].chk` eerst met `overHex(basis, overlay)`.
- Sinds 1.43.0 ligt onder elke menselijke kop een ring van platte voxeltegels (`playerMarker`: P1 groen `#00e88f`, P2 blauw `#3399ff`, met donkere rand en lopende witte lichtjes). `place()` zet `spawnAt`; de eerste 3 seconden na start of respawn krimpt een grote ring naar de slang en stuitert een voxelpijl boven het naamkaartje. WebGL en Canvas delen het model. Kleine slangen (lengte onder 150) zoomen tot 14% dichterbij; de baascamera en grote slangen houden hun zoom.
- Tests die 64 seconden onbestuurd spelen tot de baas zetten `G.pipeAt=Infinity`: anders kan de slang toevallig de bonuspijp in rijden, en het nest pauzeert de rondetimer 8 seconden. Een kleinere zichtbare arena (meer zoom) maakt dat iets waarschijnlijker.
- Telefoonbreedte: grid-kolommen met `1fr` krijgen een minimum uit hun inhoud en duwden het menu op 390px breed naar 409px. Gebruik in smalle layouts `minmax(0,1fr)` en `min-width:0`. Onder 520px breed of 459px hoog krijgen schermen extra ruimte onderaan voor de vaste hoekknoppen. Test echte telefoonbreedtes in een iframe, want headless Chrome houdt `innerWidth` op minstens 500px.
- 1.42.0: Alle baasaanvallen (inclusief `aim`-richtrails voor Pixelstralen/Discolasers zonder 2D-stippellijnen, `bolt`-projectielen per thema, `meteor` incl. kanonskogel/tandwiel/komeet, `blob`, `ring` en `beam`), spawn-holletjes (`voxelHole`), de koningskroon op de eindbaas (`voxelHat`), schildkristallen rond de speler (`voxelShield`) en boost-sporen (`voxelNeon`) zijn nu echte 3D-voxelmodellen (gedeeld tussen WebGL en Canvas via `paintBoxes`). Nieuw baaswapen **Gifspuug** (`venomAim` → vliegende 3D-gifklodders → borrelende 3D-gifplassen met damp en veilige sizzle-schade; standaard op Oerwoud & Snot- en Slijmland, en als boze fase-aanval bij andere bazen). HUD onderaan bijgesteld: de miniradar staat nu altijd exact gecentreerd (`W/2`) en `#pauseBtn`, `#muteBtn` en `#fullBtn` staan links (in 2P rechts naast `#boostBtn2` via `--twoPLeft`).
- 1.41.2: Tijdens het spelen (`body.playing`, zowel 1P als 2P) staan de miniradar én `#pauseBtn`, `#muteBtn` en `#fullBtn` samen gecentreerd onder-midden (`syncPlayDock` met `--dockX`), zodat beide onderhoeken vrij zijn voor duimen en de 2P-raketknoppen (`#boostBtn2`/`#boostBtn`). In menu en op het eiland blijven de knoppen linksonder. Ook de CSS-specificiteit van de 2P-raketkleuren gefixt (`body.blox.twoP`: links P1 groen, rechts P2 blauw), `btnBoost2` gereset bij pauze, en `.twoPGroup` verborgen op telefoons (`< 740px` breed of `< 460px` hoog; wel beschikbaar op iPad, Chromebook en laptop).
- 1.41.1: Pasvorm per slangenkop (`HAT_MOUNTS` / `hatMount`) voor alle 27 skins zodat 3D-hoedjes en de kroon netjes om oren, hoorns, ogen, vinnen en petten heen zitten (o.a. Eenhoorn achter de hoorn, Konijn/Kat/Draak vóór de oren/hoorns, Kikker achter de ogen, Pet-held bovenop de pet). De 3D-kroon is opnieuw vormgegeven als open koningskroon met fluwelen binnenkant; de Game-land `pixelCrown` tekent alleen wanneer geen 3D-hoed op staat (en geeft de 3D-kroon een turquoise pixel-edelsteen), en de baaskroon tilt mee bij hoge koppen.
- 1.41.0: Hoofdmenu herontworpen tot een strakke één-scherm Blox-lobby met links een live 3D-heldenpodium (`drawHeroStage`, eiland-sokkel + huidige slang, hoed & boost-spoor), rechts donkere snelkeuze (`Naam`/`Rekenen`/`Missie`) + compact 9×3 slangenraster, onderaan een rustige 3-delige actiebalk (`Spelen!`, `Mijn eiland`, `2P Samen/Duel`), en een aparte **Hoeden- & Stijlwinkel**-modal (`#shopBox`, `openShop`) met grote 3D-spiegel en blokjes-saldo.
- 1.40.0: Emoji-iconen in de stijlkeuze, prijzenkast en 2P-UI vervangen door echte 3D-voxel-voorbeelden via de gedeelde WebGL-renderer (`drawVoxelThumb`, `drawHatPreview`, `drawTrailPreview`, `drawTrophyVoxel`, met Canvas `paintBoxes`-terugval). Elke hoed en elk boost-spoor wordt live getoond op de huidige gekozen slang; ook de 8 trofeeën en het 2P-startscherm gebruiken 3D-voxels en strakke Blox-iconen.
- 1.39.0: Visueel 2-speler uitleg- en startscherm (`#tut2p`, `open2P`, `draw2PCard`) vóór `2P Samen` en `2P Duel` met 3 plaatjeskaarten (P1 links/groen + WASD, P2 rechts/blauw + Pijltjes met directe skinwissel, en spelregels), kleur-gecodeerde boostknoppen (`body.twoP`) en uitgebreide 2P-uitleg in de ℹ️-modal.
- 1.38.0: Uitgebreide variatie in `islandPuzzle` (`PUZZLE_BUILDERS`): 4 verschillende puzzelsoorten per rekengroep (4 t/m 7, 16 totaal) met spelthema's, niet-herhalende rotatie (`lastPuzzleKind`), visuele hints en interactieve 5×5-roosters voor water (`💧`), bomen (`🌳`) en bloemen (`🌸`).
- 1.37.0: Roterend 3-missiebord (`save.board`, `boardProgress`, `claimBoardMission`) met claimbare blokjesbeloningen en extra rondemissies (`combo`, `gold`, `raid` naast `bug`/`sum`). Persoonlijke records (`save.records`: langste slang, hoogste combo, snelste baas, totaal bazen/beestjes/slangen/sommen) en prijzenkast (`#trophyBox`, 8 trofeeën) vanuit het menu én als trofeebalk op het eiland.
- 1.36.0: Lokale 2-spelermodus op één apparaat (`🤝 2P Samen` tegen de eindbaas zonder friendly fire en met partner-respawn, en `⚔️ 2P Duel` met KO-teller en winnaar na 60s). Split-toetsen (P1 WASD + Shift/E, P2 Pijltjes + Spatie/Enter), iPad links/rechts multitouch + dubbele boostknop (`#boostBtn2`), dynamisch gedeelde camera en P2-skinwissel (`save.skin2`). Solomodus blijft ongewijzigd.
- 1.35.0: Halverwege de verzamelronde start een 9s mini-event (`stepRoundEvent`: Gouden Regen of Fruitstorm). AI-slangen krijgen optionele karakters (`fast` Schicht, `greedy` Gulzigaard en gouden `loot` Schatslang met +30 blokjes beloning). De 3s `intro`-fase toont een VS-onthulling (`drawBossIntro`) met speler, aanstaande baaskop en landwapen.
- 1.34.0: `bossLen()` vlakt af met een maximum van 1600 bolletjes (levels 0–2 blijven 500/800/1000); elke wereld geeft de eindbaas een eigen landwapen (`BOSS_WEAPONS`, 5 patronen: schokgolf, meteoren/kanonskogels, projectielen, klodderpoelen en straal) met duidelijke waarschuwing, 3D WebGL + Canvas tekenen en schildblok.
- 1.33.0: `HATS` (7 3D-blokhoedjes via `voxelHat()` in WebGL en Canvas, o.a. draaiende propellerpet, feesthoed, headset, koksmuts, tovenaar, piraat, kroon) en `TRAILS` (6 boost-sporen in `boostPixels`/`drawNeon` met vast 24-deeltjesbudget). Vrij te spelen met blokjes in `#styleBar`; achterwaarts compatibel met oudere saves.
- 1.32.0: `drawRadar()` toont een Blox-miniradar (speler, slangen, baas, bonus, goud, kist, zones) alleen op grotere schermen (`W >= 740 && H >= 460`, iPad/Chromebook). Op kleine/mobiele schermen schakelt `#fieldMath` via media-query over naar een compacte enkelregelige balk bovenaan met voortgangsbalkje op grotere schermen.
- 1.31.0: `archBody()` berekent via een O(n)-celrooster per 3e segment een zachte 3D-boog (`sg.z`) zodra een slang zijn eigen oudere lijf kruist. Alleen visueel (WebGL + Canvas); botsingen en `headScreen` op vlakke slangen blijven ongewijzigd.
- 1.30.0: `popCubes`/`stepDebris` tekenen max. 42 stuiterende 3D-blokjes met zwaartekracht bij beten, staartroof, vangsten en botsingen (WebGL + Canvas). `hitFlash`/`hitSeg` laten geraakte baas- en staartstukken kort oplichten; `angerVoxels` vervangt de laatste platte rode cirkel rond boze/bestolen koppen.
- 1.29.0: `drawWeather` tekent per land 28 vaste parallax-sfeerdeeltjes (sneeuw, lavavonkjes, sterren, bellen, confetti, blaadjes) zonder allocaties per frame; uit bij verminderde beweging.
- 1.28.0: de ingang van het disconest verschijnt vanaf een geloot moment (10–35 s). `findEntrance` zoekt in beeld naar vrije grond en probeert bij drukte na een halve seconde opnieuw. `nestPipe` deelt de landmodellen en opkomst tussen Canvas en WebGL. Alleen naar binnen zodra de gele pijl verschijnt.
- 1.27.0: één optionele bonusbuis per verzamelronde. `G.mode='nest'` bewaart de arena in `G.outside` en gebruikt een eigen slang, gratis boost en zes neonkevers (+10% per vangst). Na acht seconden of de laatste vangst krijgt de speler de lengte en min. twee seconden bescherming mee terug.
- 1.26.1: ster, schild en magneet tekenen geen kringen meer rond de kop. De HUD toont nog steeds de actieve power-ups.
- 1.26.0: `drawNeon` gebruikt de spelklok en wereldposities voor maximaal 24 boostpixels en drie sterrenknallen. Beide renderers delen de laag; bij verminderde beweging blijven de effecten uit.
- 1.25.2: de drie menuvelden zijn even breed en staan als compacte groep gecentreerd boven de slangen.
- 1.25.1: Naam, Rekenen en Missie delen één rij boven de slangen. Onder 600 px staan de velden onder elkaar.
- 1.25.0: `run.practice` bewaart één fout somtype tot na een tussenkaartje, ook over de baasovergang. Geen oefenlijst buiten de ronde; overslaan en verlopen tellen niet als fout.
- 1.24.0: `save.mission` kiest twee insecten of drie goede rekenplussen. Voortgang op `run` telt door bij de baas. `save.flags` telt blijvende eilandvlaggen, maximaal één per spel en onafhankelijk van winst.
- 1.23.0: `run.chests` gaat mee naar de uitslag, plus één puzzel na de baas. Eén goed antwoord per puzzel geeft 100 blokjes. Hints en herkansen zijn gratis. Het oefenrooster verandert geen bouwtegels.
- 1.22.0: korte veldsommen voor groep 4 t/m 7. Tafels blijven terugkomen; vanaf groep 5 ontbrekende factoren, vanaf 6 breuken en in 7 ook kommagetallen en procenten.
- Sinds 1.21.0 tekenen WebGL en Canvas de vijf power-ups en de veldschatkist met `fieldPickup`. Het grondvlak blijft op de oppakplek staan als het model beweegt of uit een boom valt. `pickupIcon` blijft voor HUD, uitleg en somkaartjes.
- Sinds 1.20.0 krijgt elke 3D-kop zijn karakter ook van boven en opzij: bouw de grote omtrek met aaneengesloten blokken en gebruik kleinere blokjes voor herkenbare details. Verhoog daarvoor niet de schermresolutie of de botsingsstraal.
- Sinds 1.19.0 bouwt `arenaHead` voor elke skin een draaibaar 3D-model uit blokjes. WebGL en Canvas delen deze modellen en de bestaande hapklok; `HEADS` blijft de illustratie voor menu en eiland. Houd bij nieuwe skins beide uitvoeringen herkenbaar.
- De hapmond in de arena is alleen visueel: echte eet- en bijtmomenten starten per slang een korte animatie op de spelklok.
- Bij `ownBite` tekent de kop zelf de hap in plaats van de standaardmond. Zonder `bite` blijft de oorspronkelijke kop zichtbaar.
- De gekozen slangenkaart knikt één keer bij selectie en kijkt pas na een rustpauze rond; de andere portretten blijven stil, net als de selectie bij verminderde beweging.
- Eén stil menu-grapje per bezoek: het insect van het huidige eiland kruipt na even wachten vanuit de linkerbovenhoek binnen. Tikken laat het spartelen en vluchten; bij verminderde beweging blijft het weg.
- Vrij spelen vanuit de galerij gebruikt het getoonde archiefeiland (`run.island`) voor zowel thema als bouwtegels, ook bij de baas en opnieuw spelen. Dit verandert het actieve bouweiland in de save niet.
- Sinds 1.15.0 start de kast met Slangenpong in plaats van de parade. Elke gewonnen rally telt; een tegendoelpunt wist geen punten. Punt tien opent het dansfeest en bewaart de kroon.
- Op de einddans spatten aangetikte gastslangen kort uiteen in blokjes in hun eigen kleuren. Aanrakingen volgen de getekende lijfstukken; de gekroonde speler is beschermd.
- De parade en einddans delen een snoepdisco met de eigen slangenkoppen, een eenhoorn-dj en mangapanelen. Alleen op de einddans geeft tikken een extra snoepknal. De feestbeat volgt de bestaande dempknop; bij verminderde beweging tekenen we de show rustiger.
- Game-land (24) sluit de bouwreeks af. Het 25e vakje archiveert het eiland maar wist het niet. START opent een veilige, bestuurbare parade langs opgeslagen eilanden; de Pixelpoort ontgrendelt `pixelCrown` en het dansfeest. De kast is opnieuw bereikbaar vanaf het eiland, ook bij bestaande saves met een gearchiveerd Game-land.
- Game-land vervangt uitsluitend Gras 4 (`save.land === 24`), tussen Regenboog 3 en Strand 4. Bestaande tegelcodes en de nummering van latere landen blijven gelijk.
- Het uitslagscherm noemt een rondemoment in de gewone tekst, zonder gids of portret. Eilandstukjes kosten 100 blokjes en bezette tegels kunnen niet worden overschreven.
- In de verzamelronde lopen maximaal drie Blox-insecten vrij rond. Ze ontwijken slangenlijven, vluchten voor koppen en groeien niet. Speler en AI groeien per vangst met 10% van hun echte lengte (zonder meloenbonus). WebGL en Canvas delen het geanimeerde blokmodel; in het baasgevecht verschijnen geen insecten.
- In Worstenland heeft gewoon land (1) geen sierboom; de Worstenboom (2) blijft een fruitboom. Dit geldt ook voor bestaande eilanden, zonder savewijziging.
- De HUD markeert de laatste drie seconden van elke tijdelijke power-up. Alleen de achtergrond pulseert; bij verminderde beweging blijft die effen goud.
- Sinds 1.4.0 verlengt een herhaalde appel (+6 s), meloen (+8 s), magneet (+8 s) of ster (+7 s) de resterende duur. Snelheid en kracht stapelen niet; een schild vangt nog steeds één treffer op.
- Versie 1.3.0 vult de slangenkeuze aan tot 27 skins met Graaf Frikandel, De WCobra en Sokzilla. Ze staan achteraan zodat opgeslagen skinnummers hetzelfde blijven.
- Naam en rekengroep staan direct zichtbaar boven de slangenkeuze; wijzigingen worden lokaal bewaard. De speelknoppen staan direct onder de slangen.
- Zet voor elke nieuwe speelversie bovenaan `releases` in `index.html` het nummer en een korte Nederlandse zin voor spelers. Verhoog het laatste getal voor fixes en het middelste voor nieuwe functies. Het titelscherm en Info → Wat is er nieuw? gebruiken allebei deze lijst.
- Bij moeilijkere sommen voor groep 5 en 6 delen de afleiders waar mogelijk het eindcijfer van de uitkomst. Kleine tafels en sommen voor groep 4 houden nabije antwoordopties.
- Staartroof geldt alleen voor de speler in de verzamelronde. Een grotere, onbeschermde AI-slang heeft een gouden staart (maximaal twaalf segmenten). Een hap verplaatst maximaal vijf echte lengtepunten naar de speler; de beroofde slang reageert twee seconden. Respawn en eindbaasregels zijn ongewijzigd.
- Sinds 1.6.0 blijft gewoon land (1) in alle werelden vrij van objecten, ook op Gras. Alleen geplante bomen (2) leveren fruitbomen op in de arena. Bestaande saves hoeven niet te worden omgezet.
- **Goedgekeurde speelversie:** de tag `speelversie-baasbalans` markeert de versie met optioneel rekenen en de door de familie gespeelde eindbaasbalans. Gebruik die bij toekomstige updates als vergelijkingspunt: de baas mag je afsnijden, maar niet van achteren inhalen; met een boost kun je afstand maken. De familie vindt deze moeilijkheid geschikt voor kinderen.
- De baas snijdt de route af en jaagt ook langs de rand, maar gaat nooit sneller dan de kruissnelheid van de speler (ook niet boos of op turbo). Een spelersboost kan afstand opbouwen. Direct kopcontact met een langere baas is fataal zonder bescherming; contact met nek of lijf houdt de gewone bijtschade.
- De rekenbol is vervangen door de rekenplus: vijf zwevende turquoise blokjes, met dezelfde plusvorm in WebGL, de Canvas-terugval en op het somkaartje. De beloning blijft +20%.
- Een kleinere slang bijt alleen geraakte baasdelen weg. Happen volgt de afgelegde afstand vanaf de vorige beet, niet een timer. Overlap van de eerste 16 eigen lijfstukjes rond de bijtplek verkort de benodigde afstand tot een derde. De kop moet steeds raak zijn; stilstaan levert geen nieuwe hap op.
- De veldsom tekent de rekenplus of geopende schatkist met dezelfde Blox-icoontjes als de speluitleg. De open kist deelt palet en onderkant met de gesloten kist in de arena. Het plaatje vangt geen stuurinvoer af.
- Rekenen staat standaard uit. `save.mathGroup` onthoudt groep 4, 5 of 6; op het resultaatscherm geeft één optionele goede som 100 extra blokjes. De gewone beloning is dan al opgeslagen.
- In rekenmodus wisselt vanaf seconde 4 elke 7 seconden de vondst in de buurt van de speler: vijf vraagtekenbollen (+20% van je echte lengte bij goed antwoorden) en drie schatkisten (+100 blokjes) per verzamelronde. Bij de baas verschijnt elke 8 seconden alleen een bol. Er staat nooit meer dan één som open; de kaart verdwijnt na 12 speelseconden zonder pauze of straf. De eindbaassom op het resultaatscherm heeft geen tijdslimiet.
1. `af6ce8c`: het basisspel.
   - 22 skins (kat, Pac-Man, creeper, …).
   - Rondes van 60s, daarna een eindbaas (500, 800, 1000, +300 per level).
   - Blokjes: winnen 1000, verliezen 200.
   - Een eiland bouwen (5x5), met nieuwe landen: gras → strand → woestijn → lava → sneeuw → snoep → maan → regenboog.
   - Moeilijkheid verlaagd en spawn-holletjes met waarschuwing.
   - Vegen op de iPad, fruit-power-ups en "Marcus" in de titel.
   - Bugfix: de stuurrichting driftte.
2. `60a688b` … `6d072ce`: de review-punten 1–7.
   - Eerlijke baas.
   - Geluid en muziek (Web Audio).
   - Echt baasgevecht: bijt in zijn lijf, niet in zijn kop; boze fase.
   - Combo's en sterren.
   - Skins vrijspelen en kopen.
   - Eiland: bouwgereedschap, huisdieren en galerij.
   - Pauze, grote knoppen en een uitleg met plaatjes.
   - Verrassingen: gouden bol, 🧲 magneet, 🛡️ schild en gevaarlijke zones per land.
3. `5029e6a`: uitleg achter ℹ️ (een help-modal) en een overwinningsfeest met explosie, kroon en vuurwerk (`G.mode='victory'`).
4. `7951b0c`: wat je op het eiland bouwt, verschijnt in het speelveld (`makeField`):
   - 🌳 Fruitbomen.
   - 🏰 Muren: niet dodelijk, je glijdt erlangs.
   - 💧 Vijvers: je wordt traag.
   - 🌸 Bloemenveld: daar groeien bolletjes.
   - 🏠 Huisjes: daar kruipen kleine slangetjes uit.

   Alleen het land waar je nu aan bouwt telt.
6. Blox als standaardstijl. Daarna: snelheid ×1,5 voor alle slangen (`SPEED` in `moveSnake`; de draaisnelheid gaat mee, zodat bochten even krap blijven). De baasbot wint nu in ongeveer 20–28s.
5. Daarna: de **Blox-stijl** (Roblox-achtig), plus `tools/` en dit bestand. Zie hieronder.

## Blox-stijl (Roblox-look)
- Blox is de enige stijl. Oude stijlvoorkeuren en URL-opties worden genegeerd; de rest van de save blijft behouden.
- Hoe het werkt:
  - `SQ=true` laat `circ`/`ell` afgeronde vierkanten tekenen. Zo worden alle `HEADS` vanzelf blokkig.
  - `drawHead` tekent in Blox een donker blok onder het hoofd als "dikte". Pac-Man heeft een eigen vierkante vorm.
  - `cube()` tekent een blokje: bovenkant, donkere voorkant en een glans.
  - Lijfsegmenten zijn blokjes. `drawStuds()` zet noppen op de rug, op elk 4e segment, in een tweede tekenronde.
  - De grond is een noppenplaat: een gecachete 150px-tegel (`groundTile`), getekend met `drawImage`. De rand is rood met wit gestreept.
  - Bolletjes zijn blokjes. Bomen, huisjes en deeltjes zijn blokkig, muren hebben noppen. Fruit krijgt een lichtstraal.
  - Elke slang heeft een naamkaartje (`nameOf()`). Het menu bewaart `save.playerName` lokaal; leeg of afwezig betekent "Marcus". Dit is een weergavenaam, geen apart spelersprofiel. AI-slangen houden hun gamer-namen.
  - `hud()`: pillen voor lengte, tijd, blokjes en combo, een **ranglijst (SPELERS/LENGTE)** en een afgeronde balk voor de eindbaas.
  - In het menu: een gekanteld titellogo met een rood "BLOX"-label, donkere kaarten en platte knoppen (groen `#00b06f`, blauw `#335fff`).
  - Op het eiland: noppen op de tegels en blokkige huisdieren.
- Bewust niet gedaan: geen echte Roblox-logo's, assets of geluiden (merk/copyright).

## WebGL
- `frameArena()` begrenst de zoom en camerapositie in de gedraaide schermassen. Bij volledig overzicht blijft de arena gecentreerd met een kleine leesmarge; muissturing gebruikt de geprojecteerde positie van de kop, niet het schermmidden.
- De schermvullende knop gebruikt de Fullscreen API op het hele document, met WebKit-ondersteuning voor iPad. Ontbreekt die optie, dan verschijnt een tip voor starten via het beginscherm.
- Na Regenboog volgt `secondLap`: Oerwoud → Fabriek → Paddenstoelenbos → Worstenland → Schaduwland → Begraafplaats → Discoland → Snot- en Slijmland → Koekjesland → Kerstland → Paaseierenland → Muziekland → Piratenland → Sterrenhaven → Moddereiland. Daarna volgt Regenboog 3; de landindices blijven gelijk. Molshopen gebruiken de huisjestegel (3); de Regenworm en Nevelridder gebruiken de gewone winkel en beloningen.
- `propThemes` en `themedModel` geven de bouwtegels 2, 3, 5 en 6 per land een uiterlijk en naam. Eiland en arena delen de modellen; `themedSprite` tekent ze zonder WebGL. Tegelcodes, kosten en effecten veranderen niet.
- `voxelHeadCenter` en `headScreen` plaatsen het kopblok en het gezicht iets naar voren langs de speelrichting. Dit is alleen visueel: gebruik de echte slangenpositie voor botsingen en besturing.
- De WebGL-arena heeft een vaste horizontale draaiing van 6° (`arenaYaw`); besturing en overlays gebruiken dezelfde transformatie. `voxelBody` tekent tussen ketenpunten met gedeelde schuine uiteinden, zodat lijfblokken in bochten geen overlappende bovenvlakken krijgen.
- De arena kijkt vanaf 30° boven de grond. Gebruik dezelfde `TILT` voor projectie en besturing. De eilandcamera heeft een eigen hoek voor het selecteren van bouwtegels.
- Blox gebruikt nu `getVoxels()` voor de arena en het eiland: gekantelde orthografische camera, belichte kubussen, dieptebuffer en één instanced draw per scène. De geometrie gebruikt dezelfde wereldcoördinaten als besturing, botsingen en bouwen; `voxelIsland` houdt de bestaande ruitcentra aan.
- Canvas 2D verzorgt portretten, effecten, bediening en HUD. Zonder bruikbare WebGL-instancing tekent Canvas ook de Blox-wereld en projecteert het dezelfde 3D-speelkoppen. Geen CDN, extra spelbestand of wijziging in het opslagformaat.
- `python3 tools/check_webgl.py` controleert in Chrome de echte shader, overlappende geometrie, spelverloop en de fallback met WebGL uit. Stel `CHROME` in voor een andere browserlocatie. Controle op een fysieke iPad en Chromebook staat nog open.

## Ideeën / nog niet gedaan
- Testen op een echte iPad, met Marcus (7) en een kind van ongeveer 10.
- Blox: eigen geluiden, blokkige kroon of trofee, een "laadscherm", emotes.
- Andere ideeën:
  - Mogelijk laten meetellen van eilanden die al af zijn.
