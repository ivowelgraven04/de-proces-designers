---
title: "Case: hoe een dakdekker in Zuid-Holland 47 offertes per maand automatiseerde na elke storm"
slug: "case-hoe-een-dakdekker-in-zuid-holland-47-offertes-per-maand-automatiseerde-na-e"
date: "2026-12-16"
excerpt: "Een dakdekker uit Zuid-Holland verloor 70% van zijn stormleads door trage opvolging. Zo bouwden we een systeem dat 47 offertes per maand automatisch afhandelt — zonder extra personeel."
heroImage: "https://images.unsplash.com/photo-1658798105979-b6f06529fbd0?ixid=M3w5MzMyNDV8MHwxfHNlYXJjaHw1fHxzdG9ybSUyMGRhbWFnZSUyMHJvb2Z8ZW58MXwwfHx8MTc5NzQzOTE1Nnww&ixlib=rb-4.1.0&w=1600&q=80&fm=jpg&fit=crop"
heroImageAlt: "a cobblestone road with a brick walkway"
heroImageCredit: "Foto door Joshua Hoehne op Unsplash"
tags: ["Automatisering", "Leadgeneratie", "Niche"]
sector: "dakdekkers"
postType: "case-study"
readingTime: 6
author: "De Proces Designers"
---

## Het uitgangspunt: elke storm was een gemiste kans

Een dakdekkersbedrijf uit Zuid-Holland — twaalf man personeel, actief in een straal van ongeveer 40 kilometer rond Rotterdam — had een luxeprobleem dat eigenlijk geen luxe was. Elke keer als het stevig doorwaaide boven de regio, liep de telefoon roodgloeiend. Pannen eraf, loodslabben los, lekkages door kapotte dakbedekking. Mensen in paniek die snel hulp zochten.

Het probleem? Van de pakweg 80 tot 100 aanvragen die in de 48 uur na een storm binnenkwamen, werd 60 tot 70 procent nooit een klant. Niet omdat de prijs te hoog was of omdat ze de concurrent kozen om een goede reden — maar omdat de eigenaar en zijn twee planners het simpelweg niet bij konden benen. Voicemail vol. WhatsApp-berichten die pas na drie dagen beantwoord werden. Mails die in een overvolle inbox verdwenen.

En dat terwijl de marketingkosten per lead al niet mals waren: €38 gemiddelde kosten per lead via de losstaande Meta-campagne die altijd aan stond. In stormweken schoot dat omhoog omdat de bidding-algoritmes niet snel genoeg konden opschalen op de piekvraag.

De eigenaar vatte het zelf zo samen: *"Ik betaal voor leads die ik vervolgens niet bedien. Dat is dubbel geld weggooien."*

De harde cijfers aan het begin van het traject:

- **Gemiddeld 8 geboekte inspecties per stormweek** (van ~90 inbound aanvragen)
- **CPL van €38** op een altijd-aan Meta-campagne
- **Gemiddelde reactietijd bij spoedaanvragen: 11 uur**
- **Conversie van aanvraag naar inspectie: ongeveer 9%**

Het doel was helder: niet méér leads binnenhalen, maar de leads die er al waren beter opvangen — en de piekmomenten rond storm benutten in plaats van verdragen.

## De aanpak: trigger, snelheid en kwalificatie

We hebben het systeem opgebouwd rond drie principes. Een duidelijke **trigger** (het weer), extreme **snelheid** in de eerste reactie (WhatsApp binnen twee minuten), en strakke **kwalificatie** zodat de planners alleen nog bezig waren met aanvragen die er echt toe deden.

### Stap 1: weer-API gekoppeld aan Meta Ads

De kern van het systeem zit in een weer-API (we gebruikten OpenWeatherMap in combinatie met KNMI-waarschuwingen) die via Make verbonden werd met de Meta Ads-manager. Zodra er een windwaarschuwing code geel of hoger werd afgegeven voor de regio Zuid-Holland, gebeurde er automatisch het volgende:

1. Een specifieke stormschade-campagne werd geactiveerd met een verhoogd dagbudget
2. De advertentietekst schakelde naar een urgente variant ("Stormschade aan je dak? Binnen 48 uur een inspectie")
3. Bij zware stormen (code oranje/rood) werd ook een tweede campagne in naastliggende postcodes geactiveerd

Dit betekende dat het bedrijf niet meer het hele jaar door tegen €38 per lead betaalde voor algemene dakrenovatie-leads, maar juist op het moment dat de vraag piekte zichtbaar werd — met beduidend hogere intentie van de aanklikker.

### Stap 2: WhatsApp-bot als eerste intake

Alle advertenties leidden naar een landingspagina met één duidelijke call-to-action: *"Stuur ons een WhatsApp — reactie binnen 2 minuten."* Geen formulier met zeven velden, geen terugbelverzoek. Gewoon een WhatsApp-knop die direct een gesprek opende.

De bot (gebouwd in een WhatsApp Business API-omgeving) stelde vier kwalificatievragen:

1. **Wat is het probleem?** (keuzeopties: lekkage / losse pannen / schade zichtbaar van buitenaf / anders)
2. **Wat is je adres of postcode?**
3. **Kun je een foto sturen van de schade?** (optioneel maar sterk aanbevolen)
4. **Hoe urgent is het?** (nu acuut lekkend / binnen enkele dagen / kan wachten)

Die vier vragen filterden al enorm. Mensen die geen postcode in het werkgebied hadden, kregen een nette doorverwijzing. Mensen die een foto stuurden werden hoger geprioriteerd. En de urgentie-vraag bepaalde of iemand in het spoor-spoor-spoor of het reguliere spoor terechtkwam.

