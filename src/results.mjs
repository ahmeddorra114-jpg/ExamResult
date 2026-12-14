export function repository(db,mode){
 if(mode==='after')db.exec('CREATE UNIQUE INDEX IF NOT EXISTS seat_idx ON results(seat)'); else db.exec('DROP INDEX IF EXISTS seat_idx');
 const query=db.prepare('SELECT name,seat,score FROM results WHERE seat=? AND national_id=?');
 return {lookup:(seat,id)=>query.get(seat,id)};
}
