'use strict';
const Winter=(()=>{
 const by=id=>document.getElementById(id), gate=by('gate'), info=by('gateInfo'), form=by('identity');
 const coats=['#2651cb','#dd4730','#0a806e','#8753a1','#dd862e','#b94877','#345477','#639439'];
 const names='눈송이 솔방울 고드름 귤 꿀밤 겨울별 목도리 눈꽃 장갑 단추 산들 반달 새벽 온기 노을 별빛 함박눈 설탕 봄비 달빛 코코아 방울 모자 구름 편지 겨울잠 바람 서리 종이배 리본 산타 새눈'.split(' ');
 const icons={wave:'👋',heart:'❤️',clap:'👏',snow:'⛄'};
 const f2=v=>Math.round(v*100)/100,blank=()=>({people:[],balls:[],events:[],rev:-1});
 let env,session,auth,user,book=false,afterBook,afterAuth,net=false,joining=false,disconnect=false;
 let world=blank(),num=0,revision=-1,action={},rolling=false,locked=false,latest=0,focusBall=0,endpoint,controller;
 let seen=new Set(),gestures=new Map(),lastSent='',sentTime=0,retry=0,epoch=0,inflight=false;
 function panel(title,message,which){
  by('gateTitle').textContent=title;info.textContent=message;by('gateError').textContent='';
  for(const id of ['identity','joinBook','roster'])by(id).hidden=id!==which;
  if(!gate.open)gate.showModal();
  if(env)env.clear();
 }
 function fail(message){by('gateError').textContent=message}
 by('gateX').onclick=()=>gate.close();
 gate.addEventListener('keydown',e=>e.stopPropagation());
 gate.addEventListener('close',()=>{form.pin.value='';if(rolling)roll(false)});
 function openBook(callback){
  if(!session)return signIn(()=>openBook(callback));
  if(book)return callback();
  afterBook=callback;
  panel('우리 문집','이 기기에 저장한 Paper Islands 겨울판 원본 HTML을 선택하세요. 이 창에서만 열리며 파일은 전송되지 않아요.','joinBook');
 }
 by('chooseFile').onchange=async ev=>{
  const file=ev.target.files[0];if(!file)return;
  ev.target.value='';
  try{
   if(file.size>45000000)throw Error();
   const source=await file.text();
   const get=key=>JSON.parse(source.split('id="'+key+'">')[1].split('</script>')[0]);
   const rows=get('archive'),pics=get('images');
   if(!Object.keys(pics).every(k=>/^(?:t?photo|t?art|p)\d+$/.test(k)&&typeof pics[k]==='string'&&/^[\w+/=]+$/.test(pics[k])))throw Error();
   const accepted={};
   for(const key of ['post','market','books','art','photo','observatory']){
    if(!Array.isArray(rows[key])||!rows[key].length||!rows[key].every(row=>Array.isArray(row)&&Number.isInteger(row[0])&&row.slice(1).every(x=>x==null||typeof x==='string')))throw Error();
    accepted[key]=rows[key];
   }
   const labels=source.match(/const labels=\['([^'\n]*)','([^'\n]*)'\]/);
   const votes=source.match(/\[(\d+),(\d+)\]\.map\(\(n,j\)=>.?<div class="statline"/)?.slice(1).map(Number)||[];
   LibraryGame.attach(accepted,pics,labels?.slice(1),votes);
   // Only base64 font bytes from the original are accepted. No imported scripts or HTML run.
   for(const m of source.matchAll(/@font-face\{font-family:"?(Issue8-[a-z]+|Manuscript)"?;src:url\((data:font\/woff2?;base64,[\w+/=]+)\)/g)){
    const f=new FontFace(m[1],'url('+m[2]+')');document.fonts.add(f);f.load().catch(()=>{});
   }
   book=true;gate.close();by('mag-cover').textContent='문집 바로 읽기　→';afterBook?.()
  }catch{fail('문집 자료를 읽지 못했어요. 사진과 원고가 포함된 겨울판 HTML을 선택하세요.')}
 };
 async function api(data,stream=false,keepalive=false){
  const token=await user.getIdToken();
  const response=await fetch(endpoint,{method:'POST',cache:'no-store',credentials:'omit',redirect:'error',
   headers:{authorization:'Bearer '+token,'content-type':'application/json'},body:JSON.stringify(data),keepalive,
   signal:stream?controller.signal:AbortSignal.timeout(12500)});
  if(!response.ok)throw Object.assign(Error('session'),{status:response.status});
  return stream?response:response.json()
 }
 const explanation=e=>({401:'PinCon에서 다시 로그인해 주세요.',403:'활성화된 1학년 8반 학생 계정만 이용할 수 있어요. 임시 PIN은 PinCon에서 먼저 변경하세요.',409:'접속 상태를 확인한 후 다시 시도해 주세요.',429:'오늘의 마을 이용 한도에 도달했어요.'}[e.status]||'마을에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.');
 async function signIn(done){
  if(joining)return;
  afterAuth=done;
  panel('PinCon','학급 계정을 확인하고 있어요.');
  joining=true;
  try{
   await import('/firebase-config.js');
   endpoint='https://pincon-ai-git-main-doeyoungkims-projects.vercel.app/api/class-ops-router?route=winter';
   auth=await import('/next/core/student-auth.js');
   user=await auth.currentFirebaseUser();
   if(!auth.isStudentFirebaseUser(user))return loginForm();
   if(gate.open)await join();
  }catch(e){loginForm();fail(explanation(e))}
  finally{joining=false}
 }
 function loginForm(){panel('PinCon','1학년 8반 학생 계정으로 로그인하세요.','identity')}
 form.onsubmit=async ev=>{
  ev.preventDefault();if(joining||!auth)return;
  joining=true;fail('');const button=form.querySelector('button');button.disabled=true;
  try{
   await auth.signInStudent({studentNumber:form.number.value,pin:form.pin.value,remember:false});
   user=await auth.currentFirebaseUser();
   if(gate.open)await join()
  }catch(e){fail(e.code?.startsWith('auth/')?'학번과 PIN을 확인해 주세요.':explanation(e))}
  finally{form.pin.value='';joining=false;button.disabled=false}
 };
 async function join(reconnect=false){
  const r=await api({op:'join'});session=r;num=0;revision=-1;
  disconnect=false;world=blank();seen.clear();lastSent='';sentTime=0;
  const [seat,x,y,z,angle]=r.me;
  env.pos.set(x,y,z);env.setHeading(angle);env.pan.copy(env.pos);env.cancel();env.clear();
  if(!reconnect){gate.close();afterAuth?.()}
  receive(r.state,true);openStream(++epoch)
 }
 async function openStream(id){
  if(id!==epoch||disconnect)return;
  controller?.abort();controller=new AbortController();
  try{
   const res=await api({op:'stream',nonce:session.nonce},true);
   const reader=res.body.getReader(),decoder=new TextDecoder();let buf='';
   for(;;){
    const chunk=await reader.read();
    if(id!==epoch||disconnect)return;
    if(chunk.done)break;
    buf+=decoder.decode(chunk.value,{stream:true});
    const parts=buf.split('\n\n');buf=parts.pop();
    for(const line of parts){
     if(!line.startsWith('data: '))continue;
     const data=JSON.parse(line.slice(6));
     if(data.displaced)return revoked('다른 창에서 입장했거나 세션이 만료됐어요.');
     if(data.renew){setTimeout(()=>openStream(id),100);return}
     if(data.stream){retry=0;net=true;lastSent='';send();renderHud();continue}
     receive(data)
    }
   }
  }catch(err){
   if(id!==epoch||disconnect)return;
   if([401,403,429].includes(err.status))return revoked(explanation(err));
   if(err.status===409&&retry<3){retry++;try{await join(true);return}catch{}}
  }
  net=false;locked=false;rolling=false;renderHud();
  setTimeout(()=>openStream(id),Math.min(8500,600*2**retry++))
 }
 function revoked(msg){
  disconnect=true;net=false;locked=false;rolling=false;epoch++;controller?.abort();
  panel('다시 입장',msg,'roster');by('roster').replaceChildren();
  const el=document.createElement('button');el.textContent='처음 화면으로';el.onclick=()=>location.reload();
  by('roster').append(el);gate.onclose=()=>location.reload()
 }
 function receive(state,initial=false){
  if(state.rev<=revision)return;
  revision=state.rev;world=state;
  const self=state.people.find(r=>r[0]===session.id);
  if(self){
   if(self[7]||locked)env.follow(self);
   locked=!!self[7];if(locked)focusBall=self[7]
  }
  if(seen.size>800)seen=new Set([...seen].slice(-200));
  for(const ev of state.events){
   if(seen.has(ev.id))continue;
   seen.add(ev.id);if(initial)continue;
   const mine=ev.who===session.id;
   if(ev.kind==='wave')gestures.set(ev.who,[icons[ev.icon],performance.now()+1850]);
   if(ev.kind==='snap'&&mine&&self)env.follow(self,true);
   if(ev.kind==='space'&&mine){roll(false);env.notice('조금 더 넓은 곳에서 다시 굴려 보세요.')}
   if(ev.kind==='throw'){env.projectile(ev);if(mine)setTimeout(()=>{lastSent='';sentTime=-500;send()},ev.duration+35)}
   if(ev.kind==='hit'&&ev.who){
    gestures.set(ev.who,['❄️',performance.now()+1000]);
    if(mine)env.notice('눈을 맞았어요!');else if(ev.from===session.id)env.notice('명중!')
   }
   if(ev.kind==='finish'){
    if(ev.ball===focusBall){roll(false);locked=false;env.follow(self)}
    const b=state.balls.find(x=>x.id===ev.ball);if(b)env.burst(b);
    env.notice(ev.count===1?'눈사람 완성!':ev.count+'명이 함께 만든 눈사람 완성!')
   }
  }
  env.dirty();renderHud()
 }
 function send(){
  if(!net||!session||inflight||disconnect)return;
  const m=gate.open?'read':env.mode(),p=env.pos;
  if(m!=='play')rolling=false;
  const [dx,dz]=env.steer(),data={op:'input',mode:m,push:rolling,dx:f2(dx),dz:f2(dz)};
  if(!locked)Object.assign(data,{x:f2(p.x),y:f2(p.y),z:f2(p.z),a:f2(env.heading())});
  const key=JSON.stringify(data),now=performance.now();
  if(now-sentTime<115||!Object.keys(action).length&&now-sentTime<(rolling?320:key!==lastSent?225:8500))return;
  lastSent=key;sentTime=now;inflight=true;
  const ev=action;action={};
  api({...data,...ev,nonce:session.nonce,num:++num}).then(r=>{
   if(r.echo)receive(r.echo);
   if(r.throttled){lastSent='';action={...ev,...action}}
  }).catch(e=>{
   lastSent='';
   if([401,403,409,429].includes(e.status))revoked(explanation(e));
   else{by('population').textContent='연결 확인 중';by('crowd').classList.add('off')}
  }).finally(()=>{inflight=false})
 }
 setInterval(send,75);
 addEventListener('pagehide',()=>{if(session&&!disconnect){disconnect=true;controller?.abort();api({op:'leave',nonce:session.nonce,num:++num},false,true).catch(()=>{})}});
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 function renderHud(){
  by('population').textContent=net?'접속 '+world.people.length+'명':'다시 연결 중';
  by('crowd').classList.toggle('off',!net);
  by('roll').setAttribute('aria-pressed',String(rolling));by('roll').querySelector('span').textContent=rolling?'멈추기':'굴리기';
  const here=world.balls.filter(q=>!q.done&&Math.hypot(q.x-env.pos.x,q.z-env.pos.z)<4.8).sort((a,b)=>Math.hypot(a.x-env.pos.x,a.z-env.pos.z)-Math.hypot(b.x-env.pos.x,b.z-env.pos.z))[0];
  const b=locked?world.balls.find(o=>o.id===focusBall):here;
  by('meter').hidden=!b;
  if(b){
   const text=b.progress+'%　·　'+(locked?b.push+'명이 미는 중':b.push?'다가가서 함께 굴리기':'이어서 굴리기');
   if(by('meter').firstElementChild.textContent!==text)by('meter').firstElementChild.textContent=text;
   by('meter').lastElementChild.style.width=b.progress+'%'
  }
 }
 function roll(on){
  if(on&&!net)return;
  if(on){env.cancel();focusBall=0}
  rolling=on;lastSent='';sentTime=-500;by('emotes').hidden=true;renderHud();send()
 }
 function toss(){
  if(!net||rolling||performance.now()-latest<850)return;
  action.toss=true;latest=performance.now();send();
  by('toss').animate?.([{opacity:.42},{opacity:1}],{duration:790})
 }
 function wave(icon){by('emotes').hidden=true;action.icon=icon;send()}
 by('roll').onclick=()=>roll(!rolling);by('toss').onclick=toss;
 by('hello').onclick=()=>{by('emotes').hidden=!by('emotes').hidden};
 for(const button of by('emotes').children)button.onclick=()=>wave(button.dataset.emo);
 by('crowd').onclick=()=>{
  if(!session||!net)return;
  const roster=by('roster');roster.replaceChildren();
  const others=world.people.filter(a=>a[0]!==session.id);
  panel('함께 걷기','내 별명은 '+names[session.me[0]]+'입니다. '+(others.length?'친구를 누르면 그 위치로 걸어갑니다.':'친구가 오기 전에도 눈사람을 만들 수 있어요.'),'roster');
  const add=(label,fn)=>{let btn=document.createElement('button');btn.textContent=label;btn.onclick=fn;roster.append(btn)};
  for(const q of others)add(names[q[1]]+'　·　'+(q[6]==='boat'?'항해 중':q[7]?'눈 굴리는 중':q[2]<0?'서도':'동도'),()=>{gate.close();if(q[6]!=='boat')env.route(q[2],q[4])});
  add('문집 열기',()=>{gate.close();LibraryGame.open()});add('마을 나가기',async()=>{disconnect=true;controller?.abort();try{await api({op:'leave',nonce:session.nonce,num:++num})}catch{}location.reload()})
 };
 addEventListener('keydown',e=>{
  if(!env||gate.open||e.metaKey||e.ctrlKey||e.altKey||env.mode()!=='play'||e.repeat)return;
  const cb={KeyF:()=>roll(!rolling),KeyG:toss,KeyH:()=>wave('wave'),Escape:rolling?()=>roll(false):null}[e.code];
  if(cb){e.preventDefault();e.stopImmediatePropagation();cb()}
 },true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&rolling)roll(false)});
 function install(ctx){
  env=ctx;
  const {kit:k,scene,make,root,cpu,vec:Vec}=ctx;
  const layers=by('floating'),friends=new Map(),models=new Map(),flying=[],particles=[],pool=new Map(),labels=new Map();
  const transient={}, white='#fffef9',navy='#162c53',red='#e94d34';
  const body=(g,x,y,z,r,tone=white)=>{
   const sides=12;
   for(let i=0;i<7;i++){
    const a=Math.PI*(i/7-.5),b=Math.PI*((i+1)/7-.5);
    k.drum(g,i<2?'#c8deef':i===2?'#e6f1f6':tone,x,y+r*(Math.sin(a)+Math.sin(b))/2,z,
      Math.max(.008,r*Math.cos(a)),Math.max(.008,r*Math.cos(b)),r*(Math.sin(b)-Math.sin(a))+.008,sides)
   }
  };
  function model(type){
   let g=make(scene);
   if(type.startsWith('friend')){
    scene.remove(g);
    const friend=root.createFriend(coats[Number(type.slice(6))%coats.length],0);
    g=friend.p;g.userData.friend=friend;
   }else if(type==='man'){
    body(g,0,1.25,0,1.4);body(g,0,3.26,0,1.01);
    k.drum(g,red,0,2.46,0,1.04,1,.36,14);
    const scarf=make(g,.41,2.41,.83);scarf.rotation.z=.2;
    k.box(scarf,red,0,-.48,.23,.39,1.06,.12);
    k.box(scarf,'#ffb42e',0,-.8,.303,.41,.12,.05);
    for(const sign of [-1,1]){
     k.disc(g,navy,sign*.35,3.4,.956,.096,.08,10);
     k.disc(g,'#ffb3a1',sign*.60,3.18,.792,.148,.05,10);
     k.bar(g,'#78482d',[sign*1.02,1.79,0],[sign*2.16,2.57,0],.106);
     k.bar(g,'#78482d',[sign*1.73,2.26,0],[sign*1.76,2.74,.06],.085);
    }
    const carrot=k.drum(g,'#fa721d',0,3.23,1.18,.152,.005,.69,8);
    carrot.rotation.x=1.62;carrot.rotation.z=-.23;
    for(let i=0;i<3;i++)k.disc(g,navy,-.15,1.94-i*.47,i===0?1.23:1.38,.097,.08,10);
    for(let i=-2;i<3;i++)k.disc(g,navy,i*.115,2.94+.022*i*i,.941,.036,.08,8);
    const hat=make(g,-.11,4.06,.02);hat.rotation.z=.14;
    k.drum(hat,navy,0,0,0,1.01,1.01,.13,12);
    k.drum(hat,navy,0,.39,0,.74,.63,.78,12);
    k.drum(hat,'#ffb126',0,.19,0,.75,.72,.19,12);
    k.bake(g,false);g.rotation.y=.17
   }else{
    body(g,0,0,0,1);k.bake(g,false)
   }
   g.visible=false;
   if(cpu)transient[type]=root.register(g,transient[type]);
   return g
  }
  function get(type){
   if(!pool.has(type))pool.set(type,[]);
   const g=pool.get(type).pop()||model(type);g.visible=true;g.scale.setScalar(1);
   g.userData.type=type;return g
  }
  function release(g){g.visible=false;pool.get(g.userData.type).push(g)}
  function fade(id){labels.get(id)?.remove();labels.delete(id)}
  function float(id,text,x,y,z,color,style=''){
   let tag=labels.get(id);
   if(!tag){tag=document.createElement('span');layers.append(tag);labels.set(id,tag)}
   const p=new Vec(x,y,z).project(ctx.cam);
   tag.hidden=Math.abs(p.x)>1||Math.abs(p.y)>1||ctx.mode()!=='play';
   tag.textContent=text;tag.className=style;tag.style.backgroundColor=color;
   tag.style.transform='translate('+Math.round(innerWidth*(p.x+1)/2)+'px,'+Math.round(innerHeight*(1-p.y)/2)+'px) translate(-50%,-100%)'
  }
  function scatter(x,y,z,n,party){
   if(ctx.quiet)return;
   for(let i=0;i<n;i++){
    const a=2*Math.PI*i/n;
    particles.push({id:'p'+Math.random(),x,y,z,t:0,v:2+Math.random()*3,dx:Math.cos(a)*(1+Math.random()*2),dz:Math.sin(a)*2,c:party?coats[i%8]:white})
   }
  }
  ctx.follow=(row,snap=false)=>{
   if(!row)return;
   ctx.pos.set(row[2],row[3],row[4]);ctx.setHeading(row[5]);
   if(snap)ctx.pan.copy(ctx.pos)
  };
  ctx.projectile=ev=>{
   const g=get('orb');g.scale.setScalar(.265);flying.push({ev,g,born:performance.now()})
  };
  ctx.burst=b=>scatter(b.x,b.y+3.9,b.z,30,true);
  let last=0;
  function animateFriend(f,beat,walking){
   const step=walking&&!ctx.quiet?Math.sin(beat*10.5):0;
   f.body.position.y=.105*Math.abs(step);f.p.userData.bob=f.body.position.y;
   f.body.rotation.z=step*.081;f.feet[0].position.z=.21*step;f.feet[1].position.z=-.21*step;
  }
  function tick(dt){
   if(!session)return;
   const t=performance.now(),time=t/1000,mode=ctx.mode(),visible=['play','map','boat'].includes(mode);
   const smooth=1-Math.exp(-11*dt);
   let moving=false;
   if(t-last>300){renderHud();last=t}
   if(locked){ctx.pan.lerp(ctx.pos,1-Math.exp(-8*dt));animateFriend(root.hero,time,true);moving=true}
   const active=new Set();
   for(const row of world.people){
    const [id,seat,x,y,z,ang]=row;
    if(id===session.id)continue;
    active.add(id);
    let g=friends.get(id);
    if(!g){g=get('friend'+seat%coats.length);friends.set(id,g);g.position.set(x,y,z)}
    g.visible=visible&&net;
    const distance=Math.hypot(g.position.x-x,g.position.z-z);
    g.position.lerp(new Vec(x,y,z),distance>10?1:smooth);
    g.rotation.y+=Math.atan2(Math.sin(ang-g.rotation.y),Math.cos(ang-g.rotation.y))*smooth;
    animateFriend(g.userData.friend,time,distance>.07);
    if(distance>.01)moving=true
   }
   for(const [id,g] of friends)if(!active.has(id)){release(g);friends.delete(id);fade(id)}
   const present=new Set();
   for(const b of world.balls){
    present.add(b.id);let g=models.get(b.id);
    const type=b.done?'man':'orb',r=b.done?0:.58+.83*b.progress/100;
    if(g&&g.userData.type!==type){release(g);g=null}
    if(!g){
     g=get(type);g.position.set(b.x,b.y+r,b.z);g.userData.born=t;
     models.set(b.id,g)
    }
    g.visible=visible;
    const dest=new Vec(b.x,b.y+r,b.z);
    if(g.position.distanceTo(dest)>.009)moving=true;
    g.position.lerp(dest,smooth);
    const phase=Math.min(1,(t-g.userData.born)/560);
    g.scale.setScalar(b.done?(ctx.quiet?1:1-.58*(1-phase)**2+.11*Math.sin(phase*Math.PI)):r);
    if(!b.done){g.rotation.z=-b.progress*.11;g.rotation.x=b.progress*.087}
    if(phase<1)moving=true
   }
   for(const [id,g] of models)if(!present.has(id)){release(g);models.delete(id);fade('b'+id)}
   for(let i=flying.length-1;i>=0;i--){
    moving=true;const {ev,g,born}=flying[i],u=Math.min(1,(t-born)/ev.duration);
    g.visible=visible;g.position.set(ev.x+(ev.tx-ev.x)*u,ev.y+(ev.ty-ev.y)*u+1.25+6.7*u*(1-u),ev.z+(ev.tz-ev.z)*u);
    if(u>=1){scatter(ev.tx,ev.ty+1,ev.tz,12,false);release(g);flying.splice(i,1)}
   }
   for(let i=particles.length-1;i>=0;i--){
    moving=true;let q=particles[i];q.t+=dt;
    if(q.t>1){fade(q.id);particles.splice(i,1)}
   }
   for(const [who,v] of gestures){if(v[1]<t){gestures.delete(who);fade(who);moving=true}}
   if(moving)ctx.dirty()
  }
  function project(){
   if(!session)return;
   const mode=ctx.mode(),show=net&&(mode==='play'||mode==='map');
   layers.style.visibility=show?'visible':'hidden';
   if(!show)return;
   for(const row of world.people){
    const [id,seat]=row,mine=id===session.id,pos=mine?ctx.pos:friends.get(id)?.position;
    if(!pos)continue;
    const wave=gestures.get(id);
    if(mine&&!wave){fade(id);continue}
    float(id,wave?.[0]||names[seat]+(row[6]==='read'?' · 읽는 중':''),pos.x,pos.y+2.77,pos.z,coats[seat%8],wave?'waving':'')
   }
   for(const b of world.balls){
    const key='b'+b.id;
    if(!b.done||Math.hypot(b.x-ctx.pos.x,b.z-ctx.pos.z)>10){fade(key);continue}
    float(key,b.helpers>1?b.helpers+'명이 만든 눈사람':'눈사람',b.x,b.y+5.15,b.z,'#116861','built')
   }
   for(const q of particles)float(q.id,'',q.x+q.dx*q.t,q.y+q.v*q.t-5*q.t*q.t,q.z+q.dz*q.t,q.c,'flake')
  }
  return {tick,project,locked:()=>locked||rolling}
 }
 return {install,coats,openBook,hasBook:()=>book,online:()=>!!session,enter:()=>session?env.play():signIn(()=>env.play())}
})();
