<p align="center">
  <img src="docs/img/logo.jpg" alt="Pedagogická fakulta, Univerzita Karlova" width="280">
</p>

# Ledová dílna – výrobna zmrzliny

> **Školní projekt.** Tento repozitář je zápočtová práce do předmětu **Tvorba WWW aplikací** (kombinované studium) na Pedagogické fakultě Univerzity Karlovy. Nejde o skutečný e-shop: výrobna, výrobky i data jsou smyšlené a projekt slouží jen k tomu, abychom ukázali, že umíme navrhnout a vytvořit webovou aplikaci.

## O projektu

**Ledová dílna** je jednoduchý e-shop malé výrobny zmrzliny. Zákazník si v katalogu vybere zmrzliny, sorbety nebo dorty, vloží je do košíku a objedná si je k vyzvednutí. Administrátor spravuje nabídku a vyřizuje objednávky.

Aplikace je navržená **s dominancí na straně klienta**: jedna HTML stránka, kterou celou ovládá JavaScript (třídy, košík v `localStorage`). Data se ukládají jako JSON v prohlížeči, aplikace nepotřebuje databázi ani PHP.

## Datový model

Aplikace pracuje se čtyřmi entitami: uživatel, výrobek, objednávka a položka objednávky.

![ER diagram – konceptuální datový model](docs/img/er-konceptualni.svg)

## Zadání a odevzdávané části

Celé zadání je v souboru [docs/zadani.md](docs/zadani.md).

1. [Funkční specifikace](docs/01-funkcni-specifikace.md)
2. [Technická specifikace](docs/02-technicka-specifikace.md)
3. Webová aplikace (zatím není hotová)

## Technologie

- **Klient:** HTML5, CSS3, Bootstrap 5, JavaScript (ES moduly a třídy), `localStorage`
- **Data:** soubor JSON s výrobky, `localStorage`
- **Verzování:** GitHub

## Struktura repozitáře

```text
TvWWWAp-KS/
├── index.html      # jediná stránka aplikace
├── css/            # styly
├── js/             # JavaScriptové třídy
├── data/           # JSON s výchozími výrobky
├── img/            # obrázky výrobků
└── docs/           # zadání a specifikace
```

## Autor

František Policar (policarf)
