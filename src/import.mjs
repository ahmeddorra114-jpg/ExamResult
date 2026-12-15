export function importRows(db,rows,{mode="after"}={}){
 if(!Array.isArray(rows)||!rows.length)throw Error('Empty input');
 const seats=new Set(); for(const r of rows){if(!r||!/^\d{1,12}$/.test(r.seat)||!/^\d{14}$/.test(r.national_id)||typeof r.name!=='string'||!r.name.trim()||!Number.isInteger(r.score)||r.score<0||r.score>100||seats.has(r.seat))throw Error('Invalid or duplicate row'); seats.add(r.seat);}
 if(!['before','after'].includes(mode))throw Error('Invalid mode');
 const write=()=>{db.exec('DELETE FROM results');const put=db.prepare('INSERT INTO results VALUES(?,?,?,?)');for(const r of rows)put.run(r.seat,r.national_id,r.name,r.score);};
 if(mode==='before'){write();return;}
 db.exec('BEGIN');try{write();db.exec('COMMIT');}catch(e){db.exec('ROLLBACK');throw e;}
}
