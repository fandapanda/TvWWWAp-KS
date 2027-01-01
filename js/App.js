import { Cart } from './Cart.js';
import { Auth } from './Auth.js';

// Hlavní třída aplikace - přepíná obrazovky podle adresy za #
export class App {

    constructor(db) {
        this.db = db;
        this.cart = new Cart();
        this.auth = new Auth(db);
        this.filtr = 'vse';
        this.nazvyDruhu = { ice_cream: 'zmrzlina', sorbet: 'sorbet', cake: 'dort' };
        this.obsah = document.getElementById('obsah');
    }

    start() {
        window.addEventListener('hashchange', () => this.route());
        this.route();
        this.updateMenu();
    }

    // v menu ukáže počet kusů v košíku a odkazy podle role uživatele
    updateMenu() {
        document.getElementById('odkaz-kosik').textContent = 'Košík (' + this.cart.getCount() + ')';

        const uzivatel = this.auth.current();
        const odkaz = document.getElementById('odkaz-prihlaseni');
        if (uzivatel) {
            odkaz.textContent = 'Odhlásit (' + uzivatel.name + ')';
            odkaz.href = '#/odhlaseni';
        } else {
            odkaz.textContent = 'Přihlásit';
            odkaz.href = '#/prihlaseni';
        }

        document.getElementById('menu-objednavky').hidden = !(uzivatel && uzivatel.role == 'customer');
        document.getElementById('menu-admin').hidden = !(uzivatel && uzivatel.role == 'admin');
    }

    // podle adresy vybere, která obrazovka se má zobrazit
    route() {
        const adresa = location.hash;
        const uzivatel = this.auth.current();

        if (adresa == '#/odhlaseni') {
            this.auth.logout();
            this.updateMenu();
            location.hash = '#/';
            return;
        }

        // na tyhle obrazovky smí jen přihlášený uživatel se správnou rolí
        if (adresa == '#/objednavky' && !(uzivatel && uzivatel.role == 'customer')) {
            location.hash = '#/prihlaseni';
            return;
        }
        if (adresa == '#/admin' && !(uzivatel && uzivatel.role == 'admin')) {
            location.hash = '#/prihlaseni';
            return;
        }

        if (adresa == '#/kosik') {
            this.showCart();
        } else if (adresa == '#/prihlaseni') {
            this.showLogin();
        } else if (adresa == '#/registrace') {
            this.showRegister();
        } else if (adresa == '#/objednavky') {
            this.showMyOrders();
        } else if (adresa == '#/admin') {
            this.showAdmin();
        } else {
            this.showCatalog();
        }
    }

    // katalog - karty výrobků, které jsou v nabídce
    showCatalog() {
        const vyrobky = this.db.getAll('products');

        // tlačítka pro filtrování podle druhu
        let html = `
            <h1>Katalog</h1>
            <div class="mb-3">
                <button class="btn btn-outline-dark btn-sm" data-druh="vse">Vše</button>
                <button class="btn btn-outline-dark btn-sm" data-druh="ice_cream">Zmrzliny</button>
                <button class="btn btn-outline-dark btn-sm" data-druh="sorbet">Sorbety</button>
                <button class="btn btn-outline-dark btn-sm" data-druh="cake">Dorty</button>
            </div>
            <div class="row g-3">`;

        for (const v of vyrobky) {
            if (!v.is_active) {
                continue;
            }
            if (this.filtr != 'vse' && v.type != this.filtr) {
                continue;
            }
            html += `
                <div class="col-6 col-md-4 col-lg-3">
                    <div class="card h-100">
                        <img src="${v.image}" alt="${v.name}" class="card-img-top obrazek">
                        <div class="card-body">
                            <h2 class="card-title h5">${v.name}</h2>
                            <p class="text-muted mb-1">${this.nazvyDruhu[v.type]}</p>
                            <p class="card-text small">${v.description}</p>
                            <p class="fw-bold">${v.price} Kč</p>
                            <button class="btn btn-dark btn-sm" data-do-kosiku="${v.id}">Do košíku</button>
                        </div>
                    </div>
                </div>`;
        }
        html += '</div>';

        this.obsah.innerHTML = html;

        // po kliknutí na tlačítko se změní filtr a katalog se vykreslí znovu
        for (const tlacitko of this.obsah.querySelectorAll('[data-druh]')) {
            if (tlacitko.dataset.druh == this.filtr) {
                tlacitko.classList.add('active');
            }
            tlacitko.addEventListener('click', () => {
                this.filtr = tlacitko.dataset.druh;
                this.showCatalog();
            });
        }

        // tlačítka Do košíku
        for (const tlacitko of this.obsah.querySelectorAll('[data-do-kosiku]')) {
            tlacitko.addEventListener('click', () => {
                const vyrobek = vyrobky.find(v => v.id == tlacitko.dataset.doKosiku);
                this.cart.add(vyrobek);
                this.updateMenu();
            });
        }
    }

