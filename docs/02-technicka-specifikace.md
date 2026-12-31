# Ledová dílna – Technická specifikace

Zápočtová práce – WWW aplikace
Autor: František Policar

Navazuje na [funkční specifikaci](01-funkcni-specifikace.md).

## 1. Datový logický model

Data jsou uložená ve formátu JSON v prohlížeči (`localStorage`). Jsou rozdělená do tří „tabulek“, každá je pole objektů:

- **users** – uživatelé
  - `id` – jedinečné číslo záznamu
  - `name` – jméno
  - `email` – e-mail, musí být jedinečný
  - `password` – heslo
  - `role` – `customer` nebo `admin`
- **products** – výrobky
  - `id` – jedinečné číslo záznamu
  - `name` – název
  - `description` – popis
  - `type` – druh: `ice_cream`, `sorbet` nebo `cake`
  - `price` – cena
  - `color` – barva příchuti pro SVG obrázek (např. `#93C572`)
  - `is_active` – `true` = v nabídce, `false` = stažený z nabídky
- **orders** – objednávky
  - `id` – jedinečné číslo záznamu
  - `user_id` – id uživatele, který objednávku vytvořil
  - `status` – `new` nebo `done`
  - `note` – poznámka zákazníka
  - `total_price` – celková cena
  - `created_at` – datum vytvoření
  - `items` – pole položek objednávky, každá položka má:
    - `product_id` – id výrobku
    - `name` – název výrobku
    - `quantity` – počet kusů
    - `unit_price` – cena za kus v době objednání

Položky objednávky nejsou samostatná tabulka, jsou uložené přímo uvnitř objednávky.

![ER diagram – datový logický model](img/er-logicky.svg)

Výchozí výrobky jsou v souboru [data/products.json](../data/products.json). Při prvním spuštění se z něj načtou a uloží do `localStorage`.

## 2. Architektura

Celá aplikace běží v prohlížeči, na serveru jsou jen statické soubory. Skládá se z jedné stránky `index.html` a několika JavaScriptových tříd:

- třída `App` vykresluje obrazovky a obsluhuje tlačítka a formuláře,
- třída `Database` čte a ukládá data do `localStorage`,
- ostatní třídy řeší jednu konkrétní věc (přihlášení, košík, obrázky).

Struktura souborů:

```text
index.html      jediná HTML stránka
css/            styly
js/             JavaScriptové třídy
data/           soubor JSON s výchozími výrobky
docs/           specifikace
```

## 3. Popis tříd

- **App** – hlavní třída aplikace. Podle adresy za `#` přepíná obrazovky, vykresluje je a obsluhuje tlačítka a formuláře.
  Funkce: `start()`, `route()`, `showCatalog()`, `showCart()`, `showLogin()`, `showRegister()`, `showMyOrders()`, `showAdmin()`.
- **Database** – ukládá a čte tabulky (JSON) z `localStorage`. Při prvním spuštění načte výrobky ze souboru a založí účet administrátora.
  Funkce: `load()`, `getAll(tabulka)`, `save(tabulka, zaznamy)`, `add(tabulka, zaznam)`, `update(tabulka, zaznam)`.
- **Auth** – registrace a přihlášení uživatelů. Pamatuje si, kdo je přihlášený.
  Funkce: `register(name, email, password)`, `login(email, password)`, `logout()`, `current()`.
- **Cart** – košík uložený v `localStorage`.
  Funkce: `add(product)`, `setQuantity(id, quantity)`, `remove(id)`, `getItems()`, `getTotal()`, `clear()`.
- **IceCreamSvg** – nakreslí SVG obrázek výrobku podle jeho druhu a barvy.
  Funkce: `render(type, color)`.

## 4. Použité technologie

- **HTML5** – struktura stránky a formuláře s validací (`required`, `type="email"`).
- **CSS a Bootstrap 5** – vzhled a přizpůsobení mobilu.
- **JavaScript** – objektově psaná logika aplikace (třídy, ES moduly).
- **SVG** – obrázky výrobků kreslené JavaScriptem.
- **JSON** – formát, ve kterém jsou uložená všechna data.
- **localStorage** – úložiště dat v prohlížeči.
- **Git a GitHub** – verzování.

## 5. Funkčnosti jednotlivých částí aplikace

- **Katalog** – zobrazí výrobky z tabulky `products`, které jsou v nabídce. Jde je filtrovat podle druhu. U každého výrobku se nakreslí SVG obrázek.
- **Košík** – tlačítko „Objednat“ uloží novou objednávku do tabulky `orders` a košík vyprázdní.
- **Přihlášení a registrace** – registrace uloží nového uživatele do tabulky `users`. Přihlášení porovná e-mail a heslo s uloženými uživateli.
- **Moje objednávky** – zobrazí objednávky přihlášeného zákazníka.
- **Administrace** – zobrazí všechny objednávky a výrobky. Administrátor může označit objednávku jako vyřízenou a přidat nebo upravit výrobek.

Protože aplikace nemá server, jsou data uložená jen v prohlížeči, ve kterém vznikla, a přihlášení i role jsou jen zjednodušené. Pro školní ukázku to stačí.
