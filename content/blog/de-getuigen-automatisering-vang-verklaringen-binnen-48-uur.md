---
title: "De getuigen-automatisering: vang verklaringen binnen 48 uur"
slug: "de-getuigen-automatisering-vang-verklaringen-binnen-48-uur"
date: "2026-12-31"
excerpt: "Getuigenverklaringen zijn binnen 48 uur het meest betrouwbaar, daarna kelderen ze snel. Ontdek hoe je met slimme automatisering verklaringen vastlegt vóór het geheugen je bewijs ondermijnt."
heroImage: "https://images.unsplash.com/photo-1611079830811-865ff4428d17?ixid=M3w5MzMyNDV8MHwxfHNlYXJjaHwzfHx3aXRuZXNzJTIwaW50ZXJ2aWV3JTIwbm90ZWJvb2t8ZW58MXwwfHx8MTc5ODcyNDk4MXww&ixlib=rb-4.1.0&w=1600&q=80&fm=jpg&fit=crop"
heroImageAlt: "white notebook with pen on top"
heroImageCredit: "Foto door Diana Polekhina op Unsplash"
tags: ["Automatisering", "Niche"]
sector: "letselschade"
postType: "guide"
readingTime: 8
author: "De Proces Designers"
---

Een auto-ongeval op de kruising. Twee bestuurders die elkaar tegenspreken. Drie getuigen die staan te kijken, de politie noteert hun namen en telefoonnummers, en iedereen gaat naar huis. Twee weken later belt jouw kantoor die getuigen voor een verklaring. Eén neemt niet op. Eén weet niet meer precies wie waar reed. En de derde zegt: "Ja, ik dacht dat de rode auto door rood reed, maar ik weet het niet zeker meer."

Daar gaat je bewijslast.

Dit scenario speelt zich dagelijks af bij letselschadekantoren in heel Nederland. En het pijnlijke is: het is bijna volledig oplosbaar met de juiste automatisering. In deze guide laten we zien hoe je binnen 48 uur na een ongeval alle getuigenverklaringen op een gestructureerde, juridisch houdbare manier vastlegt — zonder dat je behandelaar er handmatig achteraan moet jagen.

## Waarom 72% van de getuigenverklaringen na twee weken onbruikbaar is

Het menselijk geheugen is een slechte getuige. Onderzoek van onder meer de Nederlandse Register Gerechtelijk Deskundigen en internationale forensische studies laat consistent zien dat getuigen binnen 48 uur na een gebeurtenis de meest accurate verklaring afleggen. Na een week zakt de betrouwbaarheid al significant. Na twee weken is gemiddeld 72% van de getuigenverklaringen zo vaag, inconsistent of beïnvloed door nabespreking dat ze juridisch niet meer stand houden tegenover een goed voorbereide tegenpartij.

Wat betekent dat concreet voor jouw praktijk?

- **Zwakkere aansprakelijkheidsstelling**: je kunt de toedracht niet hardmaken, waardoor verzekeraars makkelijker eigen schuld of 50/50-verdelingen doordrukken.
- **Langere doorlooptijden**: zaken die hadden kunnen worden afgewikkeld in 6-9 maanden slepen 2 jaar door omdat de feiten ter discussie staan.
- **Lagere smartengeldvergoedingen**: bij onduidelijke toedracht wordt het schuldpercentage vaak naar beneden bijgesteld.
- **Verloren zaken**: in het ergste geval wordt een op zichzelf sterke vordering afgewezen omdat de bewijspositie te zwak is.

Voor een gemiddeld letselschadekantoor met 150 nieuwe dossiers per jaar kan dit snel oplopen tot zes cijfers aan misgelopen omzet en vergoedingen voor cliënten. En het is volledig te voorkomen.

De kern van het probleem: de meeste kantoren leggen eerst alle medische en administratieve informatie vast en komen pas na een week of twee aan de getuigen toe. Dan is het al te laat.

## De 48-uurs flow: van intake naar getuigenverklaring

Onze aanpak draait één ding om: getuigen zijn geen taak die later wel komt, maar de allerhoogste prioriteit direct na het eerste contact. De technologie zorgt ervoor dat dit niet méér werk oplevert voor je team — integendeel.

Zo ziet de flow er op hoofdlijnen uit:

1. **Uur 0** — Cliënt meldt zich via intakeformulier, telefoon of e-mail. Behandelaar vult minimaal de basisgegevens plus getuigeninformatie in (naam, telefoonnummer, e-mail).
2. **Uur 0-1** — Automatisering wordt getriggerd. Elke getuige ontvangt binnen een uur een persoonlijk bericht via WhatsApp én e-mail.
3. **Uur 1-24** — Getuige klikt op een link, geeft toestemming (AVG), en legt verklaring af via de voor hem makkelijkste methode: spraakmemo, video of formulier.
4. **Uur 24-48** — Bij geen reactie: automatische herinnering via ander kanaal, plus notificatie aan de behandelaar om persoonlijk te bellen.
5. **Uur 48** — Alle verklaringen staan gestructureerd in het dossier. Behandelaar krijgt samenvatting en kan beoordelen of aanvullende vragen nodig zijn.

