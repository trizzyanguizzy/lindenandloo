import assert from 'node:assert'; import cfg from './site.config.mjs'; import {recommend,quote} from './src/quote.mjs';
const r=(guests,hours=5,bar=true)=>{const x=recommend(cfg,{guests,hours,bar});return x.trailer.id+x.count};
assert.equal(r(50),'blossom1');assert.equal(r(100),'blossom1');assert.equal(r(100,8),'linden1');assert.equal(r(150,8),'linden1');assert.equal(r(200),'linden1');assert.equal(r(200,8),'arbor1');assert.equal(r(300),'arbor1');assert.equal(r(300,8),'arbor2');assert.equal(r(600),'arbor2');
assert.equal(quote(cfg,{trailerId:'linden'}).total,1695);
assert.equal(quote(cfg,{trailerId:'blossom',miles:58,extras:['generator','basket']}).total,1295+72+195+75);
assert.equal(quote(cfg,{trailerId:'linden',weekday:true}).total,1695-254);
assert.equal(quote(cfg,{trailerId:'arbor',count:2,days:4,miles:50,extras:['generator']}).total,4390+590+80+390);
console.log('price tests pass');
