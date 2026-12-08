---
title: "Case: hoe een letselschadekantoor in Gelderland CPL halveerde met een schuld-vraag quiz"
slug: "case-hoe-een-letselschadekantoor-in-gelderland-cpl-halveerde-met-een-schuld-vraa"
date: "2026-12-08"
excerpt: "Een letselschadekantoor in Gelderland verspilde wekelijks uren aan leads die juridisch nergens toe leidden. We bouwden een quiz die vooraf filterde op schuldvraag — en halveerden de kosten per intake."
heroImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixid=M3w5MzMyNDV8MHwxfHNlYXJjaHwyfHxsZWdhbCUyMGNvbnN1bHRhdGlvbiUyMGRvY3VtZW50c3xlbnwxfDB8fHwxNzk2NzUxMzIwfDA&ixlib=rb-4.1.0&w=1600&q=80&fm=jpg&fit=crop"
heroImageAlt: "man writing on paper"
heroImageCredit: "Foto door Scott Graham op Unsplash"
tags: ["Leadgeneratie", "Funnels", "Automatisering"]
sector: "letselschade"
postType: "case-study"
readingTime: 6
author: "De Proces Designers"
---

## Uitgangspunt: veel leads, weinig dossiers

Een letselschadekantoor in Gelderland klopte bij ons aan met een probleem dat we vaker horen in deze sector: er kwamen genoeg leads binnen via Facebook, maar het team liep vast op kwalificatie. Zes juristen, een goedlopende praktijk, en toch het gevoel dat er elke week uren verdwenen in gesprekken die nergens toe leidden.

De cijfers bij aanvang:

- **CPL (cost per lead):** €87 via Facebook Lead Ads
- **Dossier-conversie:** 18% — oftewel: van iedere 100 leads bleken er slechts 18 juridisch haalbaar
- **Kosten per gekwalificeerde intake:** €483
- **Volume:** ongeveer 120-140 leads per maand

Het grootste knelpunt zat niet in de advertentiekosten, maar in wat erná gebeurde. De Facebook Lead Ads leverden contactgegevens op zonder enige vorm van voorkwalificatie. Het team belde elke lead terug — vaak binnen een paar uur, soms binnen een dag — en kwam er dan achter dat de persoon zelf schuldig was aan het ongeval, dat het incident jaren geleden was gebeurd en verjaard, of dat het letsel zo beperkt was dat een zaak aannemen juridisch noch economisch zinvol was.

Voor een jurist die €90-€140 per uur kost, is een gesprek van 20 minuten met een niet-haalbare lead een directe verliespost. Tel daar de administratieve nasleep bij op (notities, dossier aanmaken, afsluiten) en je zit al snel op 30-40 minuten per verloren contact. Met 80+ niet-haalbare leads per maand praat je over bijna een hele werkweek die het team kwijt was aan gesprekken die niets opleverden — behalve frustratie.

De eigenaar had al twee marketingbureaus versleten die beloofden "meer leads" te leveren. Dat was precies niet wat hij nodig had.

## De aanpak: één kwalificatievraag die alles veranderde

Onze analyse was simpel: het probleem zat niet in de hoeveelheid leads, maar in het moment van kwalificeren. Zolang kwalificatie pas gebeurde ná het eerste contact, bleef het team de poortwachter spelen. We moesten die poort naar voren halen.

De oplossing: een quiz funnel van vijf vragen, waarbij de schuldvraag direct als eerste filter diende.

### De vijf vragen

1. **Was u zelf (deels) verantwoordelijk voor het ongeval?** — De kritieke filter. Wie "ja, volledig" antwoordt, krijgt netjes te zien dat we helaas niets kunnen betekenen, met een korte uitleg waarom. Geen contactgegevens, geen lead.
2. **Wat voor type ongeval was het?** — Verkeer, arbeid, medisch, bedrijfsaansprakelijkheid, of anders. Dit bepaalt welke jurist later de intake doet.
3. **Hoe ernstig is het letsel?** — Van lichte klachten tot blijvend letsel of ziekenhuisopname. Niet om mensen weg te filteren, maar om prioritering mogelijk te maken.
4. **Wanneer vond het incident plaats?** — Binnen 3 maanden, 3-12 maanden, 1-3 jaar, langer. De laatste categorie krijgt een waarschuwing over verjaring, maar wordt niet automatisch geweigerd.
5. **Hoe wilt u het liefst contact?** — WhatsApp, telefoon, of e-mail. Met daarbij een voorkeurstijdslot.

Pas na vraag vijf werden naam, telefoonnummer en e-mailadres gevraagd. Belangrijk detail: de quiz was visueel rustig, mobiel-first, en elke vraag stond op een eigen scherm. Geen voortgangsbalk met "nog 4 vragen" — wel een subtiele indicator dat het om een korte check ging.

### De technische stack

Facebook Lead Ads gingen eruit. In plaats daarvan stuurden de advertenties naar een eigen landingspagina met de quiz erop (gebouwd in een Typeform-alternatief dat sneller laadt en beter integreert). De redenen:

