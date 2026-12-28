// ES5, local UIWebView on iOS 6. All public mutations return new snapshots.
var Matrix=(function(){
'use strict';
var algebra='matrix-algebra-exponents', limit=9007199254740991;
function check(ok,msg){if(!ok)throw Error(msg||'기록 형식을 확인해 주세요.');}
function obj(x){return !!x&&typeof x==='object'&&!Array.isArray(x);}
function key(x){return typeof x==='string'&&x.trim()!==''&&!(x in Object.prototype);}
function num(x){return typeof x==='number'&&x>=0&&x<=limit&&Math.floor(x)===x;}
function fields(r,keys){keys.forEach(function(k){check(r[k]===undefined||typeof r[k]==='boolean');});}
function copy(x){return JSON.parse(JSON.stringify(x));}
function text(s){check(s===undefined||typeof s==='string'&&s.length<=2000);return s||'';}
function validPriority(x){return x===0||x===1||x===2;}
function priority(p,flag){return validPriority(p.priority)?p.priority:p[flag]?1:0;}
function legacy(r){
 check(obj(r)&&num(r.c)&&(!('last' in r)||['','right','miss'].indexOf(r.last)>=0));
 fields(r,['i','w','done']);check(r.priority===undefined||validPriority(r.priority));
 var out={c:r.c,w:!!r.w,i:priority(r,'i')>0,n:text(r.n),done:!!r.done,last:r.last||''};
 if(validPriority(r.priority))out.priority=r.priority;
 return out;
}
function from(r){
 r=legacy(r);
 var p={attempts:r.c,everWrong:r.w,important:r.i,memo:r.n,resolved:r.done,last:r.last==='miss'?'wrong':r.last==='right'?'correct':'unknown',legacyV4:r};
 if(validPriority(r.priority))p.priority=r.priority;
 if(!r.c)p.correct=0;
 return p;
}
function phone(p){var r={c:p.attempts,w:p.everWrong,i:priority(p,'important')>0,n:p.memo,done:p.resolved,last:p.last==='wrong'?'miss':p.last==='correct'?'right':''};if(validPriority(p.priority))r.priority=p.priority;return r;}
// An older backup can express marked/unmarked but cannot tell level 1 from level 2.
function preserveLevel(old,next,flag){
 if(old&&priority(old,flag)===2&&next.priority===undefined&&next[flag]){next=copy(next);next.priority=2;next[flag]=true;}
 return next;
}
function sameLevelRecord(x,y,flag){
 var a=copy(x),b=copy(y);a.priority=priority(a,flag);b.priority=priority(b,flag);
 return JSON.stringify(a)===JSON.stringify(b);
}
function nativeRecord(p){
 check(obj(p)&&num(p.attempts)&&['correct','wrong','unknown'].indexOf(p.last)>=0);
 fields(p,['everWrong','important','resolved']);check(p.priority===undefined||validPriority(p.priority));
 if('correct' in p)check(num(p.correct)&&p.correct<=p.attempts);
 var r=copy(p);
 r.memo=text(p.memo);r.important=priority(p,'important')>0;
 r.everWrong=p.everWrong===undefined?(p.last==='wrong'||p.correct<p.attempts):p.everWrong;
 r.resolved=p.resolved===undefined?r.everWrong&&p.last==='correct':p.resolved;
 return r;
}
function index(d,pages,ref){
 check(obj(d)&&d.format==='matrixpack'&&d.version===1&&key(d.id)&&key(d.title)&&Array.isArray(d.items)&&d.items.length&&d.items.length<=50000&&pages>0&&(!('pageCount' in d)||d.pageCount===pages),'교재 형식 또는 페이지 수 오류');
 var by={},fixed=d.id===algebra;
 if(fixed)check(pages===95&&d.items.length===ref.length,'지수 교재 구성 오류');
 d.items.forEach(function(x){
  check(obj(x)&&key(x.id)&&!by[x.id]&&key(x.label)&&num(x.page)&&x.page>0&&x.page<=pages&&[undefined,null,'left','right','full'].indexOf(x.half)>=0&&(x.printedPage==null||num(x.printedPage)),'문제 번호 또는 페이지 오류');
  by[x.id]=x;
 });
 d.items.forEach(function(x){if(x.parentId!=null)check(key(x.parentId)&&by[x.parentId]&&by[x.parentId].parentId==null,'부모 문항 오류');});
 if(fixed)ref.forEach(function(x){var y=by[x.id];check(y&&x.page===y.page&&x.half===y.half&&x.printedPage===y.printedPage&&(x.parentId||null)===(y.parentId||null),'지수 문항 연결 오류');});
 return by;
}
function blank(){return {progress:{},legacyUnmapped:{extra:[],records:{},last:''},current:''};}
function read(d,by,isPhone){
 var s=blank(),a=s.legacyUnmapped,raw=isPhone?d:d.legacyUnmapped;
 if(isPhone)check(obj(d)&&['MATRIX-ALG-3','MATRIX-ALG-1'].indexOf(d.format)>=0&&Array.isArray(d.extra)&&obj(d.records),'MATRIX 휴대폰 백업을 선택하세요.');
 if(raw!==undefined){
  check(obj(raw)&&Array.isArray(raw.extra)&&obj(raw.records));
  var seen={};
  raw.extra.forEach(function(x){check(obj(x)&&key(x.id)&&!seen[x.id]&&!by[x.id]&&key(x.label));seen[x.id]=true;a.extra.push(x);});
  Object.keys(raw.records).forEach(function(k){
   check(key(k));if(by[k]){check(isPhone);s.progress[k]=from(raw.records[k]);}
   else a.records[k]=legacy(raw.records[k]);
  });
  a.last=text(raw.last);
 }
 if(!isPhone){
  var p=d.progress===undefined?{}:d.progress;check(obj(p));
  Object.keys(p).forEach(function(k){check(key(k)&&by[k],'알 수 없는 문제 ID');s.progress[k]=nativeRecord(p[k]);});
 }
 var cur=isPhone?a.last:text(d.current);if(key(cur)&&by[cur])s.current=cur;
 return s;
}
function merge(local,remote,replace){
 var s=copy(local),a=s.legacyUnmapped,b=remote.legacyUnmapped,n=0;
 function put(dst,src,isNative){
  Object.keys(src).forEach(function(k){
   var x=dst[k],y=src[k];
   if(!x){dst[k]=y;return;}
   y=preserveLevel(x,y,isNative?'important':'i');
   if(isNative&&sameLevelRecord(phone(x),phone(y),'i')){
    if(y.correct===undefined||x.correct===y.correct)return;
    if(x.correct===undefined){dst[k]=y;return;}
   }else if(!isNative&&sameLevelRecord(x,y,'i'))return;
   n++;if(replace)dst[k]=y;
  });
 }
 var blocked={},extra={};a.extra.forEach(function(x){extra[x.id]=x;});
 b.extra.forEach(function(x){if(extra[x.id]&&(extra[x.id].label!==x.label||extra[x.id].p!==x.p)){
   n++;blocked[x.id]=true;
   if(!replace)return;
   if(!b.records[x.id])delete a.records[x.id];
  }extra[x.id]=x;});
 a.extra=Object.keys(extra).map(function(k){return extra[k];});
 put(s.progress,remote.progress,true);
 var other={};Object.keys(b.records).forEach(function(k){
  if(!blocked[k])other[k]=b.records[k];else if(replace)a.records[k]=b.records[k];
 });put(a.records,other,false);
 a.last=a.last||b.last;s.current=s.current||remote.current;
 return {state:s,conflicts:n};
}
function change(old,id,action,value){
 var s=copy(old),p=s.progress[id]||from({c:0});
 if(action==='priority'){check(validPriority(value));p.priority=value;p.important=value>0;}
 else if(action==='star'){p.priority=p.important?0:1;p.important=p.priority>0;}
 else if(action==='memo')p.memo=text(value);
 else if(action==='done'){check(p.everWrong);p.resolved=!p.resolved;}
 else{
  check((action==='right'||action==='wrong')&&p.attempts<limit);
  var ok=action==='right';p.attempts++;
  if(ok&&num(p.correct))p.correct++;
  p.last=ok?'correct':'wrong';p.everWrong=p.everWrong||!ok;p.resolved=ok&&p.everWrong;
 }
 delete p.legacyV4;s.progress[id]=p;s.current=id;return s;
}
function list(items,s,f,q){
 var first=[],rest=[],king=[];q=q.trim().toLowerCase();
 items.forEach(function(x){
  var p=s.progress[x.id]||{},active=p.everWrong&&!p.resolved;
  if(![true,!p.attempts,p.everWrong,p.important,p.attempts>=2,active||p.important&&!p.resolved,priority(p,'important')===2][f])return;
  if(q&&(/^\d+$/.test(q)?x.label.split('번')[0]!==q:[x.label,x.section,p.memo,'p'+x.printedPage].join(' ').toLowerCase().indexOf(q)<0))return;
  (f===5?(active?first:priority(p,'important')===2?king:rest):rest).push(x.id);
 });return first.concat(king,rest);
}
function exportPhone(s){
 var a=s.legacyUnmapped,r=copy(a.records);
 Object.keys(s.progress).forEach(function(k){r[k]=phone(s.progress[k]);});
 return {format:'MATRIX-ALG-3',extra:a.extra,records:r,last:s.current||a.last};
}
return {index:index,blank:blank,read:read,merge:merge,change:change,list:list,exportPhone:exportPhone};
}());
function invoke(name,json){
 try{return JSON.stringify({result:Matrix[name].apply(null,JSON.parse(json))});}
 catch(e){return JSON.stringify({error:String(e.message)});}
}
