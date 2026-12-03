<p align="center">
  <img src="docs/img/logo.jpg" alt="Pedagogická fakulta, Univerzita Karlova" width="280">
</p>

# Ledová dílna – výrobna zmrzliny

> **Školní projekt.** Tento repozitář je zápočtová práce do předmětu **Tvorba WWW aplikací** (kombinované studium) na Pedagogické fakultě Univerzity Karlovy. Nejde o skutečný e-shop: výrobna, výrobky i data jsou smyšlené a projekt slouží jen k tomu, abychom ukázali, že umíme navrhnout a vytvořit webovou aplikaci.

## O projektu

**Ledová dílna** je jednoduchý e-shop malé výrobny zmrzliny. Zákazník si v katalogu vybere zmrzliny, sorbety nebo dorty, vloží je do košíku a objedná si je k vyzvednutí. Administrátor spravuje nabídku a vyřizuje objednávky.

Aplikace je navržená **s dominancí na straně klienta**: jedna HTML stránka, kterou celou ovládá JavaScript (třídy, SVG obrázky, košík v `localStorage`). Server v PHP jen ukládá a vrací data z databáze MySQL.

## Datový model

Aplikace pracuje se čtyřmi entitami: uživatel, výrobek, objednávka a položka objednávky.

![ER diagram – konceptuální datový model](docs/img/er-konceptualni.svg)

## Zadání a odevzdávané části

Celé zadání je v souboru [docs/zadani.md](docs/zadani.md).

1. [Funkční specifikace](docs/01-funkcni-specifikace.md)
2. [Technická specifikace](docs/02-technicka-specifikace.md)
3. Webová aplikace (zatím není hotová)

## Technologie

- **Klient:** HTML5, CSS3, Bootstrap 5, JavaScript (ES moduly a třídy), SVG, `localStorage`
- **Server:** PHP 8.5 (třídy, PDO), jednoduché JSON API
- **Databáze:** MySQL / MariaDB
- **Verzování:** GitHub

## Struktura repozitáře

```text
TvWWWAp-KS/
├── README.md
├── database/
│   └── schema.sql                   # SQL skript pro vytvoření tabulek
└── docs/
    ├── zadani.md                    # zadání zápočtové práce
    ├── 01-funkcni-specifikace.md    # úkol 1
    ├── 02-technicka-specifikace.md  # úkol 2
    └── img/                         # obrázky do dokumentace
```

## Autor

František Policar (policarf)
