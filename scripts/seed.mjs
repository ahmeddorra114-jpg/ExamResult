import {openDB} from '../src/db.mjs';
const db=openDB(); const n=Number(process.argv[2]||600000); db.exec('BEGIN; DELETE FROM results;'); const insert=db.prepare('INSERT INTO results VALUES(?,?,?,?)'); for(let i=1;i<=n;i++)insert.run(String(100000+i),String(90000000000000+i),`Student ${i}`,i%101); db.exec('COMMIT'); db.close(); console.log(`Seeded ${n} synthetic records.`);