    // košík - seznam položek, změna počtu kusů a celková cena
    showCart() {
        const polozky = this.cart.getItems();

        if (polozky.length == 0) {
            this.obsah.innerHTML = '<h1>Košík</h1><p>Košík je prázdný.</p>';
            return;
        }

        let html = '<h1>Košík</h1><table class="table align-middle">';
        for (const p of polozky) {
            html += `
                <tr>
                    <td>${p.name}</td>
                    <td>${p.price} Kč</td>
                    <td>
                        <button class="btn btn-outline-dark btn-sm" data-minus="${p.id}">-</button>
                        <span class="mx-2">${p.quantity}</span>
                        <button class="btn btn-outline-dark btn-sm" data-plus="${p.id}">+</button>
                    </td>
                    <td>${p.price * p.quantity} Kč</td>
                    <td><button class="btn btn-outline-danger btn-sm" data-odebrat="${p.id}">Odebrat</button></td>
                </tr>`;
        }
        html += '</table>';
        html += `<p class="fs-5 text-end">Celkem: <strong>${this.cart.getTotal()} Kč</strong></p>`;

        // objednat může jen přihlášený zákazník
        const uzivatel = this.auth.current();
        if (uzivatel == null) {
            html += '<p class="text-end">Pro odeslání objednávky se <a href="#/prihlaseni">přihlaste</a>.</p>';
        } else if (uzivatel.role == 'customer') {
            html += `
                <div class="mb-3">
                    <label class="form-label" for="poznamka">Poznámka k objednávce</label>
                    <input class="form-control" type="text" id="poznamka" maxlength="200">
                </div>
                <p class="text-end"><button class="btn btn-dark" id="objednat">Objednat</button></p>`;
        }

        this.obsah.innerHTML = html;

        if (uzivatel && uzivatel.role == 'customer') {
            document.getElementById('objednat').addEventListener('click', () => this.sendOrder());
        }

        // po každé změně se košík vykreslí znovu
        for (const p of polozky) {
            this.obsah.querySelector(`[data-minus="${p.id}"]`).addEventListener('click', () => {
                this.cart.setQuantity(p.id, p.quantity - 1);
                this.updateMenu();
                this.showCart();
            });
            this.obsah.querySelector(`[data-plus="${p.id}"]`).addEventListener('click', () => {
                this.cart.setQuantity(p.id, p.quantity + 1);
                this.updateMenu();
                this.showCart();
            });
            this.obsah.querySelector(`[data-odebrat="${p.id}"]`).addEventListener('click', () => {
                this.cart.remove(p.id);
                this.updateMenu();
                this.showCart();
            });
        }
    }

    // z košíku udělá objednávku a uloží ji
    sendOrder() {
        const polozky = [];
        for (const p of this.cart.getItems()) {
            polozky.push({ product_id: p.id, name: p.name, quantity: p.quantity, unit_price: p.price });
        }

        const objednavka = this.db.add('orders', {
            user_id: this.auth.current().id,
            status: 'new',
            note: document.getElementById('poznamka').value,
            total_price: this.cart.getTotal(),
            created_at: new Date().toISOString(),
            items: polozky
        });

        this.cart.clear();
        this.updateMenu();
        this.obsah.innerHTML = `
            <h1>Děkujeme za objednávku</h1>
            <p>Objednávka č. ${objednavka.id} byla odeslána. Vyzvednout si ji můžete v provozovně.</p>
            <p><a href="#/objednavky">Moje objednávky</a></p>`;
    }

    // přihlašovací formulář
    showLogin() {
        this.obsah.innerHTML = `
            <h1>Přihlášení</h1>
            <form id="formular" class="formular">
                <div class="mb-3">
                    <label class="form-label" for="email">E-mail</label>
                    <input class="form-control" type="email" id="email" required>
                </div>
                <div class="mb-3">
                    <label class="form-label" for="heslo">Heslo</label>
                    <input class="form-control" type="password" id="heslo" required>
                </div>
                <p class="text-danger" id="chyba"></p>
                <button class="btn btn-dark" type="submit">Přihlásit</button>
                <a class="ms-2" href="#/registrace">Nemám účet</a>
            </form>`;

        document.getElementById('formular').addEventListener('submit', (udalost) => {
            udalost.preventDefault();
            const email = document.getElementById('email').value;
            const heslo = document.getElementById('heslo').value;

            if (this.auth.login(email, heslo)) {
                this.updateMenu();
                location.hash = '#/';
            } else {
                document.getElementById('chyba').textContent = 'Špatný e-mail nebo heslo.';
            }
        });
    }

