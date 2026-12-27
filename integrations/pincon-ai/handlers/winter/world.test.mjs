import assert from 'node:assert/strict';
import {room,packet,reduce} from './world.mjs';
const start=1798378440000;
function test(at,count){
 let time=start,w=room(),n=0;
 const cmd=(j,op='input',overrides={})=>({id:'id'+j,nonce:'n'+j,op,num:++n,mode:'play',...overrides});
 const all=(op,args)=>Array.from({length:count},(_,j)=>cmd(j,op,args));
 const tick=(events,ms=300)=>{time+=ms;reduce(w,events,time)};
 tick(all('join')); tick(all('input'));
 for(const p of Object.values(w.people)){p.x=at[0];p.z=at[1];p.y=at[2];p.a=.85}
 for(let i=0;i<60&&!w.balls[0]?.done;i++)tick(all('input',{push:true}));
 const state=packet(w);
 assert.equal(state.balls.length,1);
 assert.equal(state.balls[0].helpers,count);
 assert.equal(state.balls[0].progress,100);
 assert.equal(state.people.length,count);
 const duration=time-start-900;
 const previous=JSON.parse(JSON.stringify(state.balls));
 tick(all('leave'));
 assert.equal(packet(w).people.length,0);
 w=JSON.parse(JSON.stringify(w));
 tick([cmd(0,'join')],3600000);
 assert.deepEqual(packet(w).balls,previous);
 console.log(JSON.stringify({at,count,duration,x:previous[0].x,z:previous[0].z}))
}
for(const at of [[-36,17,0],[42,18,0],[64,14,0],[0,-10,1.86]])for(const count of [1,2,32])test(at,count)
