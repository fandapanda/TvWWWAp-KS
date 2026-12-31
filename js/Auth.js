// Registrace a přihlášení uživatelů
export class Auth {

    constructor(db) {
        this.db = db;
    }

    // vrátí false, když už e-mail někdo používá
    register(name, email, password) {
        const uzivatele = this.db.getAll('users');
        if (uzivatele.find(u => u.email == email)) {
            return false;
        }
        const novy = this.db.add('users', { name: name, email: email, password: password, role: 'customer' });
        localStorage.setItem('ld_user', novy.id);
        return true;
    }

    // vrátí true, když sedí e-mail i heslo
    login(email, password) {
        const uzivatele = this.db.getAll('users');
        const uzivatel = uzivatele.find(u => u.email == email && u.password == password);
        if (!uzivatel) {
            return false;
        }
        localStorage.setItem('ld_user', uzivatel.id);
        return true;
    }

    logout() {
        localStorage.removeItem('ld_user');
    }

    // přihlášený uživatel nebo null
    current() {
        const id = localStorage.getItem('ld_user');
        const uzivatel = this.db.getAll('users').find(u => u.id == id);
        return uzivatel || null;
    }
}
