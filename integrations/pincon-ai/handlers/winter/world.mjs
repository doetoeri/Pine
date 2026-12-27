import terrain from './land.mjs';
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const height=(x,z)=>Math.abs(x)>160||Math.abs(z)>84?null:(terrain[Math.round(z*4+336)*1281+Math.round(x*4+640)]||0)/100-.01;
const ok=(x,z)=>height(x,z)!=null && height(x,z)>=0;
const near=(p,balls)=>balls.filter(b=>!b.done&&dist(p,b)<4.8).sort((a,b)=>dist(p,a)-dist(p,b))[0];
const turns=[0,.42,-.42,.88,-.88,1.3,-1.3,1.72,-1.72,2.2,-2.2,2.78,-2.78,Math.PI];
const goal=21;
const fix=n=>Math.round(n*1000)/1000;
export function room(){return {people:{},balls:[],events:[],time:0,seq:0,rev:0}}
function emit(w,kind,payload){w.events.push({id:++w.seq,kind,...payload,time:w.time})}
function spawn(w,p){
 const found=near(p,w.balls);
 if(found)return found.id;
 for(const turn of turns){
  const a=p.a+turn,x=p.x+1.15*Math.sin(a),z=p.z+1.15*Math.cos(a);
  if(!ok(x,z)||Math.abs(height(x,z)-p.y)>.65)continue;
  if(w.balls.length>=64){
    const busy=Object.values(w.people).map(q=>q.ball);
    const oldest=w.balls.findIndex(b=>b.done||!busy.includes(b.id));
    if(oldest===-1)return 0;
    w.balls.splice(oldest,1);
  }
  const id=++w.seq;
  w.balls.push({id,x,y:height(x,z),z,a,d:0,progress:0,helpers:[],push:0,done:0});
  return id;
 }
 emit(w,'space',{who:p.id});return 0
}
function advance(w,b,group,dt){
 const dx=group.reduce((v,q)=>v+q.dx,0), dz=group.reduce((v,q)=>v+q.dz,0);
 let a=b.a;
 if(Math.hypot(dx,dz)>.18){
  const diff=Math.atan2(dx,dz)-a;
  a+=Math.min(3*dt,Math.max(-3*dt,Math.atan2(Math.sin(diff),Math.cos(diff))));
 }
 const step=Math.min(goal-b.d,dt*Math.min(4.75,1.75+1.05*(group.length-1)));
 let moved=false;
 for(const offset of turns){
  const heading=a+offset,s=Math.sin(heading),c=Math.cos(heading),x=b.x+step*s,z=b.z+step*c;
  if(!ok(x,z)||Math.abs(height(x,z)-b.y)>.55||!ok(x+s*.75,z+c*.75))continue;
  Object.assign(b,{x,y:height(x,z),z,a:Math.atan2(s,c),d:b.d+step});
  moved=true;break;
 }
 if(!moved){for(const q of group){q.ball=0;q.release=true;emit(w,'space',{who:q.id})}return}
 b.progress=Math.floor(100*b.d/goal);
 group.forEach((p,i)=>{
  if(!b.helpers.includes(p.id))b.helpers.push(p.id);
  const n=Math.min(6,group.length-6*Math.floor(i/6));
  const side=(i%6-(n-1)/2)*Math.min(.85,3.7/Math.max(1,n-1));
  const reach=1.12+.83*b.d/goal+Math.floor(i/6)*1.03;
  for(const off of [side,0,-side,1.5,-1.5,2.45,-2.45,Math.PI]){
   const face=b.a+off,x=b.x-Math.sin(face)*reach,z=b.z-Math.cos(face)*reach;
   if(ok(x,z)&&Math.abs(height(x,z)-b.y)<.75){Object.assign(p,{x,y:height(x,z),z,a:face});break}
  }
 });
 if(b.d>=goal-1e-6){
  b.done=w.time;b.progress=100;
  emit(w,'finish',{ball:b.id,count:b.helpers.length});
  // Leave clear sight lines to the face and scarf once the last layer lands.
  group.forEach((p,i)=>{
   p.ball=0;p.release=true;p.finished=w.time;
   if(i>3)return;
   const side=i%2?1:-1;
   for(const dx of [side*2.6,-side*2.6]){
    const x=b.x+dx,z=b.z+.8+Math.floor(i/2)*1.65;
    if(ok(x,z)&&Math.abs(height(x,z)-b.y)<.6){
     Object.assign(p,{x,y:height(x,z),z,a:-Math.sign(dx)*.45});break
    }
   }
  })
 }
}
function apply(w,cmd){
 const {id,nonce,op}=cmd;
 let p=w.people[id];
 if(op==='join'){
  if(!p){
   if(Object.keys(w.people).length>=32)return;
   let seat=0;while(Object.values(w.people).some(q=>q.seat===seat))seat++;
   const x=-36+[-1,1,-2.4,2.4,-3.45,3.45,0,0][seat%8],z=17+[1.42,1.42,1,1,0,0,2.6,-2.5][seat%8]+Math.floor(seat/8)*.54;
   p=w.people[id]={id,seat,x,y:0,z,a:0,mode:'cover',ball:0,dx:0,dz:0,pushUntil:0,release:false};
  }
  Object.assign(p,{nonce,seen:w.time,num:0,ball:0,release:false});return
 }
 if(!p||nonce!==p.nonce||!Number.isSafeInteger(cmd.num)||cmd.num<=p.num)return;
 p.seen=w.time;p.num=cmd.num;
 if(op==='leave'){delete w.people[id];return}
 if(['play','map','read','boat','cover'].includes(cmd.mode))p.mode=cmd.mode;
 if(p.mode!=='play'){p.ball=0;p.release=false}
 if(!p.ball && (p.mode==='play'||p.mode==='boat') && w.time-(p.finished||0)>450){
  const {x,y,z,a}=cmd;
  if([x,y,z,a].every(Number.isFinite)&&Math.abs(x)<=160&&Math.abs(z)<=84&&Math.abs(a)<10000&&y>=-1&&y<7){
   const limit=3+Math.min(1.5,(w.time-(p.lastMove||0))/1000)*74;
   if(dist(p,cmd)<=limit||p.mode==='boat')Object.assign(p,{x,y,z,a,lastMove:w.time});
   else emit(w,'snap',{who:p.id})
  }
 }
 if(p.mode!=='play')return;
 if(!cmd.push){p.ball=0;p.release=false}
 else if(!p.release){
  if(!p.ball&&ok(p.x,p.z)&&p.y<2.5)p.ball=spawn(w,p);
  if(!p.ball){p.release=true;emit(w,'space',{who:p.id})}
  p.pushUntil=w.time+1450;
  for(const k of ['dx','dz'])p[k]=Number.isFinite(cmd[k])&&Math.abs(cmd[k])<=1.01?cmd[k]:0;
 }
 if(['wave','heart','clap','snow'].includes(cmd.icon)&&w.time-(p.wave||0)>750){
  p.wave=w.time;emit(w,'wave',{who:id,icon:cmd.icon});
 }
 if(cmd.toss&&!p.ball&&w.time-(p.threw||0)>800){
  const q=Object.values(w.people).filter(v=>v!==p&&v.mode==='play'&&dist(v,p)<14&&Math.abs(v.y-p.y)<2)
    .sort((a,b)=>dist(a,p)-dist(b,p))[0];
  const x=q?q.x:p.x+Math.sin(p.a)*9,z=q?q.z:p.z+Math.cos(p.a)*9;
  p.threw=w.time;
  emit(w,'throw',{who:id,x:p.x,y:p.y,z:p.z,tx:x,ty:q?q.y:p.y,tz:z,duration:490+31*Math.hypot(x-p.x,z-p.z)});
 }
}
export function reduce(w,commands,now){
 w.time=Math.min(now,Math.max(now-1450,w.time||now));
 const players=Object.values(w.people);
 for(const p of players)if(now-p.seen>22000)delete w.people[p.id];
 while(w.time<now){
  const dt=Math.min(55,now-w.time);
  w.time+=dt;
  for(const p of players)if(p.ball&&p.pushUntil<w.time)p.ball=0;
  for(const b of w.balls){
   if(b.done)continue;
   const group=Object.values(w.people).filter(p=>p.ball===b.id);
   if(group.length)advance(w,b,group,dt/1000);
  }
 }
 for(const c of commands)apply(w,c);
 for(const b of w.balls)b.push=Object.values(w.people).filter(p=>p.ball===b.id).length;
 for(const ev of w.events.slice()){
  if(ev.kind==='throw'&&!ev.landed&&now>=ev.time+ev.duration){
   ev.landed=true;
   const q=Object.values(w.people).find(p=>p.id!==ev.who&&p.mode==='play'&&Math.hypot(p.x-ev.tx,p.z-ev.tz)<1.35&&Math.abs(p.y-ev.ty)<1.5);
   emit(w,'hit',{who:q?.id||'',shot:ev.id,from:ev.who});
  }
 }
 w.events=w.events.filter(e=>now-e.time<3000).slice(-80);w.rev++;
 return w
}
export function packet(w){
 return {rev:w.rev,time:w.time,events:w.events,
 people:Object.values(w.people).filter(p=>p.mode!=='cover').map(p=>[p.id,p.seat,fix(p.x),fix(p.y),fix(p.z),fix(p.a),p.mode,p.ball]),
 balls:w.balls.map(b=>({id:b.id,x:fix(b.x),y:fix(b.y),z:fix(b.z),travel:fix(b.d),heading:fix(b.a),progress:b.progress,push:b.push,helpers:b.helpers.length,done:b.done}))}
}
