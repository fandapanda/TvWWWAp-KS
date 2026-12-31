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

    // katalog - karty výrobků, které jsou v nabídce
    showCatalog() {
        const nazvyDruhu = { ice_cream: 'zmrzlina', sorbet: 'sorbet', cake: 'dort' };
        const vyrobky = this.db.getAll('products');

        let html = '<h1>Katalog</h1><div class="row g-3">';
        for (const v of vyrobky) {
            if (!v.is_active) {
                continue;
            }
            html += `
                <div class="col-6 col-md-4 col-lg-3">
                    <div class="card h-100">
                        <div class="card-body">
                            <h2 class="card-title h5">${v.name}</h2>
                            <p class="text-muted mb-1">${nazvyDruhu[v.type]}</p>
                            <p class="card-text small">${v.description}</p>
                            <p class="fw-bold mb-0">${v.price} Kč</p>
                        </div>
                    </div>
                </div>`;
        }
        html += '</div>';

        this.obsah.innerHTML = html;
    }

    // ostatní obrazovky jsou zatím prázdné, doplním je postupně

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
