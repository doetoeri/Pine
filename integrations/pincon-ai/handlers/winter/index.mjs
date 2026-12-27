import { createHash,randomBytes } from 'node:crypto';
import { room, reduce, packet } from './world.mjs';

const digest=x=>createHash('sha256').update(x).digest('hex');
const sends=(res,status,data)=>{res.statusCode=status;res.setHeader('Content-Type','application/json;charset=utf-8');res.end(JSON.stringify(data))};
function parse(req){
 const b=req.body;
 if(Buffer.isBuffer(b))return JSON.parse(b.toString());
 if(typeof b==='string')return JSON.parse(b);
 return b;
}
export function makeHandler({requireProfile,firestore,origins}){
 const cache=new Map(), watchers=new Set(), queue=[];
 let unsubscribe,timer,busy=false;
 const ref=()=>firestore().doc('schools/gochon-high/issue8Winter/2026-1-8-v1');
 // Some webviews hold small stream frames until the next heartbeat.
 const send=(res,payload)=>{
  if(res.destroyed||res.writableEnded)return;
  const body='data: '+JSON.stringify(payload)+'\n\n';
  res.write(body);
  res.flush?.();
  if(!res.winterFlush)res.winterFlush=setTimeout(()=>{
   res.winterFlush=null;
   if(!res.destroyed&&!res.writableEnded){res.write(': frame\n\n');res.flush?.()}
  },55)
 };
 const schedule=()=>{if(!busy&&!timer&&queue.length)timer=setTimeout(flush,75)};
 async function flush(){
  busy=true;timer=null;
  const batch=queue.splice(0,256);
  try{
   const value=await firestore().runTransaction(async tx=>{
    const doc=ref(),item=await tx.get(doc),now=Date.now();
    const w=item.exists?item.data():room();
    const day=Math.floor((now+32400000)/86400000);
    if(w.day!==day){w.day=day;w.writes=0}
    if(w.writes>=10000)throw Object.assign(new Error('budget'),{status:429});
    w.writes++;
    reduce(w,batch.map(i=>i.cmd),now);
    tx.set(doc,w);return w;
   },{maxAttempts:5});
   for(const {cmd,resolve} of batch){
    const me=value.people[cmd.id];
    resolve({accepted:cmd.op==='leave'||me?.nonce===cmd.nonce,me,world:value})
   }
  }catch(e){for(const i of batch)i.reject(e)}
  finally{busy=false;schedule()}
 }
 function update(cmd){
  return new Promise((resolve,reject)=>{
   if(queue.length>=256)return reject({status:429});
   queue.push({cmd,resolve,reject});schedule()
  })
 }
 async function identify(req){
  const header=String(req.headers.authorization||'');
  if(!/^Bearer [^ ]{12,6000}$/.test(header))throw {status:401};
  const hash=digest(header),now=Date.now();
  let a=cache.get(hash);
  if(a&&a.until>now)return a;
  const {profile:p,token:t}=await requireProfile(req);
  if(!p||p.status!=='ACTIVE'||p.schoolId!=='gochon-high'||p.grade!==1||p.classNumber!==8||
     p.classKey!=='1-8'||p.mustChangePin||p.uid!==t.uid||!p.roles?.includes('STUDENT')||
     !t.email?.endsWith('@students.pincon.invalid'))throw {status:403};
  if(cache.size>=80)cache.clear();
  a={id:digest('winter-2026/'+t.uid).slice(0,16),until:Math.min(now+60000,t.exp*1000)};
  cache.set(hash,a);return a;
 }
 function stream(res,id,nonce){
  res.setHeader('Content-Type','text/event-stream; charset=utf-8');
  res.setHeader('X-Accel-Buffering','no');
  res.flushHeaders?.();
  const record={id,nonce,res};
  watchers.add(record);
  const pulse=setInterval(()=>{if(!res.destroyed)res.write(': live\n\n')},9000);
  const timeout=setTimeout(()=>{send(res,{renew:true});res.end()},51000);
  function close(){
   clearTimeout(timeout);clearInterval(pulse);watchers.delete(record);
   if(!watchers.size){unsubscribe?.();unsubscribe=null}
  }
  res.once('close',close);res.once('finish',close);
  send(res,{stream:true});
  if(!unsubscribe){
   unsubscribe=ref().onSnapshot(snap=>{
    if(!snap.exists)return;
    const w=snap.data(),snapshot=packet(w);
    for(const row of watchers){
     if(w.people[row.id]?.nonce!==row.nonce){send(row.res,{displaced:true});row.res.end()}
     else send(row.res,snapshot)
    }
   },()=>{for(const row of watchers)row.res.end();unsubscribe=null})
  }
 }
 return async function winter(req,res){
  res.setHeader('Cache-Control','private, no-store, max-age=0, no-transform');
  res.setHeader('Vary','Origin');
  const origin=req.headers.origin;
  if(!origins.includes(origin))return sends(res,403,{error:'origin'});
  res.setHeader('Access-Control-Allow-Origin',origin);
  res.setHeader('Access-Control-Allow-Headers','authorization,content-type');
  res.setHeader('Access-Control-Allow-Methods','POST,OPTIONS');
  res.setHeader('Access-Control-Max-Age','3600');
  if(req.method==='OPTIONS'){res.statusCode=204;return res.end()}
  if(req.method!=='POST')return sends(res,405,{error:'method'});
  try{
   const cmd=parse(req);
   if(!cmd||typeof cmd!=='object'||Array.isArray(cmd)||JSON.stringify(cmd).length>1000)return sends(res,400,{error:'body'});
   const actor=await identify(req),id=actor.id,op=cmd.op;
   if(op==='join'){
    const nonce=randomBytes(16).toString('hex');
    const {me,accepted,world}=await update({id,nonce,op});
    if(!accepted)return sends(res,409,{error:'full'});
    return sends(res,200,{id,nonce,me:[me.seat,me.x,me.y,me.z,me.a],state:packet(world)})
   }
   if(typeof cmd.nonce!=='string'||!/^[0-9a-f]{32}$/.test(cmd.nonce))return sends(res,400,{error:'nonce'});
   if(op==='stream'){
    const snap=await ref().get();
    if(snap.data()?.people?.[id]?.nonce!==cmd.nonce)return sends(res,409,{error:'expired'});
    const closed=new Promise(done=>{res.once('close',done);res.once('finish',done)});
    stream(res,id,cmd.nonce);
    send(res,packet(snap.data()));
    return await closed
   }
   if(!['input','leave'].includes(op))return sends(res,400,{error:'op'});
   if(op==='input'&&Date.now()-(actor.recent||0)<75)return sends(res,202,{throttled:true});
   actor.recent=Date.now();
   const {accepted,world}=await update({...cmd,id});
   return sends(res,accepted?200:409,accepted?{rev:world.rev,echo:packet(world)}:{error:'expired'});
  }catch(err){
   if(!res.headersSent)return sends(res,[401,403,429].includes(err?.status)?err.status:503,{error:'unavailable'});
   res.end()
  }
 }
}