    // registrační formulář
    showRegister() {
        this.obsah.innerHTML = `
            <h1>Registrace</h1>
            <form id="formular" class="formular">
                <div class="mb-3">
                    <label class="form-label" for="jmeno">Jméno</label>
                    <input class="form-control" type="text" id="jmeno" required>
                </div>
                <div class="mb-3">
                    <label class="form-label" for="email">E-mail</label>
                    <input class="form-control" type="email" id="email" required>
                </div>
                <div class="mb-3">
                    <label class="form-label" for="heslo">Heslo</label>
                    <input class="form-control" type="password" id="heslo" minlength="6" required>
                </div>
                <p class="text-danger" id="chyba"></p>
                <button class="btn btn-dark" type="submit">Zaregistrovat</button>
                <a class="ms-2" href="#/prihlaseni">Už mám účet</a>
            </form>`;

        document.getElementById('formular').addEventListener('submit', (udalost) => {
            udalost.preventDefault();
            const jmeno = document.getElementById('jmeno').value;
            const email = document.getElementById('email').value;
            const heslo = document.getElementById('heslo').value;

            if (this.auth.register(jmeno, email, heslo)) {
                this.updateMenu();
                location.hash = '#/';
            } else {
                document.getElementById('chyba').textContent = 'Tento e-mail už někdo používá.';
            }
        });
    }

    // objednávky přihlášeného zákazníka
    showMyOrders() {
        const uzivatel = this.auth.current();
        const objednavky = this.db.getAll('orders').filter(o => o.user_id == uzivatel.id);

        if (objednavky.length == 0) {
            this.obsah.innerHTML = '<h1>Moje objednávky</h1><p>Zatím nemáte žádnou objednávku.</p>';
            return;
        }

        // nejnovější objednávky budou nahoře
        objednavky.reverse();

        let html = `
            <h1>Moje objednávky</h1>
            <div class="table-responsive">
            <table class="table align-middle">
                <tr><th>Číslo</th><th>Datum</th><th>Položky</th><th>Poznámka</th><th>Cena</th><th>Stav</th></tr>`;
        for (const o of objednavky) {
            html += `
                <tr>
                    <td>${o.id}</td>
                    <td>${this.formatDate(o.created_at)}</td>
                    <td>${this.itemsText(o)}</td>
                    <td>${o.note}</td>
                    <td>${o.total_price} Kč</td>
                    <td>${this.statusText(o.status)}</td>
                </tr>`;
        }
        html += '</table></div>';

        this.obsah.innerHTML = html;
    }

    // pomocné metody pro výpis objednávek

    formatDate(datum) {
        return new Date(datum).toLocaleDateString('cs-CZ');
    }

    // např. "2x Pistácie, 1x Mango"
    itemsText(objednavka) {
        const casti = [];
        for (const p of objednavka.items) {
            casti.push(p.quantity + 'x ' + p.name);
        }
        return casti.join(', ');
    }

    statusText(stav) {
        if (stav == 'done') {
            return '<span class="badge text-bg-success">Vyřízená</span>';
        }
        return '<span class="badge text-bg-warning">Nová</span>';
    }

    // administrace - všechny objednávky a pod nimi správa výrobků
    showAdmin() {
        const objednavky = this.db.getAll('orders');
        const uzivatele = this.db.getAll('users');
        objednavky.reverse();

        let html = `
            <h1>Administrace</h1>
            <h2 class="h4">Objednávky</h2>
            <div class="table-responsive">
            <table class="table align-middle">
                <tr><th>Číslo</th><th>Zákazník</th><th>Datum</th><th>Položky</th><th>Poznámka</th><th>Cena</th><th>Stav</th><th></th></tr>`;
        for (const o of objednavky) {
            const zakaznik = uzivatele.find(u => u.id == o.user_id);

            // tlačítko je jen u nových objednávek
            let tlacitko = '';
            if (o.status == 'new') {
                tlacitko = `<button class="btn btn-dark btn-sm" data-vyrizeno="${o.id}">Vyřízeno</button>`;
            }

            html += `
                <tr>
                    <td>${o.id}</td>
                    <td>${zakaznik.name}</td>
                    <td>${this.formatDate(o.created_at)}</td>
                    <td>${this.itemsText(o)}</td>
                    <td>${o.note}</td>
                    <td>${o.total_price} Kč</td>
                    <td>${this.statusText(o.status)}</td>
                    <td>${tlacitko}</td>
                </tr>`;
        }
        html += '</table></div>';

        if (objednavky.length == 0) {
            html += '<p>Zatím nepřišla žádná objednávka.</p>';
        }

        html += '<h2 class="h4 mt-4">Výrobky</h2><div id="admin-vyrobky"></div>';

        this.obsah.innerHTML = html;
        this.showAdminProducts(null);

        // označení objednávky jako vyřízené
        for (const tlacitko of this.obsah.querySelectorAll('[data-vyrizeno]')) {
            tlacitko.addEventListener('click', () => {
                const objednavka = objednavky.find(o => o.id == tlacitko.dataset.vyrizeno);
                objednavka.status = 'done';
                this.db.update('orders', objednavka);
                this.showAdmin();
            });
        }
    }

