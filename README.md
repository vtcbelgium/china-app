# 东方运势 — Chinese Fortune

Een responsive Angular-applicatie die gepersonaliseerde weersinformatie en een Chinese horoscoop weergeeft op basis van de naam, geboortedatum en woonplaats van de gebruiker.

## Schoolopdracht

- Opleiding: Full Stack AI Automation Developer
- Onderwijsinstelling: SyntraPXL
- Opdracht: Dagelijks werk — China
- Schooljaar: 2026–2027

## Functionaliteiten

- Signal Form voor persoonlijke gegevens
- Formuliervalidatie
- Actuele datum en live klok
- Actuele temperatuur, weersomstandigheden en windsnelheid
- Geanimeerde weer-GIF's
- Chinees sterrenbeeld met eigen illustraties
- Leeftijd en geboortejaar
- Berekening van de vijf Chinese elementen
- Yin- en Yang-berekening
- Willekeurige persoonlijke horoscoop
- Deelbare URL en WhatsApp-integratie
- Responsive interface geïnspireerd op WeChat

## Technologieën

- Angular
- TypeScript
- Signals
- Signal Forms
- Bootstrap
- HTML en CSS
- Open-Meteo Geocoding API
- Open-Meteo Weather API
- Git en GitHub

## Architectuur

De applicatie bestaat uit zes componenten en vier services.

De ProfileService beheert de persoonlijke gegevens via een gedeeld Signal. De WeatherService haalt externe weersinformatie op. De ZodiacService berekent het Chinese sterrenbeeld, element, Yin/Yang en leeftijd. De FortuneService selecteert een willekeurige spreuk.

De componenten gebruiken dependency injection om deze services te raadplegen. Signals, computed Signals en effects zorgen voor een reactieve gebruikersinterface.

## Zodiac-algoritme

Het algoritme houdt rekening met Chinees Nieuwjaar via de ingebouwde Chinese kalender van JavaScript.

Met de modulo-operator worden het dier, het element en Yin/Yang bepaald volgens de traditionele Chinese kalendercyclus.

De horoscoopteksten zijn bedoeld als entertainment.

## Installatie

```bash
npm install
ng serve
```

Open http://localhost:4200 in de browser.

## Automatische tests

```bash
ng test --watch=false
```

## Productiebuild

```bash
ng build
```

De statische productieversie wordt gegenereerd in de dist-map.

## Privacy

Er is geen database of gebruikersaccount nodig. De naam en geboortedatum worden lokaal verwerkt. De ingevoerde stad wordt gebruikt voor de externe weer-API's.

De deelbare URL bevat uitsluitend het sterrenbeeld, element en Yin/Yang.

## Bronnen

- https://angular.dev
- https://getbootstrap.com
- https://open-meteo.com

## AI-assistentie

AI werd gebruikt als begeleidend hulpmiddel bij de ontwikkeling, uitleg van programmeerconcepten, vormgeving, debugging en testen.