# Ledová dílna – Funkční specifikace

Zápočtová práce – WWW aplikace
Autor: František Policar

## 1. Popis aplikace

Ledová dílna je jednoduchý e-shop malé výrobny zmrzliny. Zákazník si v katalogu vybere zmrzliny, vloží je do košíku a odešle objednávku, kterou si pak vyzvedne v provozovně. Administrátor (majitel výrobny) spravuje nabídku výrobků a vyřizuje objednávky.

Aplikace je napsaná s dominancí na straně klienta. Je to jedna HTML stránka, kterou ovládá JavaScript. Celá běží v prohlížeči. Data se ukládají ve formátu JSON přímo v prohlížeči (`localStorage`), žádná databáze na serveru není.

Aplikace neřeší platby, dopravu, sklad ani posílání e-mailů.

## 2. Datový konceptuální model

Aplikace pracuje se čtyřmi entitami:

- **Uživatel** – zákazník nebo administrátor. Má jméno, e-mail, heslo a roli.
- **Výrobek** – zmrzlina, kterou výrobna prodává. Má název, popis, druh (zmrzlina, sorbet nebo dort), cenu, barvu příchuti a údaj, jestli je v nabídce.
- **Objednávka** – nákup jednoho zákazníka. Má stav (nová nebo vyřízená), poznámku, celkovou cenu a datum vytvoření.
- **Položka objednávky** – jeden výrobek v objednávce. Má počet kusů a cenu za kus.

Vztahy mezi entitami:

- Uživatel může mít více objednávek, objednávka patří jednomu uživateli.
- Objednávka má jednu nebo více položek.
- Každá položka odkazuje na jeden výrobek. Jeden výrobek může být v mnoha položkách.

![ER diagram – konceptuální datový model](img/er-konceptualni.svg)

## 3. Funkčnosti aplikace

- **Katalog** – zobrazí výrobky v nabídce. Výrobky jde filtrovat podle druhu.
- **Košík** – do košíku jde výrobek přidat, změnit počet kusů a odebrat ho. Košík zůstane uložený i po zavření prohlížeče.
- **Registrace a přihlášení** – návštěvník se může zaregistrovat a přihlásit, přihlášený uživatel se může odhlásit.
- **Objednávka** – přihlášený zákazník může odeslat obsah košíku jako objednávku a připsat k ní poznámku.
- **Moje objednávky** – zákazník vidí seznam svých objednávek a jejich stav.
- **Správa výrobků** – administrátor může přidat nový výrobek, upravit ho nebo ho stáhnout z nabídky.
- **Správa objednávek** – administrátor vidí všechny objednávky a může je označit jako vyřízené.

## 4. Uživatelské role a oprávnění

V aplikaci jsou tři role:

- **Návštěvník** – nepřihlášený uživatel. Může prohlížet katalog, plnit košík, zaregistrovat se a přihlásit.
- **Zákazník** – registrovaný a přihlášený uživatel. Navíc může odeslat objednávku a vidí své objednávky.
- **Administrátor** – majitel výrobny, jeho účet je v aplikaci založený předem. Může spravovat výrobky a vyřizovat všechny objednávky.

Aplikace podle role skrývá odkazy a tlačítka, na které uživatel nemá právo, a nepustí ho na obrazovky, které mu nepatří.

## 5. Uživatelské rozhraní

Aplikace je jedna stránka s horním menu. V menu jsou odkazy na katalog, košík, přihlášení a podle role také na moje objednávky nebo administraci. Po kliknutí na odkaz se vymění jen obsah stránky, stránka se nenačítá znovu. Vzhled se přizpůsobí mobilu i počítači.

Aplikace má tyto obrazovky:

- **Katalog** – úvodní obrazovka. Nahoře jsou tlačítka pro filtrování podle druhu, pod nimi karty výrobků. Na kartě je obrázek, název, druh, cena a tlačítko „Do košíku“.
- **Košík** – seznam vložených výrobků s počtem kusů a cenou, pod ním celková cena, pole pro poznámku a tlačítko „Objednat“. Nepřihlášený uživatel místo tlačítka uvidí odkaz na přihlášení.
- **Přihlášení a registrace** – jednoduché formuláře (jméno, e-mail, heslo).
- **Moje objednávky** – seznam objednávek zákazníka s datem, položkami, cenou a stavem.
- **Administrace** – seznam všech objednávek s tlačítkem „Vyřízeno“ a seznam výrobků s formulářem pro přidání a úpravu výrobku.

Výrobky nemají fotky. Obrázek se kreslí v SVG podle druhu výrobku a barvy příchuti (kelímek s kopečkem zmrzliny nebo dort).