    // tabulka výrobků a formulář - když je vyplněný parametr, výrobek se upravuje, jinak se přidává nový
    showAdminProducts(upravovany) {
        const vyrobky = this.db.getAll('products');

        let html = `
            <div class="table-responsive">
            <table class="table align-middle">
                <tr><th>Název</th><th>Druh</th><th>Cena</th><th>V nabídce</th><th></th></tr>`;
        for (const v of vyrobky) {
            html += `
                <tr>
                    <td>${v.name}</td>
                    <td>${this.nazvyDruhu[v.type]}</td>
                    <td>${v.price} Kč</td>
                    <td>${v.is_active ? 'ano' : 'ne'}</td>
                    <td><button class="btn btn-outline-dark btn-sm" data-upravit="${v.id}">Upravit</button></td>
                </tr>`;
        }
        html += '</table></div>';

        // obrázek se vybírá z těch, které už jsou ve složce img
        let obrazky = '';
        for (const v of vyrobky) {
            if (!obrazky.includes(v.image)) {
                obrazky += `<option>${v.image}</option>`;
            }
        }

        html += `
            <h3 class="h5">${upravovany ? 'Úprava výrobku' : 'Nový výrobek'}</h3>
            <form id="formular-vyrobek" class="formular">
                <div class="mb-2">
                    <label class="form-label" for="v-nazev">Název</label>
                    <input class="form-control" type="text" id="v-nazev" required>
                </div>
                <div class="mb-2">
                    <label class="form-label" for="v-popis">Popis</label>
                    <input class="form-control" type="text" id="v-popis" required>
                </div>
                <div class="mb-2">
                    <label class="form-label" for="v-druh">Druh</label>
                    <select class="form-select" id="v-druh">
                        <option value="ice_cream">zmrzlina</option>
                        <option value="sorbet">sorbet</option>
                        <option value="cake">dort</option>
                    </select>
                </div>
                <div class="mb-2">
                    <label class="form-label" for="v-cena">Cena (Kč)</label>
                    <input class="form-control" type="number" id="v-cena" min="1" required>
                </div>
                <div class="mb-2">
                    <label class="form-label" for="v-obrazek">Obrázek</label>
                    <select class="form-select" id="v-obrazek">${obrazky}</select>
                </div>
                <div class="form-check mb-3">
                    <input class="form-check-input" type="checkbox" id="v-aktivni" checked>
                    <label class="form-check-label" for="v-aktivni">V nabídce</label>
                </div>
                <button class="btn btn-dark" type="submit">Uložit</button>
                <button class="btn btn-link" type="button" id="v-zrusit">Zrušit</button>
            </form>`;

        document.getElementById('admin-vyrobky').innerHTML = html;

        // při úpravě se formulář předvyplní
        if (upravovany) {
            document.getElementById('v-nazev').value = upravovany.name;
            document.getElementById('v-popis').value = upravovany.description;
            document.getElementById('v-druh').value = upravovany.type;
            document.getElementById('v-cena').value = upravovany.price;
            document.getElementById('v-obrazek').value = upravovany.image;
            document.getElementById('v-aktivni').checked = upravovany.is_active;
        }

        for (const tlacitko of this.obsah.querySelectorAll('[data-upravit]')) {
            tlacitko.addEventListener('click', () => {
                this.showAdminProducts(vyrobky.find(v => v.id == tlacitko.dataset.upravit));
            });
        }

        document.getElementById('v-zrusit').addEventListener('click', () => this.showAdminProducts(null));

        document.getElementById('formular-vyrobek').addEventListener('submit', (udalost) => {
            udalost.preventDefault();
            const vyrobek = {
                name: document.getElementById('v-nazev').value,
                description: document.getElementById('v-popis').value,
                type: document.getElementById('v-druh').value,
                price: Number(document.getElementById('v-cena').value),
                image: document.getElementById('v-obrazek').value,
                is_active: document.getElementById('v-aktivni').checked
            };

            if (upravovany) {
                vyrobek.id = upravovany.id;
                this.db.update('products', vyrobek);
            } else {
                this.db.add('products', vyrobek);
            }
            this.showAdminProducts(null);
        });
    }
}
