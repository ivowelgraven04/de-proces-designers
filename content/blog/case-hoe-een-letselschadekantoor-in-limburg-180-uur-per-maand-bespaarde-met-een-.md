---
title: "Case: hoe een letselschadekantoor in Limburg 180 uur per maand bespaarde met één CRM-automatisering"
slug: "case-hoe-een-letselschadekantoor-in-limburg-180-uur-per-maand-bespaarde-met-een-"
date: "2026-12-24"
excerpt: "Een letselschadekantoor in Limburg verloor 73 uur per maand aan \"hoe staat mijn zaak?\"-telefoontjes. Met één slimme CRM-automatisering draaiden ze dat volledig om — zo pakten ze het aan."
heroImage: "https://images.unsplash.com/photo-1780733065500-4284d227f58c?ixid=M3w5MzMyNDV8MHwxfHNlYXJjaHw1fHxsZWdhbCUyMG9mZmljZSUyMGRvY3VtZW50c3xlbnwxfDB8fHwxNzk4MTE3NzAwfDA&ixlib=rb-4.1.0&w=1600&q=80&fm=jpg&fit=crop"
heroImageAlt: "Two smiling men shake hands across an office desk"
heroImageCredit: "Foto door Md Ishak Rahman op Unsplash"
tags: ["Automatisering", "Leadgeneratie", "Niche"]
sector: "letselschade"
postType: "case-study"
readingTime: 7
author: "De Proces Designers"
---

## De uitgangssituatie: een kantoor dat verzuipt in status-updates

Het kantoor waar deze case over gaat is een middelgroot letselschadebureau in Limburg, gespecialiseerd in verkeers- en arbeidsongevallen. Elf dossierbehandelaars, een praktijkmanager, twee medisch adviseurs op afroep en ongeveer 340 lopende dossiers op enig moment. Een gezond kantoor, met een goede reputatie in de regio en een stabiele instroom via Google, verwijzingen van huisartsen en wat samenwerkingen met letselschade-zoekers.

Op papier liep het goed. In de praktijk liep het vast.

De praktijkmanager hield al een paar maanden bij hoeveel inkomende telefoontjes er per dag binnenkwamen met één variant van dezelfde vraag: *"Ik hoor al een tijd niks, hoe staat het met mijn zaak?"* Gemiddelde: **14 telefoontjes per dag**. Op maandagen piekte het richting de 20. Elk telefoontje kostte een dossierbehandelaar grofweg 10 tot 20 minuten: dossier erbij pakken, laatste correspondentie met de verzekeraar en medisch adviseur nalopen, cliënt geruststellen, aantekening maken.

Reken het even door: 14 telefoontjes × 15 minuten × 21 werkdagen = **ruim 73 uur per maand** aan puur status-communicatie. En dat is alleen de telefoon. Daarnaast kwamen er dagelijks e-mails binnen met dezelfde strekking, en appjes via de privénummers van de behandelaars (want ja, die werden gedeeld "voor spoedgevallen").

De gevolgen waren voelbaar:

- Dossierbehandelaars kwamen niet toe aan inhoudelijk werk
- Reactietijden op échte juridische vragen liepen op
- De praktijkmanager had geen zicht meer op werkdruk
- En het pijnlijkste: de **NPS was gezakt naar 32**

Die NPS was een schok. Het kantoor werd door cliënten geroemd om zijn juridische kwaliteit, maar in de open antwoorden was de rode draad glashelder: *"Ik werd goed geholpen, maar ik moest alles zelf blijven navragen."* Cliënten voelden zich vergeten tijdens de maandenlange stiltes die inherent zijn aan een letselschadetraject.

## De analyse: stilte is geen leegte, het is onzichtbare activiteit

Voor we ook maar één tool aanraakten, zijn we met de praktijkmanager en drie senior behandelaars gaan zitten om één vraag te beantwoorden: *waar zitten de stilte-momenten in een gemiddelde letselschadezaak, en wat gebeurt er dan achter de schermen?*

We maakten samen een tijdlijn van een gemiddeld middenzwaar dossier (whiplash na kop-staartbotsing, niet-complex). Wat bleek: tussen de ene concrete mijlpaal en de andere zaten gemiddeld **4 tot 9 weken stilte voor de cliënt**, terwijl er voor het kantoor wel degelijk van alles gebeurde:

- Aansprakelijkstelling verstuurd → 3 tot 6 weken wachten op reactie verzekeraar
- Medische machtiging opgevraagd → 2 tot 4 weken wachten op huisarts/ziekenhuis
- Medische expertise aangevraagd → 6 tot 12 weken wachten op rapport
- Voorschotverzoek → 2 tot 5 weken wachten op uitkering

Die stilte-momenten waren het probleem. Niet de inhoud, niet de kwaliteit, niet de snelheid van het werk zelf. Het probleem was dat de cliënt in die weken géén idee had wat er gebeurde — terwijl het kantoor exact wist welke status elk dossier had.

Dat is een communicatieprobleem, geen juridisch probleem. En communicatieproblemen kun je automatiseren.

## De aanpak: Pipedrive + Make + WhatsApp Business API

### Waarom deze stack, en niet HubSpot

Het kantoor overwoog aanvankelijk HubSpot, omdat dat de bekendste naam was. We hebben ze dat ontraden. Met 11 behandelaars + 3 ondersteunende functies zit je bij HubSpot (Sales Hub Professional) al snel op ruim €800 per maand, zonder dat je features gebruikt die je niet nodig hebt. Voor een dossiergedreven organisatie die geen complexe marketingautomatisering nodig heeft, is dat weggegooid geld.

We kozen voor **Pipedrive** als basis (€39 per seat per maand op het juiste plan), **Make** voor de automatiseringslaag (€29 per maand), en de **WhatsApp Business API** via 360dialog voor de cliëntcommunicatie (ongeveer €50 per maand plus conversatiekosten). Totale toolingkosten: minder dan de helft van HubSpot, en infinitely meer flexibel.

### Waarom WhatsApp, en niet alleen e-mail

Voor de start hebben we twee weken een a/b-test gedaan op de bestaande cliëntcommunicatie. De cijfers logen er niet om:

- **E-mail openrate:** 38%
- **WhatsApp-openrate:** 94%
- **Gemiddelde responstijd e-mail:** 11 uur
- **Gemiddelde responstijd WhatsApp:** 23 minuten

Letselschadecliënten zijn vaak van wat oudere leeftijd, hebben pijn, zijn gestrest, en zitten niet achter een laptop mailen te checken. Ze zitten op de bank met hun telefoon. WhatsApp voelt persoonlijk, directer, en past bij hoe mensen in 2024 communiceren met hun huisarts, kapper en garage. E-mail bleef bestaan voor formele stukken (voorschotbevestigingen, afsluitende correspondentie), WhatsApp werd het kanaal voor statusupdates.

### Hoe het systeem werkt

In Pipedrive is elke zaak een "deal" met een vaste pipeline van 14 stages, gemapt op de echte juridische workflow van het kantoor. Elke keer dat een behandelaar een dossier naar een volgende stage sleept — of een specifiek veld invult (bijvoorbeeld "datum medische expertise aangevraagd") — vuurt Make een scenario af.

Dat scenario doet drie dingen:

1. Haalt de juiste template-tekst op (we schreven er 23, voor elke mogelijke mijlpaal)
2. Personaliseert met naam cliënt, naam behandelaar, verwachte vervolgtermijn
3. Verzendt via WhatsApp Business API, met e-mail als fallback als het nummer niet geregistreerd is

Een voorbeeld van wat een cliënt nu automatisch ontvangt:

> *"Hallo mevrouw Jansen, uw dossierbehandelaar Mark heeft vandaag de medische expertise bij de onafhankelijk arts aangevraagd. De gemiddelde doorlooptijd hiervoor is 8 tot 12 weken. U hoeft niets te doen — we nemen zelf contact met u op zodra het rapport binnen is. Mocht u in de tussentijd vragen hebben, kunt u gewoon op dit bericht reageren."*

Cruciaal detail: elk bericht geeft **expliciet aan wanneer de cliënt weer iets kan verwachten** en **wat er in de tussentijd gebeurt**. Dat ene zinnetje elimineert 80% van de "waar-blijft-mijn-zaak"-telefoontjes.

