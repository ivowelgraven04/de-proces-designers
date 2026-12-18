---
title: "Case: hoe een loodgietersbedrijf 6 uur per week terugwon met één Make-scenario"
slug: "case-hoe-een-loodgietersbedrijf-6-uur-per-week-terugwon-met-een-make-scenario"
date: "2026-12-18"
excerpt: "Een loodgietersbedrijf met 80 leads per week verloor omzet door trage opvolging. Met één Make-scenario werd de reactietijd teruggebracht van 4 uur naar enkele minuten."
heroImage: "https://images.unsplash.com/photo-1676210134190-3f2c0d5cf58d?ixid=M3w5MzMyNDV8MHwxfHNlYXJjaHwxfHxwbHVtYmVyJTIwdmFuJTIwd29ya3xlbnwxfDB8fHwxNzk3NTk0OTExfDA&ixlib=rb-4.1.0&w=1600&q=80&fm=jpg&fit=crop"
heroImageAlt: "a man fixing a water heater in a room"
heroImageCredit: "Foto door Timur Shakerzianov op Unsplash"
tags: ["Automatisering", "Leadgeneratie"]
sector: "algemeen"
postType: "case-study"
readingTime: 6
author: "De Proces Designers"
---

## De uitgangssituatie: 80 leads per week, 4 uur reactietijd

Een loodgietersbedrijf uit Midden-Nederland, 12 monteurs, actief in een straal van 40 kilometer rond Utrecht. Een gezond bedrijf, goed draaiende website, voldoende aanvragen. Op papier niets om over te klagen.

In de praktijk liep het vast op één punt: de opvolging van leads.

De situatie was als volgt:

- **80 tot 100 formulierinzendingen per week** via de website (noodgevallen, offerte-aanvragen, onderhoudscontracten)
- Alle leads kwamen binnen op een gedeelde mailbox
- De planner typte ze handmatig over in **Pipedrive** (hun CRM)
- Vervolgens belde of appte de planner de klant terug
- Gemiddelde reactietijd: **ruim 4 uur** (en in het weekend vaak de dag erna)
- De planner was hier dagelijks 1 tot 1,5 uur mee bezig

Het grote probleem: bij spoedklussen (lekkage, verstopping, storing) kiest de klant gewoon voor de volgende loodgieter die wél binnen 10 minuten belt. De eigenaar schatte dat ze zo minstens 15 tot 20 leads per week kwijtraakten aan de concurrentie. Bij een gemiddelde orderwaarde van €280 per klus liep er dus structureel een flinke omzet weg.

En dan hebben we het nog niet eens over de administratieve rompslomp. Elke lead moest twee of drie keer worden aangeraakt voordat er iets mee gebeurde. Fouten in postcodes, verkeerd ingevoerde telefoonnummers, dubbele invoer — het hoorde erbij.

De vraag was simpel: **hoe zorgen we dat elke lead binnen enkele minuten in het juiste systeem staat, de juiste monteur een melding krijgt, en de klant direct een persoonlijk bericht ontvangt — zonder dat er een mens tussen zit?**

## De aanpak: één Make-scenario, vier systemen

We hebben bewust gekozen voor één samenhangend scenario in plaats van losse integraties. De reden: bij losse koppelingen krijg je al snel een versnipperd landschap waarin niemand meer weet waar een fout optreedt. Eén scenario, één centrale plek.

### Waarom Make en niet Zapier

Een vraag die we vaak krijgen. Op papier doen beide tools hetzelfde: systemen aan elkaar knopen zonder te programmeren. In de praktijk zit het verschil in de prijsstructuur.

Zapier rekent per **task** (elke stap in een flow). Make rekent per **operation**, maar laat je veel meer doen binnen één scenario. Bij 80 leads per week, waarbij elke lead door 8 tot 12 stappen loopt, loopt Zapier al snel op naar €70 tot €100 per maand. Hetzelfde volume draait bij Make voor ongeveer €18 per maand op het Core-abonnement.

Daarnaast heeft Make betere routing (voorwaardelijke paden), uitgebreidere error handling en fijnere datamanipulatie. Voor volumes vanaf 50 leads per week is Make voor de meeste bedrijven de verstandigere keuze.

### Het scenario, stap voor stap

Het scenario verbindt vier systemen: het webformulier (Gravity Forms op WordPress), Pipedrive, de WhatsApp Business API (via 360dialog) en Google Agenda.

De flow ziet er zo uit:

1. **Lead komt binnen** via het webformulier op de website
2. **Make pakt de data op** via een webhook (geen vertraging, direct push)
3. **Lead-scoring draait automatisch** op basis van twee variabelen: postcode en klustype
4. **Pipedrive krijgt een nieuwe deal** met de juiste pipeline, eigenaar en labels
5. **WhatsApp-bericht gaat direct naar de klant** met een bevestiging en een tijdsindicatie
6. **De dichtstbijzijnde beschikbare monteur krijgt een pushmelding** op WhatsApp met de klusdetails en een link naar Google Maps
7. **Google Agenda wordt bijgewerkt** zodra de monteur bevestigt
8. **Error-notificatie** gaat naar een aparte Slack-kanaal als er iets misgaat

### De lead-scoring op postcode en klustype

Dit is een stuk dat we vaak zien ontbreken bij bedrijven die zelf iets bouwen. Niet elke lead is gelijk.

We hebben een eenvoudig scoresysteem opgebouwd:

