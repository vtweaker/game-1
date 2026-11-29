import assert from 'node:assert/strict';
import {fresh,ignite,scienceState,tick} from '../dist/engine.mjs';
const s=fresh();ignite(s,0);assert.equal(s.pendingWarRewards.length,1);assert.equal(s.pendingWarRewards[0].country,0);assert.equal(ignite(s,0),false);assert.equal(s.pendingWarRewards.length,1);
s.tension.fill(0);s.tension.fill(70,0,48);assert.equal(scienceState(s).globalWarSlowdown,0);s.tension[48]=70;assert.equal(scienceState(s).globalWarSlowdown,.12);s.tension[48]=0;assert.equal(scienceState(s).globalWarSlowdown,0);
let attack=false,aid=false,success=false;
for(let seed=1;seed<=100;seed++){const n=fresh('hard',seed);n.started=true;n.running=true;n.day=6;n.tension.fill(58);tick(n);attack ||= n.events.some(e=>e.text.includes('напала на миротворцев'));aid ||= n.events.some(e=>e.text.includes('борьба за гуманитарную'));success ||= n.events.some(e=>e.text.includes('Мирная миссия ООН'));}
assert(attack&&aid&&success);console.log('PASS: outbreak reward events, strict >75% science threshold, both UN complications and successful missions');
