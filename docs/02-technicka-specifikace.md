# Ledová dílna – Technická specifikace

Zápočtová práce – WWW aplikace
Autor: František Policar

Navazuje na [funkční specifikaci](01-funkcni-specifikace.md).

## 1. Datový logický model

Data jsou uložená v databázi MySQL ve čtyřech tabulkách:

- **users** – uživatelé
  - `id` – primární klíč
  - `name` – jméno
  - `email` – e-mail, musí být jedinečný
  - `password_hash` – hash hesla
  - `role` – `customer` nebo `admin`
- **products** – výrobky
  - `id` – primární klíč
  - `name` – název
  - `description` – popis
  - `type` – druh: `ice_cream`, `sorbet` nebo `cake`
  - `price` – cena
  - `color` – barva příchuti pro SVG obrázek (např. `#93C572`)
  - `is_active` – 1 = v nabídce, 0 = stažený z nabídky
- **orders** – objednávky
  - `id` – primární klíč
  - `user_id` – cizí klíč na `users`
  - `status` – `new` nebo `done`
  - `note` – poznámka zákazníka
  - `total_price` – celková cena
  - `created_at` – datum vytvoření
- **order_items** – položky objednávek
  - `id` – primární klíč
  - `order_id` – cizí klíč na `orders`
  - `product_id` – cizí klíč na `products`
  - `quantity` – počet kusů
  - `unit_price` – cena za kus v době objednání

![ER diagram – datový logický model](img/er-logicky.svg)

SQL skript pro vytvoření tabulek je v souboru [database/schema.sql](../database/schema.sql).

## 2. Architektura

Aplikace má dvě části:

- **Klient** – stránka `index.html` a JavaScript. Běží v prohlížeči a dělá většinu práce: vykresluje obrazovky, filtruje katalog, drží košík a kreslí obrázky výrobků.
- **Server** – soubor `api.php` a několik PHP tříd. Ukládá a čte data z databáze, kontroluje přihlášení a oprávnění.

Klient se serveru ptá přes `fetch` a data si posílají ve formátu JSON. Košík se na server neposílá, je uložený v prohlížeči v `localStorage`. Na server se odešle až hotová objednávka.

Struktura souborů:

```text
index.html      jediná HTML stránka
api.php         vstupní bod serveru
config.php      přístupové údaje k databázi
css/            styly
js/             JavaScriptové třídy
classes/        PHP třídy
database/       SQL skript
docs/           specifikace
```

## 3. Popis tříd

### Třídy v prohlížeči (JavaScript)

- **App** – hlavní třída aplikace. Podle adresy za `#` přepíná obrazovky, vykresluje je a obsluhuje tlačítka a formuláře.
  Funkce: `start()`, `showCatalog()`, `showCart()`, `showLogin()`, `showMyOrders()`, `showAdmin()`.
- **Api** – komunikuje se serverem. Posílá požadavky přes `fetch` a vrací odpověď jako objekt.
  Funkce: `get(action)`, `post(action, data)`.
- **Cart** – košík uložený v `localStorage`.
  Funkce: `add(product)`, `setQuantity(id, quantity)`, `remove(id)`, `getItems()`, `getTotal()`, `clear()`.
- **IceCreamSvg** – nakreslí SVG obrázek výrobku podle jeho druhu a barvy.
  Funkce: `render(type, color)`.

### Třídy na serveru (PHP)

- **Database** – vytvoří připojení k databázi.
  Funkce: `getConnection()`.
- **User** – registrace a přihlášení uživatelů.
  Funkce: `register(name, email, password)`, `login(email, password)`, `logout()`, `current()`.
- **Product** – práce s výrobky.
  Funkce: `getAll()`, `create(data)`, `update(id, data)`.
- **Order** – práce s objednávkami.
  Funkce: `getAll()`, `getByUser(userId)`, `create(userId, items, note)`, `markDone(id)`.

Soubor `api.php` podle parametru `action` zavolá správnou třídu a vrátí výsledek jako JSON.

## 4. Použité technologie

- **HTML5** – struktura stránky a formuláře s validací (`required`, `type="email"`).
- **CSS a Bootstrap 5** – vzhled a přizpůsobení mobilu.
- **JavaScript** – objektově psaná logika aplikace (třídy), komunikace se serverem přes `fetch`.
- **SVG** – obrázky výrobků kreslené JavaScriptem.
- **localStorage** – uložení košíku v prohlížeči.
- **JSON** – formát dat mezi klientem a serverem.
- **PHP 8** – serverová část (třídy, PDO, session pro přihlášení).
- **MySQL** – databáze.
- **Git a GitHub** – verzování.

## 5. Funkčnosti jednotlivých částí aplikace

- **Katalog** – po spuštění se ze serveru načtou výrobky. Filtrování podle druhu už probíhá jen v prohlížeči. U každého výrobku se nakreslí SVG obrázek.
- **Košík** – pracuje jen s daty v prohlížeči. Tlačítko „Objednat“ odešle objednávku na server a košík vyprázdní.
- **Přihlášení a registrace** – formulář se odešle na server. Server ověří údaje a přihlášení si pamatuje v session. Hesla jsou v databázi uložená jako hash.
- **Moje objednávky** – ze serveru se načtou objednávky přihlášeného zákazníka.
- **Administrace** – ze serveru se načtou všechny objednávky a výrobky. Administrátor může označit objednávku jako vyřízenou a přidat nebo upravit výrobek. Server u těchto akcí kontroluje, že je přihlášený administrátor.
