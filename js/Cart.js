// Košík - položky jsou uložené v localStorage, takže vydrží i po zavření prohlížeče
export class Cart {

    getItems() {
        const ulozeno = localStorage.getItem('ld_cart');
        if (ulozeno == null) {
            return [];
        }
        return JSON.parse(ulozeno);
    }

    save(polozky) {
        localStorage.setItem('ld_cart', JSON.stringify(polozky));
    }

    // přidá výrobek, když už v košíku je, jen zvýší počet kusů
    add(product) {
        const polozky = this.getItems();
        const polozka = polozky.find(p => p.id == product.id);
        if (polozka) {
            polozka.quantity++;
        } else {
            polozky.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
        }
        this.save(polozky);
    }

    setQuantity(id, quantity) {
        if (quantity < 1) {
            this.remove(id);
            return;
        }
        const polozky = this.getItems();
        polozky.find(p => p.id == id).quantity = quantity;
        this.save(polozky);
    }

    remove(id) {
        const polozky = this.getItems().filter(p => p.id != id);
        this.save(polozky);
    }

    // celková cena košíku
    getTotal() {
        let celkem = 0;
        for (const p of this.getItems()) {
            celkem += p.price * p.quantity;
        }
        return celkem;
    }

    // počet kusů v košíku (pro menu)
    getCount() {
        let pocet = 0;
        for (const p of this.getItems()) {
            pocet += p.quantity;
        }
        return pocet;
    }

    clear() {
        this.save([]);
    }
}