### Stap 3: automatische doorzet naar Pipedrive met urgentie-tag

Na de intake duwde Make de volledige conversatie plus foto's naar Pipedrive als nieuwe deal, met automatisch toegekende labels:

- 🔴 **Spoed** — acuut lekkend of structureel zichtbare schade
- 🟡 **Prioriteit** — schade binnen enkele dagen te inspecteren
- 🟢 **Regulier** — kan wachten, planning in normaal ritme

Elke spoed-aanvraag triggerde direct een pushbericht naar de telefoon van de hoofdplanner én de eigenaar. Geen gemiste meldingen meer, geen "ik zag het pas 's avonds".

### Stap 4: Calendly met twee agenda's

Hier zit een detail dat vaak over het hoofd wordt gezien. We hebben in Calendly twee aparte boekingsschema's opgezet:

- **Spoedinspectie-agenda**: beschikbaar binnen 48 uur, met twee vaste slots per dag die alleen voor stormspoed werden vrijgehouden
- **Reguliere inspectie-agenda**: normale planning, meestal 1-2 weken vooruit

Na de kwalificatie stuurde de bot automatisch de juiste Calendly-link. Een acuut lek kreeg de spoedlink. Iemand met een los nokvorst-pan kreeg de reguliere link. De klant plande zelf in, kreeg direct een bevestiging en een herinnering, en de inspecteur zag het in zijn Google Calendar verschijnen.

De eigenaar en planners hoefden pas zelf in actie te komen op het moment dat er iemand daadwerkelijk in de agenda stond. Alles daarvóór liep automatisch.

## Het resultaat: van 8 naar 47 inspecties per stormweek

De cijfers na drie maanden draaien, gemeten over vier stormweken en vergeleken met de vier stormweken van het jaar ervoor:

- **CPL gedaald van €38 naar €14** — door hogere relevantie van advertenties op het juiste moment en betere landingspagina-conversie
- **Van 8 naar 47 geboekte inspecties per stormweek** — een stijging van bijna 500%
- **Reactietijd gedaald van 11 uur naar gemiddeld 1 minuut en 40 seconden** op WhatsApp
- **Conversie van aanvraag naar geboekte inspectie: van 9% naar 34%**
- **Terugverdientijd van het volledige systeem: 6 weken**

In absolute getallen: waar het bedrijf in een stormweek voorheen ongeveer €14.000 aan omzet uit nieuwe klanten draaide, zat dat na implementatie op ruim €78.000 per stormweek. En dat zonder extra personeel aan te nemen — puur door de bestaande vraag beter op te vangen.

Een bijkomend voordeel: omdat spoedklussen in de eerste 48 uur ingepland werden, kon het team logistiek efficiënter werken. Materialen bestellen, routes plannen, monteurs clusteren per postcodegebied. Dat scheelde naar schatting 2 tot 3 uur reistijd per monteur per week in piekperiodes.

## De lessen: wat werkt en wat je NIET moet automatiseren

Als we één ding uit deze case meenemen, is het dit: **de kracht zit niet in één onderdeel, maar in de combinatie**. Een weer-trigger zonder snelle opvolging levert alleen maar méér gemiste leads op. Een WhatsApp-bot zonder goede kwalificatie overspoelt je planners met rommel. Een strakke agenda zonder urgentie-filter leidt tot verkeerd ingeplande inspecties.

De drie lagen die samen het verschil maakten:

1. **Trigger**: op het juiste moment aanwezig zijn, niet constant
2. **Snelheid**: binnen twee minuten reageren verslaat elke concurrent die pas de volgende dag terugbelt
3. **Kwalificatie**: filter vóórdat mensen in je agenda komen, niet erna

Minstens zo belangrijk is wat we *niet* geautomatiseerd hebben. Een paar bewuste keuzes:

- **De inspectie zelf blijft 100% menselijk.** Geen AI die op basis van foto's offertes maakt. Een dakdekker die ter plaatse komt, is het hele verkoopmoment — dat uitbesteden aan een algoritme kost je marge en vertrouwen.
- **De offerte wordt niet automatisch verstuurd.** Elke offerte gaat nog steeds via de hand van de eigenaar of een senior planner. Juist omdat er bij stormschade vaak discussie is met verzekeraars, wil je daar een mens tussen hebben die meedenkt.
- **Negatieve of emotionele berichten gaan direct naar een mens.** Als iemand in de WhatsApp-chat schrijft dat het water door zijn plafond loopt en hij in paniek is, dan belt er binnen vijf minuten iemand terug. Geen bot die vraagt naar een postcode.

De eigenaar formuleerde het zelf treffend: *"Het systeem doet het saaie werk zodat wij het belangrijke werk kunnen doen."*

Voor dakdekkers met vergelijkbaar volume — pakweg 8 man personeel of meer, werkend in een regio waar seizoensinvloeden telkens pieken veroorzaken — is dit type setup bijna altijd rendabel. De investering ligt doorgaans tussen €4.000 en €7.000 eenmalig plus enkele honderden euro's per maand aan tools en advertentiebudget. Terugverdientijd in de praktijk: tussen de 4 en 10 weken, afhankelijk van hoe actief je al bent met Meta Ads en hoe goed je huidige opvolging al is.

---

Wil je weten of dit type systeem ook voor jouw dakdekkersbedrijf zou werken? [Plan een vrijblijvend strategiegesprek](#) — in 30 minuten maken we samen een inschatting van wat er in jouw situatie realistisch haalbaar is.
