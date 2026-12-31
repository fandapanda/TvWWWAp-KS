// Jednoduchá "databáze" - tabulky jsou uložené jako JSON v localStorage
export class Database {

    // při prvním spuštění připraví tabulky
    async load() {
        // když se změní výchozí data, stačí zvýšit číslo verze a tabulky se založí znovu
        const verze = '2';
        if (localStorage.getItem('ld_verze') == verze) {
            return;
        }
        localStorage.setItem('ld_verze', verze);

        // výrobky se poprvé načtou ze souboru
        const odpoved = await fetch('data/products.json');
        this.save('products', await odpoved.json());

        // účet administrátora je založený předem
        this.save('users', [
            { id: 1, name: 'Admin', email: 'admin@ledovadilna.cz', password: 'admin123', role: 'admin' }
        ]);
        this.save('orders', []);
    }

    getAll(tabulka) {
        return JSON.parse(localStorage.getItem('ld_' + tabulka));
    }

    save(tabulka, zaznamy) {
        localStorage.setItem('ld_' + tabulka, JSON.stringify(zaznamy));
    }

    // přidá nový záznam (nic se nemaže, takže id je pořadí záznamu)
    add(tabulka, zaznam) {
        const zaznamy = this.getAll(tabulka);
        zaznam.id = zaznamy.length + 1;
        zaznamy.push(zaznam);
        this.save(tabulka, zaznamy);
        return zaznam;
    }

    // přepíše záznam se stejným id
    update(tabulka, zaznam) {
        const zaznamy = this.getAll(tabulka);
        const i = zaznamy.findIndex(z => z.id == zaznam.id);
        zaznamy[i] = zaznam;
        this.save(tabulka, zaznamy);
    }
}