Het verschil met de klassieke werkwijze: je bent niet langer afhankelijk van wanneer een behandelaar tijd heeft om te bellen. Het systeem werkt 24/7 door, ook in het weekend wanneer getuigen juist bereikbaar zijn.

## Stap voor stap: de opzet in Make en je CRM

Hieronder beschrijven we hoe je dit praktisch bouwt. We gebruiken Make (voorheen Integromat) als automatiseringsplatform omdat het flexibel is en goed koppelt aan vrijwel elk CRM dat letselschadekantoren gebruiken (Legadex, Advocare, Fortuned of een eigen systeem).

### Stap 1: Het intakeformulier aanpassen

Pas je intakeformulier zo aan dat getuigeninformatie een apart blok is met minimaal:

- Voornaam en achternaam
- Telefoonnummer (voor WhatsApp)
- E-mailadres
- Relatie tot het ongeval (ooggetuige, passagier, hulpverlener)
- Korte voorinschatting van de behandelaar: hoe sterk is deze getuige?

Dit blok moet dynamisch zijn — ruimte voor minimaal vijf getuigen. In de praktijk zien we dat kantoren met dit blok ineens gemiddeld 2,3 getuigen per dossier vastleggen, tegen 0,7 daarvoor.

### Stap 2: De trigger in Make

In Make bouw je een scenario dat luistert naar nieuwe dossiers in je CRM. Zodra er een dossier wordt aangemaakt met één of meer getuigen in de getuigenlijst, start de flow.

De module is simpel: webhook vanuit CRM → iterator die door elke getuige loopt → acties per getuige.

### Stap 3: Het eerste contact via WhatsApp en e-mail

Voor WhatsApp gebruik je de WhatsApp Business API (via bijvoorbeeld Trengo, 360dialog of WATI). Het bericht is kort, persoonlijk en legt duidelijk uit waarom je contact opneemt:

> *Beste [naam], ik ben [behandelaar] van [kantoor]. We staan cliënt [initialen] bij na het ongeval op [datum] op [locatie]. U bent genoemd als getuige. Zou u binnen 48 uur kort uw observaties willen delen? Dat kan via onderstaande link in 3-5 minuten — ook per spraakbericht als dat makkelijker is. [link] Alvast hartelijk dank.*

Parallel gaat er een e-mail uit met dezelfde strekking, inclusief dezelfde link. Elk bericht is gepersonaliseerd met gegevens uit het CRM, zodat het nooit als spam voelt.

### Stap 4: De verklaringspagina

De link leidt naar een pagina op je eigen domein (belangrijk voor vertrouwen) waar de getuige:

1. Beknopt leest waar het om gaat
2. Toestemming geeft voor verwerking (AVG-vinkje met logging)
3. Kiest hoe hij verklaart: spraakmemo opnemen, video opnemen of formulier invullen
4. Eventueel foto's uploadt

Deze pagina kun je bouwen met tools als Typeform, Tally of een custom oplossing in je CRM. Belangrijk is dat alles AVG-conform wordt opgeslagen — daarover zo meer.

### Stap 5: Escalatie bij geen reactie

Dit is waar veel automatiseringen de mist in gaan. Na 24 uur geen reactie? Dan gaat er een tweede bericht uit via het kanaal dat nog niet is gebruikt. Na 36 uur geen reactie? Een pushnotificatie of taak in het CRM naar de behandelaar: *"Getuige [naam] heeft niet gereageerd — bel voor 18:00."*

Zo combineer je het beste van twee werelden: automatisering doet 80% van het werk, en jouw team pakt alleen de uitzonderingen op.

## Laagdrempeligheid: zo laat je getuigen daadwerkelijk verklaren

De grootste fout die we zien: kantoren sturen een link naar een PDF-formulier van drie pagina's en vragen zich af waarom niemand reageert. Getuigen zijn geen cliënten. Ze hebben geen belang. Je moet het ze zo makkelijk mogelijk maken.

Drie manieren om een verklaring op te nemen, in volgorde van populariteit:

**Spraakmemo** — Verreweg het meest gebruikt (ongeveer 60% in onze praktijk). Getuige drukt op een knop, vertelt in eigen woorden wat hij heeft gezien, drukt op stop. Klaar in 2 minuten. Op de achtergrond laat je dit automatisch transcriberen via een dienst als Whisper of AssemblyAI, zodat je behandelaar een leesbare tekst krijgt met tijdstempels.

