import assert from 'node:assert/strict';
import {countries,skills,causes,difficulties,fresh,ignite,warCost,tick,buy,eclipse,canBuy,warCount,validSave,checkEnd,parents,availableCause,scienceState,counterFor,economy,sustain,sustainCost,skillCost,migrateSave} from '../dist/engine.mjs';
assert.equal(countries.length,65);assert.equal(skills.length,40);assert.equal(new Set(skills.map(k=>k.id)).size,40);
assert.deepEqual([0,1,2].map(b=>skills.filter(k=>k.branch===b).length),[14,13,13]);
for(const k of skills){assert(Object.keys(k.effect).length);for(const id of parents(k)){const p=skills.find(k=>k.id===id);assert(p);assert.equal(p.branch,k.branch);assert(p.tier<k.tier)}}
for(const d of Object.keys(difficulties)){const s=fresh(d,42);assert(validSave(s));assert(ignite(s,0));assert(s.running);const p=s.power;tick(s);assert(s.power>p);assert(s.peace>0)}
const s=fresh('normal',42);s.power=1e6;assert.equal(warCost(s),20);ignite(s,0);assert.equal(warCost(s),36);ignite(s,1);assert.equal(warCost(s),65);ignite(s,2);assert.equal(warCost(s),117);const p=s.power;assert(!ignite(s,2));assert.equal(s.power,p);s.tension[2]=20;ignite(s,2);assert.equal(s.manualWars,4);
assert(!buy(s,'eternal'));assert(!buy(s,'flame'));assert(buy(s,'arms'));assert(!buy(s,'arms'));assert(buy(s,'flame'));assert(!buy(s,'eternal'));
// Every node can be reached and purchased through its graph.
for(let n=0;n<6;n++)for(const k of skills)if(canBuy(s,k))buy(s,k.id);assert.equal(s.skills.length,40);assert.equal(s.peaceLove,12);
// Unlock is enforced by the engine, not just by the dropdown.
const locked=fresh();locked.power=10000;locked.cause='religion';assert(!ignite(locked,0));assert(!availableCause(locked,'religion'));
const faith=fresh();faith.started=true;faith.running=true;faith.power=10000;faith.skills=['doubt','discord'];const before=scienceState(faith).rate;assert(buy(faith,'religion'));assert(Math.abs(scienceState(faith).rate/before-1.096)<1e-10);faith.cause='religion';ignite(faith,0);assert.equal(faith.peaceLove,15);for(let i=1;i<15;i++){faith.power=1e12;ignite(faith,i)}assert.equal(faith.peaceLove,35);
// Shock -> recovery -> expiration, including after peace. Reignition cannot reset the clock.
for(const id of ['drought','famine','crisis','trade']){const c=causes.find(c=>c.id===id),x=fresh('easy',60);x.skills=[id];x.power=10000;x.cause=id;ignite(x,0);const deadline=x.cycles[0].until;x.tension[0]=0;ignite(x,0);assert.equal(x.cycles[0].until,deadline);x.tension[0]=0;while(x.day<deadline)tick(x);assert.equal(counterFor(x,0).phase,'recovery');assert.equal(counterFor(x,0).science,c.science);assert.equal(counterFor(x,0).remaining,c.boost);assert(scienceState(x).recovery>=c.science);const end=x.cycles[0].until;while(x.day<end)tick(x);assert.equal(x.cycles[0],null)}
const cap=fresh();cap.cycles=cap.cycles.map(()=>({cause:'crisis',phase:'recovery',until:20}));assert.equal(scienceState(cap).recovery,.6);
const e=fresh();e.started=true;e.running=true;e.skills=['eclipse'];e.power=10000;e.peace=25;assert(eclipse(e));assert.equal(e.peace,20);assert(!eclipse(e));e.day+=20;assert(eclipse(e));
const support=fresh();support.power=10000;ignite(support,0);const cost=sustainCost(support),start=support.power;assert(sustain(support,0));assert.equal(support.power,start-cost);assert(!sustain(support,0));
const price=fresh();price.started=true;price.power=1000;const root=skills.find(k=>k.id==='echo'),prev=skillCost(price,root);buy(price,'arms');assert(skillCost(price,root)>prev);
const poor=fresh('hard');poor.tension.fill(100);assert(economy(poor).tribute<=4);assert(economy(poor).upkeep>0);assert(economy(poor).net<6);
s.running=false;const day=s.day;tick(s);assert.equal(s.day,day);
const passive=fresh('hard',25);ignite(passive,0);const fixed=warCost(passive);for(let i=0;i<1000&&!passive.ended;i++)tick(passive);assert(passive.ended);assert.equal(warCost(passive),fixed);assert(passive.tension.every(t=>t>=0&&t<=100));assert(validSave(passive));
const peace=fresh();peace.started=true;peace.running=true;peace.peace=99.99;tick(peace);assert.equal(peace.ended,'peace');const win=fresh();win.tension.fill(60);checkEnd(win);assert.equal(win.ended,'win');
const old={...fresh(),version:2,skills:['arms'],power:123};const migrated=migrateSave(old);assert(validSave(migrated));assert.equal(migrated.power,123);assert.deepEqual(migrated.skills,['arms']);assert(!validSave({...fresh(),cycles:[]}));
console.log('PASS: 40 working nodes, DAG prerequisites, prices, economy cap and upkeep, unlocks, religion and peace response, 4 timed recovery cycles, anti-reset, temporary science cap, cooldowns, support, pause, endings, migration.');
