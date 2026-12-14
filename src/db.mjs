import {DatabaseSync} from 'node:sqlite';
import {mkdirSync} from 'node:fs';
export function openDB(){mkdirSync('data',{recursive:true}); const db=new DatabaseSync('data/results.db'); db.exec('PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS results(seat TEXT NOT NULL, national_id TEXT NOT NULL, name TEXT NOT NULL, score INTEGER NOT NULL CHECK(score BETWEEN 0 AND 100));'); return db;}