## Het resultaat na 6 maanden

De cijfers na een half jaar zijn concreet en meetbaar:

- **Inkomende status-telefoontjes:** van 14 naar **3 per dag** (-79%)
- **Tijdsbesparing dossierbehandelaars:** **180 uur per maand** (grofweg 1 FTE)
- **NPS:** van **32 naar 61** (+29 punten)
- **Doorverwijzingen vanuit bestaande cliënten:** **+22%** in de laatste 3 maanden van de meetperiode
- **Gemiddelde reactietijd op werkelijke juridische vragen:** van 11 uur naar onder de 2 uur

Die 180 uur per maand is niet gebruikt om personeel weg te bezuinigen. Twee behandelaars pakken nu structureel meer complexe dossiers op, de praktijkmanager heeft tijd vrijgespeeld voor kwaliteitsbewaking, en één senior begeleidt nieuwe mensen intensiever. De capaciteit is dus niet verdwenen — hij is verschoven naar werk dat marge oplevert.

De NPS-sprong was het meest verrassende resultaat. Je zou denken dat geautomatiseerde berichten juist afstandelijker voelen, maar het tegenovergestelde gebeurde. In de open feedback kwam steeds terug: *"Ik voel me goed geïnformeerd"*, *"Ik weet altijd waar ik aan toe ben"*, *"De communicatie is top."* Mensen vinden het niet erg dat een bericht geautomatiseerd is — ze vinden het erg om in het ongewisse te zitten.

En die 22% meer doorverwijzingen? Dat is uiteindelijk de klapper. Een letselschadekantoor leeft deels op mond-tot-mondreclame. Een tevreden cliënt die zijn oom-met-arbeidsongeval doorstuurt, is ongeveer de goedkoopste lead die er bestaat. Een NPS van 61 betekent simpelweg dat die machine weer begint te draaien.

## Drie lessen die voor elk letselschadekantoor gelden

### 1. Begin bij de meest gestelde vraag van je cliënten

Niet bij "wat kunnen we automatiseren?", maar bij "waar krijgen we het vaakst dezelfde vraag over?" In dit geval: statusupdates. In andere kantoren is het misschien "hoe hoog wordt mijn smartengeld?" of "wanneer krijg ik mijn eerste voorschot?" Die herhalingsvraag is altijd je startpunt, omdat daar de grootste tijdwinst én de grootste cliënttevredenheid-winst zit.

### 2. Automatiseer de wacht-momenten, niet de actie-momenten

Dit is de belangrijkste les. Iedereen denkt bij automatisering aan het automatiseren van het werk zelf — contracten opstellen, berekeningen maken, aansprakelijkstellingen schrijven. Dat werkt in de letselschadepraktijk zelden goed, omdat elk dossier juridisch nuance vraagt. Maar de stilte tussen de actiemomenten? Die kun je 100% automatiseren, zonder enig kwaliteitsverlies. Sterker nog: met kwaliteitswinst, omdat cliënten zich beter geïnformeerd voelen dan wanneer een drukke behandelaar het er zelf bij moet doen.

### 3. Meet altijd op tijd én op tevredenheid

Veel kantoren meten alleen efficiency (uren, zaken per behandelaar, doorlooptijd). Dat is de helft van het verhaal. Als je automatisering invoert en je meet alleen op tijd, mis je het grootste effect: wat het doet met je cliëntbeleving. Een NPS-meting kost je 15 minuten per kwartaal om op te zetten en geeft je het eerlijkste beeld van wat je automatisering écht oplevert. In deze case was de NPS-stijging voor de directie uiteindelijk belangrijker dan de tijdsbesparing, omdat het direct vertaalde naar meer doorverwijzingen en dus omzet.

---

Herken je deze situatie in je eigen kantoor — behandelaars die verzuipen in status-telefoontjes, cliënten die zich vergeten voelen tijdens de medische wachttijden? Dan is het de moeite waard om eens door te rekenen wat jouw stilte-momenten kosten. Je kunt vrijblijvend een strategiegesprek inplannen; we kijken dan samen waar bij jullie de grootste tijdwinst zit.