- **Klustype**: spoedklussen (lekkage, verstopping) kregen prioriteit A, offerte-aanvragen voor nieuwbouw of renovatie prioriteit B, onderhoudscontracten prioriteit C
- **Postcode**: binnen een straal van 15 km van het hoofdkantoor kreeg een "green zone"-tag, 15-40 km een "yellow zone"-tag, verder weg een "red zone" met vraag om bevestiging

Een prioriteit A-lead in de green zone werd direct toegewezen aan de dichtstbijzijnde monteur met vrije agenda. Een prioriteit C-lead in de red zone ging naar een aparte offerte-wachtrij die de planner één keer per dag doorloopt.

Zo voorkom je dat monteurs 45 minuten rijden voor een klus van €90, en zorg je dat spoedklussen ook écht spoed krijgen.

### De WhatsApp-template

De eerste WhatsApp naar de klant is cruciaal. Die bepaalt of iemand gerustgesteld is of alsnog een concurrent belt. De template die we uiteindelijk hebben gebruikt:

> *"Hoi {{voornaam}}, bedankt voor je aanvraag voor {{klustype}} op {{adres}}. We hebben je bericht ontvangen om {{tijd}} en sturen zo snel mogelijk een monteur. Je krijgt binnen 15 minuten een reactie van {{monteur_naam}}. Mocht het heel dringend zijn, bel dan direct {{telefoonnummer}}."*

Kort, persoonlijk, met concrete verwachting. En altijd een belnummer als fallback — want niet iedereen vindt WhatsApp fijn.

### De fallback bij niet-reageren

Dit is het stuk dat vaak over het hoofd wordt gezien. Wat als de toegewezen monteur niet binnen 10 minuten reageert? Dan heb je nog steeds geen bevestigde afspraak.

In het scenario hebben we een **timer-stap** ingebouwd. Reageert de monteur niet binnen 10 minuten, dan gaat de lead automatisch door naar monteur nummer 2 (op basis van afstand). Reageert die ook niet binnen 10 minuten, dan krijgt de eigenaar persoonlijk een melding in Slack én per sms. Zo valt er nooit een lead tussen wal en schip.

## De resultaten na 8 weken

De cijfers na twee maanden draaien:

- **Reactietijd**: van gemiddeld 4 uur naar **3 minuten** (gemeten over alle leads, 24/7)
- **Tijdsbesparing op administratie**: **6 uur per week** voor de planner
- **Conversie lead → afspraak**: van 23% naar **38%**
- **Omzet uit spoedleads** steeg met circa **€4.800 per maand** (geschat op basis van extra geboekte afspraken)
- **Terugverdientijd van het project**: **6 weken**

Vooral die conversiesprong is interessant. Alleen al door sneller te reageren en direct een persoonlijke WhatsApp te sturen, hield het bedrijf veel meer leads vast die anders naar de concurrent waren gelopen.

De planner is daarnaast doorgegroeid naar een actievere rol in offertetrajecten — niet langer bezig met overtypen, maar met opvolgen van B- en C-leads waar écht aandacht nodig is.

## Drie lessen die voor elk servicebedrijf gelden

Dit project leek achteraf eenvoudig, maar de weg ernaartoe leverde een paar inzichten op die voor elk lokaal servicebedrijf relevant zijn.

### 1. Begin met één proces, niet met alles tegelijk

De verleiding is groot om in één keer álles te automatiseren: leads, facturatie, planning, voorraad, klanttevredenheid. Niet doen. Pak het proces dat het meeste pijn geeft en bouw daar één strakke flow omheen.

Pas als die werkt en stabiel draait, ga je naar het volgende. Bij dit bedrijf was lead-opvolging de duidelijkste bottleneck. Nu dat loopt, kijken we in fase twee naar automatische offertes en herinneringen voor onderhoudscontracten.

### 2. Bouw altijd error-notificaties in

Automatisering die werkt zonder monitoring is een tikkende tijdbom. Op een dag verandert een API, of Pipedrive doet een update, of het webformulier krijgt een nieuw veld — en opeens vallen er leads weg zonder dat iemand het merkt.

In elk scenario dat we bouwen zit een **error handler** die bij problemen direct een melding stuurt naar Slack of mail. Zo zie je binnen minuten als er iets misgaat en kun je ingrijpen voordat er omzet wegloopt.

### 3. Documenteer eerst het handmatige proces

Dit is misschien wel de belangrijkste les. Voordat je gaat automatiseren, moet je exact weten hoe het proces nu werkt. Welke stappen? Welke uitzonderingen? Welke beslissingen neemt een mens, en op basis waarvan?

Bij dit project zijn we begonnen met een middag meekijken bij de planner. Pen en papier. Elke stap opschrijven, elke "ja, maar meestal..." noteren. Pas daarna in Make bouwen.

Waarom? Omdat je anders rotzooi automatiseert. Een proces dat handmatig rammelt, rammelt digitaal nog harder — alleen dan sneller en op grotere schaal.

---

Herken je deze situatie? Veel servicebedrijven lopen tegen dezelfde muur aan: genoeg leads, maar te weinig tijd of structuur om ze goed op te volgen. Wil je weten welke processen in jouw bedrijf zich lenen voor automatisering en wat je realistisch kunt besparen? [Plan een gratis strategiegesprek](#) — we kijken samen naar je huidige flow en geven concreet advies, zonder verplichtingen.