- **Volledige controle over het ontwerp en de volgorde** van vragen
- **Betere mobiele ervaring** dan het standaard Facebook-formulier
- **Directe CRM-koppeling** via webhook
- **Ruimte voor vertrouwenselementen** op de landingspagina (lidmaatschap van brancheverenigingen, no cure no pay-uitleg, voorbeelddossiers)

De koppeling met het CRM van het kantoor was essentieel. Zodra iemand de quiz afrondde:

- Werd de lead automatisch aangemaakt in het CRM
- Kreeg de lead een score op basis van de antwoorden (type ongeval × ernst × recentheid)
- Ontving de lead binnen 60 seconden een WhatsApp-bevestiging met de boodschap "We hebben uw gegevens ontvangen en bellen u vandaag nog"
- Kreeg de dienstdoende jurist een pushnotificatie

Die laatste stap — snelheid — bleek achteraf minstens zo belangrijk als de quiz zelf. Meer daarover zo.

## Resultaten na 90 dagen

We lieten het systeem 90 dagen draaien voordat we definitieve conclusies trokken. De eerste twee weken waren vooral kalibreren: biedstrategie op Facebook aanpassen omdat de conversiewaarde veranderde, en de quiz-teksten finetunen op basis van drop-off punten.

De cijfers na 90 dagen, vergeleken met de nulmeting:

| Metric | Voor | Na | Verschil |
|---|---|---|---|
| CPL | €87 | €41 | **−53%** |
| Dossier-conversie | 18% | 37% | **+106%** |
| Kosten per gekwalificeerde intake | €483 | €111 | **−77%** |
| Gemiddelde responstijd | 4,5 uur | 7 minuten | **−97%** |

De terugverdientijd van het hele systeem — bouw, advertentiekosten in de eerste maand, onze fee — kwam uit op zes weken. Vanaf dat moment leverde elke euro ad spend aantoonbaar meer gekwalificeerde intakes op dan voorheen.

Een paar dingen die opvielen:

**De CPL daalde, ondanks een "zwaardere" funnel.** Dat lijkt contra-intuïtief — meer wrijving zou toch moeten leiden tot minder conversies en dus hogere kosten? Wat we zagen: de quiz trok juist mensen aan die serieus naar hun situatie wilden kijken. Toeristen klikten weg bij vraag 1 of 2. Het Facebook-algoritme leerde snel welk type gebruiker daadwerkelijk converteerde en optimaliseerde daarop. Binnen zes weken was de CPL gestabiliseerd op €38-€44.

**Het team kreeg zijn tijd terug.** Juristen rapporteerden dat ze het gevoel hadden "echte zaken" te bespreken in plaats van constant filteren. De interne weerstand tegen marketingleads — die er in dit vak vaak is — verdween binnen een kwartaal.

**Dossiers werden sneller gestart.** Omdat de quiz al veel context verzamelde (type ongeval, ernst, datum), kon de intake efficiënter verlopen. Gemiddeld scheelde dat 10-15 minuten per gesprek.

## Lessen die je kunt generaliseren

Deze case is specifiek voor letselschade, maar de onderliggende principes gelden breder — zeker in sectoren waar niet elke lead evenveel waard is.

### Kwalificeren vóór het contactmoment wint altijd van kwalificeren erna

Elke seconde die een senior professional besteedt aan een niet-haalbare lead is verloren tijd. In letselschade, financieel advies, letselschade-expertise of juridische dienstverlening is die tijd duurder dan welke advertentie-euro dan ook. Een quiz die 60% van de ongeschikte leads er vooraan uitfilterde, leverde netto meer op dan een funnel die "maximaal volume" nastreefde.

### De "duurdere" lead met quiz is netto goedkoper

Als je puur naar CPL kijkt, kan een quiz funnel in andere sectoren juist duurder uitpakken per lead. Wat telt is niet CPL — wat telt is **kosten per gekwalificeerde intake** of **kosten per gewonnen klant**. Zodra je dat als KPI neemt, verandert je hele perspectief op wat een "goede" funnel is.

### Snelheid na de lead is non-negotiable

In letselschade zoeken mensen vaak meerdere kantoren tegelijk. Wie als eerste reageert, wint vaak de zaak — ongeacht reputatie of tarief. In onze case bleek de WhatsApp-bevestiging binnen 60 seconden en terugbellen binnen 10 minuten minstens zo belangrijk als de quiz zelf. Zonder die snelheid was het dossier-conversiepercentage waarschijnlijk op 25-28% blijven steken in plaats van 37%.

### Bouw voor je eigen pand, niet voor Facebook's pand

Door de leadgeneratie van Facebook Lead Ads naar een eigen landingspagina te verplaatsen, kreeg het kantoor eigen data, eigen tracking en de mogelijkheid om door te optimaliseren op basis van wat ná de lead gebeurde. Dat is bij elke sector een voordeel: hoe meer je in je eigen ecosysteem doet, hoe meer je kunt sturen.

---

Werk je in letselschade of een andere kennisintensieve dienst en herken je het patroon van "veel leads, weinig dossiers"? Dan is er vrijwel altijd winst te halen door de kwalificatie naar voren te halen. We kijken graag vrijblijvend met je mee tijdens een [strategiegesprek](#) — geen pitch, wel een eerlijke analyse van waar bij jou de lekkage zit.
