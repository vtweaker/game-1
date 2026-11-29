import assert from 'node:assert/strict';
import fs from 'node:fs';
import {countries} from '../dist/engine.mjs';
const map=JSON.parse(fs.readFileSync(new URL('../dist/world-map.json',import.meta.url)));
assert.equal(map.features.length,241);
const playable=map.features.filter(f=>f.id!==null);
assert.equal(playable.length,countries.length);
assert.deepEqual(playable.map(f=>f.id).sort((a,b)=>a-b),countries.map(c=>c.id));
for(const f of map.features){assert(f.path.startsWith('M')&&f.path.endsWith('Z'));assert(!/NaN|undefined|Infinity/.test(f.path));assert(f.anchor.every(Number.isFinite));assert.equal(f.anchor.length,2)}
for(const [id,iso]of [[0,'CAN'],[1,'USA'],[22,'FRA'],[24,'DEU'],[29,'UKR'],[44,'RUS'],[54,'JPN'],[59,'IDN'],[64,'FJI']])assert.equal(playable.find(f=>f.id===id).iso,iso);
assert(playable.find(f=>f.iso==='IDN').path.split('M').length>100);
assert(playable.find(f=>f.iso==='RUS').path.length>20000);
assert.equal(map.sourceSha256.length,64);
console.log('PASS: all 65 country IDs mapped, 241 territory shapes, finite projection, detailed islands and borders.');
