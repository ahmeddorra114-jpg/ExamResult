export function importRows(db,rows){
 if(!Array.isArray(rows)||!rows.length)throw Error('Empty input');
 const seats=new Set(); for(const r of rows){if(!r||!/^\d{1,12}$/.test(r.seat)||!/^\d{14}$/.test(r.national_id)||typeof r.name!=='string'||!r.name.trim()||!Number.isInteger(r.score)||r.score<0||r.score>100||seats.has(r.seat))throw Error('Invalid or duplicate row'); seats.add(r.seat);}
 db.exec('BEGIN'); try{db.exec('DELETE FROM results');const put=db.prepare('INSERT INTO results VALUES(?,?,?,?)');for(const r of rows)put.run(r.seat,r.national_id,r.name,r.score);db.exec('COMMIT');}catch(e){db.exec('ROLLBACK');throw e;}
}
