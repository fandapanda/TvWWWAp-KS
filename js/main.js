import { App } from './App.js';
import { Database } from './Database.js';

// nejdřív se připraví data, potom se spustí aplikace
const db = new Database();
await db.load();

const app = new App(db);
app.start();
