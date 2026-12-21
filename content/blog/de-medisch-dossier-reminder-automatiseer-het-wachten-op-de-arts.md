---
title: "De medisch-dossier reminder: automatiseer het wachten op de arts"
slug: "de-medisch-dossier-reminder-automatiseer-het-wachten-op-de-arts"
date: "2026-12-21"
excerpt: "Dossiers die stilstaan op medische informatie kosten je kantoor weken aan doorlooptijd. Met een reminder-flow op drie momenten houd je zelf de regie — zonder extra secretaresse."
heroImage: "https://images.unsplash.com/photo-1750935578389-6e1445f5fd8d?ixid=M3w5MzMyNDV8MHwxfHNlYXJjaHw0fHxtZWRpY2FsJTIwcmVjb3JkcyUyMGZvbGRlcnxlbnwxfDB8fHwxNzk3ODcxNzAwfDA&ixlib=rb-4.1.0&w=1600&q=80&fm=jpg&fit=crop"
heroImageAlt: "Red file folders are neatly arranged on a shelf"
heroImageCredit: "Foto door Zulfugar Karimov op Unsplash"
tags: ["Automatisering", "Niche"]
sector: "letselschade"
postType: "tip"
readingTime: 3
author: "De Proces Designers"
---

Elk letselschadekantoor kent het: een dossier dat prima liep, loopt ineens vast omdat je wacht op medische informatie. De huisarts reageert niet, het ziekenhuis heeft de machtiging zoekgemaakt, en de behandelend specialist is drie weken met vakantie. Resultaat? Jouw cliënt wordt ongeduldig, de wederpartij heeft geen reden om te schikken, en jij hebt een dossier dat stilstaat zonder dat iemand het actief oppakt.

In de praktijk is het opvragen van medische informatie verreweg de grootste vertragingsbron in letselschadedossiers. Uit onze eigen data bij letselschadekantoren waarmee we werken, zien we gemiddelde wachttijden van **6 tot 8 weken** per medische uitvraag. Op een dossier met drie uitvragen tikt dat op tot een half jaar extra doorlooptijd — tijd waarin je kantoor wel kosten maakt, maar geen voortgang boekt.

De oplossing is geen extra secretaresse. Het is een geautomatiseerde reminder-flow die namens jou aan de bel trekt.

## De drie-trigger opzet

Het principe is simpel: zodra een dossier de status **'wacht op medische informatie'** krijgt in je CRM, start er automatisch een cadans van herinneringen op drie momenten.

### Dag 7 — reminder naar de cliënt
Een vriendelijke e-mail én SMS naar de cliënt met de vraag of de machtiging al is getekend en of er nog iets onduidelijk is. In 30% van de gevallen blijkt dat de cliënt de machtiging simpelweg is vergeten te retourneren. Dit vang je nu af in week één.

### Dag 14 — machtiging-check
Tweede touchpoint naar de cliënt, maar nu met een korte status van jouw kant: *"Wij hebben de machtiging op [datum] verstuurd naar [behandelaar]. Heeft u van hen al bericht ontvangen?"* Cliënten die in de tussentijd zelf contact hadden met hun arts, geven je nu bruikbare info terug.

### Dag 21 — directe nudge naar de behandelaar
Nu stuurt het systeem automatisch een vervolgbrief richting de arts of het ziekenhuis, met verwijzing naar de oorspronkelijke uitvraag, de machtiging en een duidelijke responstermijn. Geen boze brief — gewoon een beleefde, professionele herinnering met jouw dossierreferentie.

## Hoe je dit bouwt in Make of n8n

De technische opzet is minder complex dan het klinkt. Je hebt nodig:

1. **CRM-koppeling** (bijvoorbeeld Dossiermanager, Cicero of Clio) die een webhook afvuurt zodra de dossierstatus verandert naar 'wacht op medisch'.
2. **Wachtmodules in Make/n8n** die de timing van 7, 14 en 21 dagen regelen.
3. **E-mail en SMS templates** voor de cliëntcommunicatie (via bijvoorbeeld MessageBird of Spryng voor SMS).
4. **Brief-templates** voor de medische behandelaar, automatisch gevuld met dossierdata en als PDF gegenereerd — klaar om te printen of digitaal te versturen.
5. **Stop-conditie**: zodra de status van het dossier verandert (bijvoorbeeld naar 'medisch ontvangen'), stopt de hele flow automatisch.

Reken op een eenmalige bouwtijd van één à twee werkdagen voor de hele opzet.

## Toon richting medici: houd het zakelijk

Dit is de valkuil waar veel kantoren instinken bij automatisering: de reminder naar de behandelaar klinkt al snel als een marketingmail. Dat schiet averechts.

Houd je aan drie regels in de communicatie richting artsen:
- **Geen enkele opmaak die niet in een formele brief hoort** — geen emoji's, geen kleurtjes, geen "Hi dokter!"
- **Verwijs altijd naar dossiernummer, cliëntnaam en geboortedatum** bovenaan
- **Noem een concrete responstermijn** ("graag uw reactie binnen 14 dagen") zonder dreigende taal

Een arts moet niet kunnen zien dat deze brief uit een geautomatiseerd systeem komt.

## Wat het oplevert

Bij de kantoren waar we deze flow hebben uitgerold, zakt de gemiddelde wachttijd op medische informatie van 6-8 weken naar **3-4 weken**. Dat is per dossier al snel twee maanden kortere doorlooptijd — en voor een kantoor met 200 lopende zaken betekent dat tientallen dossiers per jaar die eerder sluiten.

Belangrijker nog: je team hoeft er niet meer aan te denken.

---

*Benieuwd hoe zo'n flow eruit zou zien binnen jouw kantoor en CRM-setup? [Plan een gratis strategiegesprek](#) — we lopen samen door jouw huidige proces en laten zien waar de grootste tijdwinst zit.*