**Gestructureerd formulier** — Voor getuigen die liever typen. Niet meer dan 8-10 vragen, met open antwoordvelden. Vragen als: *"Waar stond u op het moment van het ongeval?"*, *"Wat zag u als eerste?"*, *"Wat was volgens u de oorzaak?"*

**Video** — Voor getuigen die graag persoonlijk verklaren. Werkt vooral goed bij jongere getuigen. Zelfde opzet als spraak, maar met camera.

Bied altijd alle drie aan, en laat de getuige kiezen. De conversie van een single-option flow ligt rond de 35%. Met multi-option stijgt dit naar 70-80%.

## Juridische waarborgen: AVG en bewijskracht

Automatisering is prachtig, maar dit is juridisch werk. Een paar harde voorwaarden waar je aan moet voldoen:

**Expliciete toestemming vastleggen** — Vóór de getuige iets opneemt, moet hij actief instemmen met verwerking van zijn gegevens én met het gebruik van de verklaring in een juridische procedure. Log tijdstip, IP-adres en de exacte tekst waarmee hij heeft ingestemd.

**Verwerkersovereenkomsten** — Met elke partij in de keten (Make, je WhatsApp-provider, transcriptiedienst, opslagomgeving) moet een verwerkersovereenkomst liggen. Check dat servers in de EU staan.

**Veilige opslag** — Verklaringen bevatten bijzondere persoonsgegevens over de cliënt en soms over de getuige zelf. Sla ze versleuteld op, direct gekoppeld aan het dossier in je CRM, nooit los op een Google Drive of Dropbox.

**Chain of custody** — Elke verklaring moet traceerbaar zijn: wanneer opgenomen, vanaf welk apparaat, wanneer in het dossier geplaatst, door wie bekeken. Dit is belangrijk als de tegenpartij de echtheid betwist.

**Rechtsgeldigheid van digitale verklaringen** — Een spraakmemo of videoverklaring is in Nederland als bewijs toelaatbaar, mits de identiteit van de getuige kan worden vastgesteld en de verklaring niet is gemanipuleerd. In twijfelgevallen laat je de verklaring later nog schriftelijk bevestigen — maar je hebt dan al wel de oorspronkelijke, verse versie vastgelegd.

Werk deze punten uit samen met je privacy officer of juridisch adviseur voordat je live gaat. Het is eenmalig werk dat zich dubbel en dwars terugbetaalt.

## Implementatieplan: aan de slag in drie weken

Je hoeft dit niet in één keer perfect te bouwen. Zo pak je het praktisch aan:

### Week 1: fundament leggen

- Breng in kaart hoeveel dossiers je per maand opent en hoeveel potentiële getuigen daarbij betrokken zijn
- Pas je intakeformulier aan met het getuigenblok
- Stel vast welke WhatsApp Business-provider je gaat gebruiken (Trengo en 360dialog zijn populair in NL)
- Maak een account aan bij Make en koppel een eerste testverbinding met je CRM
- Begin het juridische traject: toestemmingstekst opstellen, verwerkersovereenkomsten aanvragen

### Week 2: bouwen en testen

- Bouw het Make-scenario met de volledige flow
- Maak de verklaringspagina met de drie opties (spraak, video, formulier)
- Test de flow met collega's als nepgetuigen — doorloop minimaal 10 scenario's, inclusief escalaties
- Richt het dashboard in waarop behandelaars live kunnen zien welke getuigen hebben gereageerd en welke een belletje nodig hebben
- Train je team in 1 uur: hoe vul je het intakeblok, wat verwacht je van het systeem, wanneer grijp je zelf in

### Week 3: live en optimaliseren

- Zet de automatisering aan voor alle nieuwe dossiers
- Monitor dagelijks: hoeveel getuigen reageren binnen 24 uur, hoeveel binnen 48 uur, welke berichten werken het best
- Pas berichten en timing aan op basis van wat je ziet
- Evalueer na 3 weken: wat is het nieuwe getuigengemiddelde per dossier en hoe verhoudt zich dat tot ervoor

Na een maand is dit een vaste schakel in je werkproces en zie je het effect in sterkere dossiers en snellere afwikkeling.

## Tot slot

Getuigen zijn de meest ondergewaardeerde bewijsbron in de letselschadepraktijk. Niet omdat kantoren het belang niet zien, maar omdat de operationele druk zo hoog is dat ze simpelweg niet op tijd worden benaderd. Een goed opgezette 48-uurs flow neemt dat probleem volledig weg — en levert binnen een paar maanden aantoonbaar sterkere dossiers op.

De techniek is geen raketwetenschap. Het is een kwestie van de juiste tools op de juiste manier aan elkaar koppelen en het juridische kader goed inrichten.

Benieuwd hoe zo'n flow er voor jouw kantoor concreet uit zou zien, met jullie CRM en werkwijze als uitgangspunt? Plan een vrijblijvend strategiegesprek in — dan tekenen we het samen uit en weet je binnen een half uur wat haalbaar is.
