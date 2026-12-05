---
title: "De 2-kolom test: waarom één brede tekstblok je lezers verliest"
slug: "de-2-kolom-test-waarom-een-brede-tekstblok-je-lezers-verliest"
date: "2026-12-05"
excerpt: "Op desktop lopen tekstregels vaak door tot ver voorbij wat je oog comfortabel kan volgen. Met één simpele layoutaanpassing houd je lezers langer vast — en dichter bij je contactformulier."
heroImage: "https://images.unsplash.com/photo-1495020689067-958852a7765e?ixid=M3w5MzMyNDV8MHwxfHNlYXJjaHwxfHxuZXdzcGFwZXIlMjBjb2x1bW5zJTIwcmVhZGluZ3xlbnwxfDB8fHwxNzk2NDgzMDkyfDA&ixlib=rb-4.1.0&w=1600&q=80&fm=jpg&fit=crop"
heroImageAlt: "man sitting on bench reading newspaper"
heroImageCredit: "Foto door Roman Kraft op Unsplash"
tags: ["Webdesign", "Niche"]
sector: "algemeen"
postType: "tip"
readingTime: 3
author: "De Proces Designers"
---

Open je eigen website eens op een groot scherm. Lees een willekeurige alinea hardop. Grote kans dat je oog halverwege de regel al afdwaalt, of dat je per ongeluk dezelfde regel twee keer leest. Dat is geen toeval — dat is een layoutprobleem dat op 80% van de Nederlandse servicewebsites voorkomt.

## Waarom lange regels je lezers wegjagen

Je oog kan maar een beperkt stuk tekst scannen voordat het terug moet naar het begin van de volgende regel. Zodra een regel langer wordt dan ongeveer 75 tekens, gebeurt er iets vervelends: je oog "springt" en verliest de positie. Je leest onbewust dezelfde zin opnieuw, of slaat er eentje over.

Typografisch onderzoek is hier al decennia duidelijk over: de optimale regellengte voor leesbare tekst ligt tussen de **50 en 75 tekens per regel** (spaties meegerekend). Alles daarboven kost energie. En energie die je lezer kost, is energie die hij niet in je aanbod steekt.

Voor een dakdekker die uitlegt hoe een EPDM-dak werkt, of een letselschadekantoor dat het verschil tussen smartengeld en materiële schade beschrijft, betekent dit: je inhoud kan nog zo goed zijn, als de layout de lezer vermoeit, haakt hij af voordat hij bij je contactformulier is.

## Waarom desktop het vaakst de fout in gaat

Grappig genoeg zit mobile meestal per ongeluk goed. Een telefoonscherm is simpelweg te smal om te lange regels te maken — de techniek dwingt je tot korte regels.

Op desktop gaat het mis. Veel WordPress-templates en pagebuilders laten tekstblokken standaard de volle breedte van de container pakken. Op een 27-inch monitor krijg je dan regels van 140 tekens of meer. Dubbel zo lang als wat je oog comfortabel aankan.

## De 10-minuten check voor je eigen site

Hier is de truc. Open je website op desktop en doe het volgende:

1. Klik met je rechtermuisknop op een tekstblok
2. Kies "Inspecteren" (of druk op F12)
3. Beweeg je muis over de `<p>` of `<div>` met tekst
4. Tel de tekens in één regel

Zit je boven de 90 tekens per regel? Dan heb je een leesbaarheidsprobleem. Zit je boven de 110? Dan verlies je aantoonbaar conversies.

## De concrete waardes die werken

Deze `max-width` waardes gebruiken wij consistent in de funnels en landingspagina's die wij bouwen:

- **Blogartikelen en lange tekstpagina's:** 680-720px
- **Servicepagina's met uitleg:** 640-680px
- **Homepage-blokken met korte copy:** 560-620px
- **Bullet lists en opsommingen:** 580-640px

Deze waardes gaan uit van een fontgrootte van 17-19px. Gebruik je kleinere tekst? Dan mag de breedte iets kleiner. Grotere koppen en intro's mogen uiteraard breder.

### Hoe je dit instelt

In de meeste CMS'en (WordPress met Elementor, Webflow, Squarespace) kun je per tekstblok een `max-width` meegeven. In Elementor zit dit onder **Advanced → Width → Custom**. In Webflow stel je het direct in via de style panel.

Werk je met een developer? Vraag hem simpelweg om alle `<p>` tags in de content-sectie te beperken tot `max-width: 680px` en te centreren met `margin: 0 auto`. Dat is een ingreep van 10 minuten die de leesbaarheid van je hele site in één klap verbetert.

## Wat dit oplevert

Op een servicepagina van een financieel adviseur die we onlangs opnieuw hebben opgezet, zagen we de gemiddelde tijd-op-pagina stijgen van 48 seconden naar 1 minuut en 23 seconden. De tekst was identiek. Alleen de regellengte was aangepast van 115 naar 68 tekens.

Meer leestijd betekent meer begrip. Meer begrip betekent meer vertrouwen. En meer vertrouwen betekent meer aanvragen.

---

Benieuwd welke conversie-killers er nog meer op je site staan? In een gratis strategiegesprek lopen we samen je belangrijkste pagina door en wijzen we concreet aan waar je leads laat liggen.
