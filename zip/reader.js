const LibraryGame=(()=>{
'use strict';
const el=id=>document.getElementById(id),root=el('reader'),box=el('rBody'),cards={},places=JSON.parse(el('data').textContent).places.sort((a,b)=>+a.number-+b.number),assets={},storageKey='issue8-CE-log1';
const pic=id=>'data:image/webp;base64,'+assets[id],pad=n=>('0'+n).slice(-2),icon={post:'봉투',market:'선택 이유',books:'추천',art:'작품',photo:'사진',observatory:'별'},esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),by=id=>places.find(x=>x.id===id);
let log={read:{},fav:[],sea:[],scale:1,speed:1},finish=null,cur,back=[],lastFocus,engine=null,mag=1;
try{const x=JSON.parse(localStorage.getItem(storageKey));if(x&&x.read&&Array.isArray(x.fav)&&Array.isArray(x.sea))Object.assign(log,x)}catch{}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(log))}catch{}}
const modes=[0.5,1,1.5,2,3],scales=[1,1.2,1.4,1.65];
function speed(dir=1){log.speed=modes[(modes.indexOf(log.speed)+dir+modes.length)%modes.length];save();sync()}
function sync(){el('speed').textContent=log.speed+'×';el('speed').title='이동 속도 '+log.speed+'배 · − / +';root.style.setProperty('--rs',log.scale);el('rSize').textContent=log.scale===1?'가＋':Math.round(100*log.scale)+'%'}
el('speed').onclick=()=>speed();el('rSize').onclick=()=>{log.scale=scales[(scales.indexOf(log.scale)+1)%scales.length];save();sync()};sync();
const done=(k,i)=>!!log.read[k+i],count=k=>cards[k].filter((_,i)=>done(k,i)).length;
function read(k,i){log.read[k+i]=true;save()}
function show(state,push=true){if(!root.open){lastFocus=document.activeElement;back=[];engine?.pause(true);root.showModal()}else if(push)back.push({...cur,scroll:box.scrollTop});cur=state;render()}
function close(){root.close();box.replaceChildren();el('rFoot').replaceChildren();back=[];cur=null;engine?.pause(false);let f=finish;finish=null;if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});f?.()}
function prev(){if(!back.length)return close();cur=back.pop();render();box.scrollTop=cur.scroll||0}
el('rBack').onclick=prev;el('rExit').onclick=close;root.oncancel=e=>{e.preventDefault();prev()};
el('mag-cover').onclick=()=>Winter.openBook(()=>show({mode:'home'}));
const button=(action,label,cls='')=>'<button class="'+cls+'" data-go="'+action+'">'+label+'</button>',tag=(s)=>'<div class="eyebrow">'+s+'</div>',title=(s)=>'<h2 id="readerTitle">'+esc(s)+'</h2>',band=(s)=>'<div class="strip">'+esc(s)+'</div>';
function pick(k,i){show({mode:'card',k,i})}
function goto(k){show({mode:'list',k})}
function page(i){if(i===16)return goto('photo');show({mode:'page',i})}
function key(k,i){return k+'-'+i}
function fav(k,i){return log.fav.includes(key(k,i))}
function zoomButton(id,alt){return '<button class="zoomPhoto" data-go="zoom:'+id+'"><img alt="'+esc(alt)+'" src="'+pic(id)+'"><span>＋ 확대</span></button>'}
let votes=[];const labels=['선택 A','선택 B'];
function chart(){if(!votes.length)return "";
 return '<div class="scenario">가상 상황 · 실제 재산이나 채무와 무관합니다.</div><h3>둘 중 하나만 골라봐!</h3><div class="votes">'+labels.map((a,j)=>button('vote:'+j,'<b>'+('AB'[j])+'</b>'+a,cur.choice===j?'chosen':'')).join('')+'</div><div class="stat">'+tag('설문 32표　/　익명 집계')+
 votes.map((n,j)=>'<div class="statline"><span>'+labels[j]+'</span><b>'+n+'표　'+(n/32*100)+'%</b></div><div class="meter"><div style="width:'+n/32*100+'%;background:'+(j?'#ffb729':'#fb5836')+'"></div></div>').join('')+
 '<div class="blocks">'+Array.from({length:32},(_,j)=>'<i style="background:'+(j<votes[0]?'#fb5836':'#ffb729')+'"></i>').join('')+'</div><small>'+(cur.choice==null?'선택해 보세요.':'내 선택 '+('AB'[cur.choice])+' · '+(votes[cur.choice]/32*100)+'%와 같은 선택')+'　내 선택은 통계에 반영되지 않습니다.</small></div>'
}
function tile(k,row,i){let [pg,name,txt,label]=row,num=pad(i+1),seen=done(k,i),v=seen?' read':'';
 let inner=({
 post:()=>'<span class="flap"></span><b>'+num+'</b><small>'+ (seen?'읽음':'Dear 1–8,')+'</small>',
 market:()=>'<b>'+num+'</b>'+esc(txt),books:()=>'<small>PICKS　/　'+num+'</small><b>'+esc(label)+'</b><span>'+esc(name)+'</span>',
 art:()=>'<div>'+(i<2?'<img alt="" src="'+pic('tart'+i)+'">':'<span class="poem">우리의<br>작품</span>')+'</div><b>'+esc(label.replace('제목: ',''))+'</b><small>'+esc(name)+'</small>',
 photo:()=>'<img alt="" src="'+pic('tphoto'+i)+'"><b>'+num+'</b>',
 observatory:()=>'<span>✦</span><b>'+num+'</b>'
 })[k]();
 return '<button data-go="pick:'+i+'" style="--n:'+i+';--c:'+['#ffb729','#2748cd','#156753','#f581b3','#fb5836','#192048'][i%6]+'" class="tile'+v+'" aria-label="'+icon[k]+' '+num+(seen?' 확인함':'')+'">'+inner+'</button>'
}
function footer(k,i){let n=cards[k].length;return button('delta:-1','‹ 이전')+button('index',icon[k]+' 목록')+button('delta:1',i===n-1?'처음으로 ↻':'다음 ›','blue')}
function render(){
 let {mode,k,i,answer}=cur,L=by(k),a=cards[k],h='',foot='',meta='CLASS EDITION',photo=k==='photo';
 let tone=L?.color||'#2748cd';
 root.dataset.mode=mode;root.dataset.k=k||'';root.style.setProperty('--tone',tone);root.style.setProperty('--fg',['books','art'].includes(k)?'#192048':'white');
 el('rBack').hidden=!back.length;el('rSize').hidden=['zoom','page'].includes(mode);
 if(mode==='home'){
  h=title('Contents.')+band('1학년 8반　·　비공개 편집본')+'<div class="toc">'+places.map(p=>button('list:'+p.id,'<b style="background:'+p.color+'">'+p.number+'</b><span>'+p.chapter+'<small>'+p.name+'　·　'+p.folio+'쪽</small></span><em>'+count(p.id)+' / '+cards[p.id].length+'</em>›')).join('')+'</div>';
  foot=button('page:1','표지부터 보기')+button('favs','★ 책갈피 '+log.fav.length,'blue')
 }else if(mode==='favs'){
  h=title('Bookmarks.')+band('다시 읽고 싶은 페이지')+'<div class="saved">'+(log.fav.map(id=>{let [q,j]=id.split('-');return button('favgo:'+id,by(q).name+'　/　'+icon[q]+' '+pad(+j+1)+'　›')}).join('')||'<p>원고를 열고 ☆를 누르면 이곳에 모입니다.</p>')+'</div>'
 }else if(mode==='list'){
  meta=L.name+'　/　'+L.folio+'쪽';h=title(L.chapter)+band(L.theme);
  if(k==='market')h+=chart();
  let prompt={post:'봉투를 열어 보세요',market:'익명으로 남긴 선택 이유',books:'책을 골라 펼쳐 보세요',art:'작품을 눌러 감상하세요',photo:'번호를 고르고 누구인지 맞혀 보세요',observatory:'별을 눌러 한마디를 읽어 보세요'}[k];
  h+='<div class="rowinfo">'+prompt+'<b>'+count(k)+' / '+a.length+'</b></div><div class="tiles">'+a.map((row,j)=>tile(k,row,j)).join('')+'</div>';
  foot=button('home','목차')+(cur.fromPages?button('page:17','17쪽 ›'):button('page:'+L.page,'지면 보기'))+button('nextUnread',count(k)===a.length?'다시 읽기':'이어 읽기','blue')
 }else if(mode==='card'){
  let [pg,name,txt,label]=a[i],num=pad(i+1);
  if(!photo||answer)read(k,i);
  meta=L.name+'　/　'+(answer?16:pg)+'쪽　·　'+num+' / '+a.length;
  h='<div class="cardtop">'+title(photo?(answer?'Answer.':"Who’s who?"):L.chapter)+button('star',fav(k,i)?'★':'☆','save')+'</div>';
  if(photo){
   h+=tag('BEFORE.　/　NO. '+num);
   if(answer)h+='<div class="answer">'+(name?'<strong>'+esc(name)+'</strong>':'<strong>'+num+'</strong>')+(txt?'<p>'+esc(txt)+'</p>':'')+'</div>'+button('again','사진 다시 보기','minor');
   else h+=zoomButton('photo'+i,'사진 '+num)+button('reveal','정답 확인　→','reveal');
  }else{
   h+='<article class="leaf">'+tag(({post:'TO　/　내년의 1학년 8반에게',observatory:'✦　LAST WORDS',market:'가상 상황　·　익명 선택 이유',books:'PICKS',art:'GALLERY'})[k]+'　'+num);
   if(label)h+='<h3>'+esc(label)+'</h3>';
   if(k==='art'&&i<2)h+=zoomButton('art'+i,label);
   h+='<div class="copy">'+esc(txt)+'</div>'+(name?'<div class="sig">'+esc(name)+'</div>':'')+'</article>'
  }
  foot=footer(k,i)
 }else if(mode==='page'){
  meta='IN MOTION　/　'+pad(i)+'　·　20';
  if(i===14||i===15){h=title("Who’s who?")+tag('BEFORE.　/　사진을 누르면 퀴즈가 열립니다')+'<div class="tiles contact">'+cards.photo.map((row,j)=>row[0]===i?tile('photo',row,j):'').join('')+'</div>'}
  else h=zoomButton('p'+i,i+'쪽');
  foot=button('pgprev',i===1?'뒤표지':'‹ 이전')+button('home','목차')+button('pgnext',i===15?'퀴즈로 ›':i===20?'앞표지':'다음 ›','blue')
 }else if(mode==='zoom'){
  meta='DETAIL　/　확대 보기';
  h='<div id="zoomArea"><img alt="확대 보기" draggable="false" src="'+pic(cur.src)+'"></div>';foot=button('less','−','zoomCtl')+button('fit','화면 맞춤')+button('plus','＋','zoomCtl')
 }
 el('rMeta').textContent=meta;box.innerHTML=h;el('rFoot').innerHTML=foot;box.scrollTop=0;
 if(mode==='zoom')zoom();el('rExit').focus({preventScroll:true});
}
function zoom(){
 let pane=el('zoomArea'),im=pane.firstChild,points=new Map(),dx=0,dy=0,dist=0;mag=1;
 function draw(z=mag){mag=Math.max(1,Math.min(6,z));let w=(im.offsetWidth*mag-pane.clientWidth)/2,h=(im.offsetHeight*mag-pane.clientHeight)/2;dx=w>0?Math.max(-w,Math.min(w,dx)):0;dy=h>0?Math.max(-h,Math.min(h,dy)):0;im.style.transform='translate('+dx+'px,'+dy+'px) scale('+mag+')';el('rMeta').textContent='DETAIL　/　'+Math.round(mag*100)+'%'}
 cur.draw=draw;im.onload=()=>draw();pane.onwheel=e=>{e.preventDefault();draw(mag*(e.deltaY>0?.85:1.18))};pane.ondblclick=()=>draw(mag>1?1:2.5);
 pane.onpointerdown=e=>{pane.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY]);dist=0};
 pane.onpointermove=e=>{let old=points.get(e.pointerId);if(!old)return;points.set(e.pointerId,[e.clientX,e.clientY]);if(points.size===1){dx+=e.clientX-old[0];dy+=e.clientY-old[1];draw()}else{let [a,b]=points.values(),v=Math.hypot(b[0]-a[0],b[1]-a[1]);if(dist)draw(mag*v/dist);dist=v}};
 pane.onlostpointercapture=pane.onpointercancel=pane.onpointerup=e=>{points.delete(e.pointerId);dist=0}
}
function route(cmd){let [op,arg]=cmd.split(':'),{k,i,mode}=cur;
 switch(op){
 case 'list':goto(arg);break;
 case 'home':back=[];show({mode:'home'},false);break;
 case 'favs':show({mode:'favs'});break;
 case 'favgo':{let [q,j]=arg.split('-');pick(q,+j);break}
 case 'page':page(+arg);break;
 case 'pgnext':case 'pgprev':{let j=i+(op==='pgnext'?1:-1);if(j===16&&i===15){show({mode:'list',k:'photo',fromPages:true});break}if(j===16)j=15;show({mode:'page',i:j===0?20:j>20?1:j},false);break}
 case 'pick':pick(k||'photo',+arg);break;
 case 'delta':show({mode:'card',k,i:(i+Number(arg)+cards[k].length)%cards[k].length},false);break;
 case 'index':if(back.at(-1)?.k===k&&back.at(-1).mode==='list')prev();else show({mode:'list',k},false);break;
 case 'reveal':case 'again':cur.answer=op==='reveal';render();break;
 case 'star':{let id=key(k,i);if(fav(k,i))log.fav=log.fav.filter(x=>x!==id);else log.fav.push(id);save();box.querySelector('.save').textContent=fav(k,i)?'★':'☆';break}
 case 'vote':{let y=box.scrollTop;cur.choice=+arg;render();box.scrollTop=y;break}
 case 'zoom':show({mode:'zoom',src:arg});break;
 case 'plus':case 'less':case 'fit':cur.draw(op==='fit'?1:mag*(op==='plus'?1.5:1/1.5));break;
 case 'nextUnread':{let j=cards[k].findIndex((_,n)=>!done(k,n));pick(k,Math.max(j,0));break}
 }}
root.addEventListener('click',e=>{let cmd=e.target.closest('[data-go]')?.dataset.go;if(cmd)route(cmd);else if(e.target===root)close()});
window.addEventListener('keydown',e=>{if(!root.open)return;e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();prev()}else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){let r=e.key==='ArrowRight';if(cur.mode==='card')route(r?'delta:1':'delta:-1');if(cur.mode==='page')route(r?'pgnext':'pgprev')}else if(cur.mode==='zoom'&&['-','+','='].includes(e.key))route(e.key==='-'?'less':'plus')},true);
return {attach(a,b,l,v){votes=v;Object.assign(cards,a);Object.assign(assets,b);if(l)labels.splice(0,2,...l.map(esc))},connect:x=>engine=x,open:(k,f)=>Winter.openBook(()=>{finish=f;if(k)goto(k);else show({mode:'home'})}),log,save,speed}
})();
