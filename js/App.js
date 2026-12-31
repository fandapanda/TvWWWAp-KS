// Hlavní třída aplikace - přepíná obrazovky podle adresy za #
export class App {

    constructor(db) {
        this.db = db;
        this.obsah = document.getElementById('obsah');
    }

    start() {
        window.addEventListener('hashchange', () => this.route());
        this.route();
    }

    // podle adresy vybere, která obrazovka se má zobrazit
    route() {
        const adresa = location.hash;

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

    // zatím jsou obrazovky prázdné, doplním je postupně

    showCatalog() {
        this.obsah.innerHTML = '<h1>Katalog</h1><p>Tady bude seznam výrobků.</p>';
    }

    showCart() {
        this.obsah.innerHTML = '<h1>Košík</h1><p>Tady bude košík.</p>';
    }

    showLogin() {
        this.obsah.innerHTML = '<h1>Přihlášení</h1><p>Tady bude přihlašovací formulář.</p>';
    }

    showRegister() {
        this.obsah.innerHTML = '<h1>Registrace</h1><p>Tady bude registrační formulář.</p>';
    }

    showMyOrders() {
        this.obsah.innerHTML = '<h1>Moje objednávky</h1><p>Tady bude seznam objednávek.</p>';
    }

    showAdmin() {
        this.obsah.innerHTML = '<h1>Administrace</h1><p>Tady bude správa výrobků a objednávek.</p>';
    }
}
