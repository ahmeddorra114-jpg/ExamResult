import {DatabaseSync} from 'node:sqlite';
import assert from 'node:assert/strict';
import {importRows} from '../src/import.mjs';
const original=[{seat:'1',national_id:'90000000000001',name:'Original A',score:80},{seat:'2',national_id:'90000000000002',name:'Original B',score:90}];
const incoming=[{seat:'3',national_id:'90000000000003',name:'New A',score:70},{seat:'4',national_id:'90000000000004',name:'New B',score:75}];
for(const mode of ['before','after']){
 const db=new DatabaseSync(':memory:');
 db.exec('CREATE TABLE results(seat TEXT NOT NULL,national_id TEXT NOT NULL,name TEXT NOT NULL,score INTEGER NOT NULL CHECK(score BETWEEN 0 AND 100)); CREATE UNIQUE INDEX seat_idx ON results(seat);');
 const snapshot=()=>db.prepare('SELECT * FROM results ORDER BY seat').all().map(r=>({...r}));
 importRows(db,original);
 db.exec("CREATE TRIGGER simulated_failure BEFORE INSERT ON results WHEN NEW.seat='4' BEGIN SELECT RAISE(ABORT,'Simulated database write failure'); END;");
 console.log(`\nRELIABILITY ${mode.toUpperCase()} | Transaction ${mode==='after'?'ON':'OFF'}`);
 assert.throws(()=>importRows(db,incoming,{mode}),/Simulated database write failure/);
 const actual=snapshot();
 assert.deepEqual(actual,mode==='after'?original:incoming.slice(0,1));
 console.log('Import failed as expected.');
 console.log('Original rows preserved:',actual.filter(r=>original.some(o=>o.seat===r.seat)).length,'/ 2');
 console.log('Partial new rows:',actual.filter(r=>incoming.some(o=>o.seat===r.seat)).length);
 console.log('Stored rows:',JSON.stringify(actual));
 db.exec('DROP TRIGGER simulated_failure');
 importRows(db,incoming,{mode});assert.deepEqual(snapshot(),incoming);
 console.log('Valid import: PASS');db.close();
}
console.log('\nPASS: before loses original data; after rolls back and preserves original data.');
