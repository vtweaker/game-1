import assert from 'node:assert/strict';
import {fresh,ignite,tick,worldEvents,protectedByPeace,tourism,migrateSave,validSave,difficulties,warCount} from '../dist/engine.mjs';
for(const level of Object.keys(difficulties)){
 const s=fresh(level,20);s.started=true;s.running=true;s.power=100000;s.tension.fill(75);s.peaceUntil[0]=s.day+3;s.tension[0]=0;
 assert.equal(ignite(s,0),false);tick(s);assert.equal(s.tension[0],0);assert(protectedByPeace(s,0));tick(s);assert.equal(s.tension[0],0);
 s.day=s.peaceUntil[0];assert.equal(protectedByPeace(s,0),false);assert.equal(ignite(s,0),true);assert(tourism(s,0)>0);assert(validSave(s));
 const old={...s,version:3};delete old.peaceUntil;assert(validSave(migrateSave(old)));
}
let peaceEvents=0,incidents=0,touristWars=0;
for(let seed=1;seed<=300;seed++){
 const s=fresh('nightmare',seed);s.tension.fill(59);s.started=true;s.running=true;
 for(let i=0;i<100;i++){s.day++;worldEvents(s)}
 peaceEvents+=s.enlightenments;incidents+=s.touristIncidents;touristWars+=s.randomWars;
 for(let i=0;i<s.tension.length;i++)if(protectedByPeace(s,i))assert.equal(s.tension[i],0);
 assert(validSave(s));
}
assert(peaceEvents>0&&incidents>0&&touristWars>0);
const a=fresh('hard',123),b=fresh('hard',123);ignite(a,35);ignite(b,35);for(let i=0;i<100;i++){tick(a);tick(b)}assert.deepEqual(a,b);
console.log('PASS: peace immunity, expiry clock, migration, tourism outbreaks, seeded replay', {peaceEvents,incidents,touristWars});
