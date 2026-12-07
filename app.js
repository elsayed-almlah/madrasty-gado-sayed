function E(t){return String(t).replace(/(?:\p{Regional_Indicator}{2}|\p{Extended_Pictographic}(?:\u200d\p{Extended_Pictographic})*\uFE0F?)/gu,m=>{const cp=[...m].filter(c=>c!=='\uFE0F').map(c=>c.codePointAt(0).toString(16)).join('-');return `<img class="e" src="emoji/${cp}.svg" alt="">`;});}
const AVATAR=`<svg viewBox="0 0 80 80" width="58" height="58"><circle cx="40" cy="40" r="40" fill="#ffe08a"/><circle cx="40" cy="16" r="11" fill="#5a3a2a"/><path d="M14 80c2-20 14-26 26-26s24 6 26 26z" fill="#2e9d6a"/><ellipse cx="40" cy="38" rx="19" ry="21" fill="#ffd2a8"/><path d="M20 34c2-16 14-22 22-20 10 1 18 8 18 20-6-8-12-10-20-10s-14 3-20 10z" fill="#5a3a2a"/><circle cx="32" cy="40" r="3" fill="#2b2b4b"/><circle cx="48" cy="40" r="3" fill="#2b2b4b"/><circle cx="32" cy="40" r="7" fill="none" stroke="#2b2b4b" stroke-width="1.6"/><circle cx="48" cy="40" r="7" fill="none" stroke="#2b2b4b" stroke-width="1.6"/><path d="M32 51q8 7 16 0" stroke="#c2410c" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="27" cy="48" r="3.5" fill="#ff9a9a" opacity=".6"/><circle cx="53" cy="48" r="3.5" fill="#ff9a9a" opacity=".6"/></svg>`;
const BANNER=`<div class="banner"><svg viewBox="0 0 120 70" width="96" height="56"><rect x="10" y="30" width="100" height="38" rx="4" fill="#fff"/><path d="M0 32L60 4l60 28z" fill="#e0457b"/><rect x="50" y="44" width="20" height="24" rx="3" fill="#3b7be0"/><rect x="18" y="40" width="18" height="14" rx="2" fill="#bfe9ff"/><rect x="84" y="40" width="18" height="14" rx="2" fill="#bfe9ff"/><circle cx="60" cy="22" r="6" fill="#ffcd3c"/><path d="M60 -2v-8" stroke="#2b2b4b" stroke-width="2"/></svg><div><div class="bt">مدرسة جدو سيد</div><div class="bs">تعلّم وانت مبسوط</div></div></div>`;
const A=document.getElementById('app');const $={set innerHTML(h){A.innerHTML=E(h);}};
const em=c=>`<img class="e" src="emoji/${c}.svg" alt="">`;
let stars=+(localStorage.getItem('stars')||0);
let mode=localStorage.getItem('mode')||'voice';
let player=null;
const V=()=>mode==='voice';
const clean=t=>String(t).replace(/\u0640/g,'').replace(/([!؟])/g,'<span class="pn">$1</span>');
function stop(){try{if(player)player.pause();}catch(e){}}
function say(k,force){if(!V()&&!force)return;try{stop();player=new Audio('audio/'+k+'.ogg');player.play().catch(()=>safePlay('audio/'+k+'.ogg'));}catch(e){}}
function addStars(n){stars+=n;localStorage.setItem('stars',stars);}
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
function setMode(m){mode=m;localStorage.setItem('mode',m);if(!V())stop();render();}
let view='home';
function render(){({kg:kg,parent:parent,home:home,levels:levels,menu:menu,lesson:lesson,quiz:quizQ,result:result})[view]();}
function hdr(back){return `<div class="top">${back?'<button class="back" onclick="back()">رجوع</button>':'<span></span>'}<div class="modes"><button class="${V()?'on':''}" onclick="setMode('voice')">🔊 صوت</button><button class="${!V()?'on':''}" onclick="setMode('text')">📖 كتابة</button></div><button class="mute" aria-pressed="${isMuted()}" aria-label="كتم الصوت" onclick="toggleMute()">${isMuted()?'🔕':'🔔'}</button><div class="stars">⭐ ${stars}</div><button class="mute" aria-pressed="${isMuted()?'true':'false'}" aria-label="كتم الصوت" onclick="toggleMute()">${isMuted()?'🔇':'🔊'}</button>${view==='home'?'<button class="par" onclick="parent()">👪</button>':''}</div>`;}
function tutor(t,lang){return `<div class="tutor"><div class="face">${AVATAR}</div><div class="say" role="status" aria-live="polite" ${lang==='en'?'dir="ltr" style="text-align:left"':''}>${clean(t)}</div></div>`;}
const LEVELS=['تأسيس','سنة أولى','سنة تانية','سنة تالتة','سنة رابعة','سنة خامسة'];
const SUBJ=[
 {n:'عربي',ic:'🔤',c:'#e0457b',s:'الحروف',lv:{0:'kar',1:'ca1',2:'ca2',3:'ca3'}},
 {n:'كلمات',ic:'📝',c:'#c2410c',s:'قراءة كلمات',lv:{0:'kw',1:'w'}},
 {n:'حساب',ic:'🔢',c:'#3b7be0',s:'الأرقام',lv:{0:'kmath',1:'cm1',2:'cm2',3:'cm3'}},
 {n:'جمع',ic:'➕',c:'#7a52d1',s:'جمع بسيط',lv:{0:'kadd',1:'add',2:'add2',3:'add3'}},
 {n:'طرح',ic:'➖',c:'#d6455a',s:'طرح بسيط',lv:{0:'ksub',1:'sub',2:'sub2',3:'sub3'}},
 {n:'إنجليزي',ic:'🇬🇧',c:'#a85a00',s:'ABC',lv:{0:'ce0',1:'ce1',2:'ce2',3:'ce3'}},
 {n:'علوم',ic:'🔬',c:'#2e9d6a',s:'جسمي وحواسي',lv:{0:'ksci',1:'sci',2:'sci2',3:'sci3'}},
 {n:'دين',ic:'🕌',c:'#8a5cd6',s:'أساسيات',lv:{0:'krel',1:'rel'}},
 {n:'قصص',ic:'📖',c:'#9a6b00',s:'قصص قصيرة',lv:{0:'kstory',1:'story',2:'story2',3:'story3'}},{n:'مهارات',ic:'🌟',c:'#c2410c',s:'حياة وتفكير',lv:{1:'skills'}},{n:'عربي ١',ic:'📖',c:'#1f6f8b',s:'منهج الوزارة',lv:{1:'c1ar'}},{n:'رياضيات ١',ic:'🔢',c:'#2f5d9e',s:'منهج الوزارة',lv:{1:'c1ma'}},{n:'إنجليزي ١',ic:'🔤',c:'#7b3fa0',s:'منهج الوزارة',lv:{1:'c1en'}}];
let curS=null;
const setSub=(i,l)=>{curS=SUBJ[i];const lv=l!=null?l:(curS.lv[1]?1:+Object.keys(curS.lv)[0]);sub=Object.assign({},curS,{k:curS.lv[lv],level:lv});};
function levels(){view='levels';stop();
 $.innerHTML=hdr(true)+tutor(curS.n+': اختار مستواك')+'<div class="lvls">'+LEVELS.map((n,i)=>i<1||i>3?'':curS.lv[i]?`<button class="lvl on" onclick="chooseLevel(${i})"><span class="ln">${i===0?'🌱':i}</span>${n}</button>`:`<div class="lvl off"><span class="ln">${i===0?'🌱':i}</span>${n}<small>قريباً</small></div>`).join('')+'</div>';}
function chooseLevel(i){sub=Object.assign({},curS,{k:curS.lv[i],level:i});menu();}

let first=true;
function parent(){view='parent';stop();let rows='';SUBJ.filter(x=>x.n!=='دين').forEach(x=>Object.keys(x.lv).filter(l=>+l<=3).forEach(l=>{const key=x.lv[l];const L=LS(key);const p=JSON.parse(localStorage.getItem('p_'+key)||'{}');const done=L.filter((q,i)=>(p[i]||0)>0).length;const st=Object.values(p).reduce((a,b)=>a+b,0);
 rows+=`<div class="prow"><b>${x.n} - ${LEVELS[l]}</b><span>${done} من ${L.length} درس</span><span>${st} ⭐</span><i style="width:${L.length?done/L.length*100:0}%"></i></div>`;}));
 $.innerHTML=hdr(true)+`<div class="card pcard"><div class="word">👪 صفحة الأهل</div>${rows}<div class="center small">التقدم بيتحفظ على الموبايل ده بس. مفيش حسابات ولا إنترنت.</div><button class="btn gray" onclick="resetAll()">🗑 مسح كل التقدم</button></div>`;}
function resetAll(){if(confirm('تمسح كل النجوم والتقدم؟')){Object.keys(localStorage).filter(k=>k.startsWith('p_')||k==='stars').forEach(k=>localStorage.removeItem(k));stars=0;parent();}}
function back(){stop();if(view==='kg'){home();return;}if(view==='parent'){home();return;}if(view==='lesson'||view==='quiz'||view==='result')menu();else if(view==='menu')(sub.level===0?kg():levels());else home();}
const CORE=[0,2,5,6],EXTRA=[1,8,3,4];
const subBtn=i=>{const s=SUBJ[i];let pc=0;try{const ks=Object.values(s.lv||{});pc=ks.length?Math.round(ks.reduce((t,k)=>t+pct(k),0)/ks.length):0;}catch(e){}
 return `<button class="sub" style="background:${s.c}" onclick="pick(${i})">${pc?'<span class="pct'+(pc>=100?' full':'')+'">'+pc+'%</span>':''}<span class="ic">${s.ic}</span>${s.n}<small>${s.s}</small></button>`;};
function home(){view='home';
 $.innerHTML=hdr(false)+goalBar()+BANNER+tutor(first?C.text.welcome:C.text.menu)+'<button class="kgbtn" onclick="kg()"><span>🌱</span> تأسيس<small>كل المواد للأطفال الصغيرين</small></button><button class="revbtn" onclick="startReview()">راجع اللي غلطت فيه</button><button class="revbtn" style="background:linear-gradient(135deg,#4fb3ff,#2b7fd1);box-shadow:0 5px 0 #1c5c99" onclick="progressScreen()">شوف تقدمك 📊</button><div class="sec">الصفوف الدراسية: المواد الأساسية</div><div class="grid">'+CORE.map(subBtn).join('')+'</div><div class="sec">أنشطة إضافية</div><div class="grid extra">'+EXTRA.map(subBtn).join('')+'</div>';
 say(first?'welcome':'menu');first=false;}
function pick(i){curS=SUBJ[i];levels();}
const ADS=k=>/^k?(add|sub)\d?$|^m[23]$/.test(k);
const KGS=[0,2,5,6,1,8,3,4];
function pickKG(i){setSub(i,0);menu();}
function kg(){view='kg';stop();
 $.innerHTML=hdr(true)+tutor('تأسيس: اختار المادة اللي عايز تتعلمها')+'<div class="sec">🌱 تأسيس</div><div class="grid">'+KGS.map(i=>{const s=SUBJ[i];return `<button class="sub" style="background:${s.c}" onclick="pickKG(${i})"><span class="ic">${s.ic}</span>${s.n}</button>`;}).join('')+'</div>';}
let sub,lessonNo,items,idx,qs,qi,score,locked;
const SZ=5;
const progress=()=>JSON.parse(localStorage.getItem('p_'+sub.k)||'{}');
const LS=k=>{const all=C[k];if(!all)return [];if(C.lessons&&C.lessons[k])return C.lessons[k].map(l=>({u:l.u,n:l.n,it:l.ix.map(i=>all[i])}));const r=[];for(let i=0;i<all.length;i+=SZ)r.push({it:all.slice(i,i+SZ)});return r;};
function menu(){view='menu';const L=LS(sub.k);const p=progress();
 let b='',lastU='';L.forEach((l,i)=>{const st=p[i]||0;
  if(l.u&&l.u!==lastU){b+=`<div class="unit">${/story$/.test(sub.k)?'القصة':'الوحدة'}: ${l.u}</div>`;lastU=l.u;}
  b+=`<button class="lesn" onclick="startLesson(${i})"><span class="no">${i+1}</span><span class="lt">${l.n?l.n:l.it.map(x=>ADS(sub.k)?x.big.split(' =')[0].replace(/ /g,''):x.big.split(' ')[0]).slice(0,ADS(sub.k)?2:6).join(' ')}${ADS(sub.k)?' …':''}</span><span class="stz">${[1,2,3].map(k=>k<=st?'⭐':'<span class="starempty">&#9734;</span>').join('')}</span></button>`;
  const nx=L[i+1];if(l.u&&!/story$/.test(sub.k)&&(!nx||nx.u!==l.u)&&L.filter(z=>z.u===l.u).length>1)b+=`<button class="lesn uq" onclick="startUnitQuiz('${l.u.replace(/'/g,'')}')"><span class="no">✔</span><span class="lt">اختبار الوحدة: ${l.u}</span></button>`;});
 $.innerHTML=hdr(true)+tutor(sub.n+' - '+LEVELS[sub.level]+': اختار الدرس')+`<div class="lessons">${b}</div>`;stop();}
function startLesson(i){lessonNo=i;items=LS(sub.k)[i].it;idx=0;lesson();}

function BIG(t){const raw=String(t).trim();const toks=raw.split(/\s+/);
 const isL=toks.length>1&&toks.every(x=>[...x].length<=2);
 const inner=isL?`<span class="tok">${toks[0]}</span>`:toks.map(x=>`<span class="tok">${x}</span>`).join(' ');
 return `<span class="bwrap">${inner}</span>`;
}
function fitBig(){const b=document.querySelector('.card .big');if(!b)return;const w=b.querySelector('.bwrap');if(!w)return;
 const card=b.closest('.card');if(!card)return;b.style.whiteSpace='nowrap';
 const max=card.clientWidth*0.85;let fs=parseFloat(getComputedStyle(b).fontSize)||130;b.style.fontSize=fs+'px';let n=0;
 while(w.getBoundingClientRect().width>max&&fs>30&&n<40){fs-=6;b.style.fontSize=fs+'px';n++;}}
function lesson(){view='lesson';const it=items[idx],n=items.length;
 const sm=it.emo.length>10?' sm':'';
 $.innerHTML=hdr(true)+`<div class="prog"><i style="width:${(idx+1)/n*100}%"></i></div>`+tutor(it.t,it.lang)+`<div class="card grow"><div class="big${(it.lang||it.eb)?' en':''}${it.big.length>4?' md':''}${it.big.length>9?' sm2':''}">${BIG(it.big)}</div>${it.sub?`<div class="suben">${it.sub}</div>`:''}<div class="emo${sm}">${it.emo.map(em).join('')}</div></div>
 <div class="row"><button class="btn" onclick="nav(1)">التالي</button>${V()?`<button class="btn alt" onclick="say('${it.a}',true)">🔊 تاني</button>`:''}<button class="btn gray" onclick="nav(-1)">السابق</button></div>`;
 say(it.a);fitBig();swipeNav(A);}
function nav(d){idx+=d;if(idx<0)idx=0;if(idx>=items.length){startQuiz();return;}lesson();}
function startQuiz(){const all=C[sub.k];const prev=LS(sub.k).slice(0,lessonNo).flatMap(l=>l.it);const pool=/story$/.test(sub.k)?items:items.concat(shuffle(prev).slice(0,2));qs=shuffle(pool).slice(0,5);qi=0;score=0;quizQ();}
function startUnitQuiz(u){const L=LS(sub.k);const idxs=L.map((l,i)=>l.u&&l.u.replace(/'/g,'')===String(u).replace(/'/g,'')?i:-1).filter(i=>i>=0);lessonNo=idxs[0];const pool=shuffle(idxs.flatMap(i=>L[i].it));const all=C[sub.k];items=pool;
 const ov=o=>o.ans||(o.lang?o.g:o.big);const pick=pool.slice(0,8);qs=pick.map((p,i)=>{if(p.opts)return p;if(i%3===2){const t=Math.random()<.5;let c=pool.filter(x=>x!==p&&ov(x)!==ov(p));if(!c.length)c=all.filter(x=>x!==p&&ov(x)!==ov(p));if(!c.length)return p;const o=shuffle(c)[0];const sh=t?ov(p):ov(o);const noPic=!p.emo||!p.emo.length||p.emo.includes('2753');let txt,pic=!noPic&&!p.ans&&/^(فين|Where)/.test(p.q);if(p.lang)txt=pic?('Is this "'+sh+'"? True or false.'):('The word is "'+sh+'". True or false?');else if(pic)txt='الصورة دي اسمها «'+sh+'». صح ولا غلط؟';else if(p.ans||!/^فين/.test(p.q))txt=p.q.replace(/\s*دوس[^.؟?]*[.؟?]?\s*$/,'').trim()+' الإجابة «'+sh+'». صح ولا غلط؟';else txt='الكلمة المكتوبة هنا هي «'+sh+'». صح ولا غلط؟';return {tf:1,item:p,truth:t,lang:p.lang,emo:pic?p.emo:[],big:pic?'':p.big,txt};}return p;});qi=0;score=0;quizQ();}
function quizQ(){view='quiz';locked=false;const a=qs[qi];const all=C[sub.k];
 if(a.tf){window._a=a;
  $.innerHTML=hdr(true)+`<div class="prog"><i style="width:${qi/qs.length*100}%"></i></div>`+tutor(a.txt,a.lang)+`<div class="center">سؤال ${qi+1} من ${qs.length}</div><div class="card">${a.big?`<div class="big${a.lang?' en':''}${a.big.length>4?' md':''}${a.big.length>9?' sm2':''}">${a.big}</div>`:''}<div class="emo">${a.emo.slice(0,4).map(em).join('')}</div></div><div class="opts"><button class="opt lg" id="o0" onclick="ans(0,${a.truth})">${a.lang?'True':'صح ✅'}</button><button class="opt lg" id="o1" onclick="ans(1,${!a.truth})">${a.lang?'False':'غلط ❌'}</button></div>`;return;}
 if(a.opts){const op=shuffle(a.opts.slice());window._a=a;$.innerHTML=hdr(true)+`<div class="prog"><i style="width:${qi/qs.length*100}%"></i></div>`+tutor(a.q,a.lang)+`<div class="center">سؤال ${qi+1} من ${qs.length}</div>`+(a.nobig?`<div class="card"><div class="emo">${a.emo.slice(0,4).map(em).join('')}</div></div>`:a.big&&a.big.length<=14?`<div class="card"><div class="big${(a.lang||a.eb)?' en':''}${a.big.length>4?' md':''}${a.big.length>9?' sm2':''}">${a.big}</div>${a.sub?`<div class="suben">${a.sub}</div>`:''}</div>`:'')+`<div class="opts">${op.map((o,j)=>`<button class="opt${a.ol?' en':''}${op.some(x=>x.length>3)?' lg':''}" id="o${j}" onclick="ans(${j},${o===a.ans})">${o}</button>`).join('')}</div>`;say(a.qa);return;}
 const ov=o=>o.ans||(o.lang?o.g:o.big);const near=(/story$/.test(sub.k)?items:all).filter(x=>x!==a&&ov(x)!==ov(a));const others=shuffle(near).slice(0,2);const opts=shuffle([a,...others]);
 window._a=a;
 $.innerHTML=hdr(true)+`<div class="prog"><i style="width:${qi/qs.length*100}%"></i></div>`+tutor(a.q,a.lang)+`<div class="center">سؤال ${qi+1} من ${qs.length}</div><div class="opts">${opts.map((o,j)=>`<button class="opt${o.lang?' en':''}${opts.some(x=>ov(x).length>3)?' lg':''}" id="o${j}" onclick="ans(${j},${o===a})">${ov(o)}</button>`).join('')}</div>`;
 say(a.qa);}
function ans(j,ok){if(locked)return;try{trackItem(window._a,ok);}catch(e){}const b=document.getElementById('o'+j);const t=document.querySelector('.tutor .say');
 if(ok){locked=true;b.classList.add('ok');haptic(15);score++;const g=Math.floor(Math.random()*4);say('good'+g);t.textContent=C.text['good'+g];setTimeout(()=>{qi++;if(qi>=qs.length)result();else quizQ();},1700);}
 else{b.classList.add('no');haptic(40);[...document.querySelectorAll('.opt')].forEach(o=>{if(o.getAttribute('onclick')&&/true\)/.test(o.getAttribute('onclick')))o.classList.add('correct-answer');});const g=Math.floor(Math.random()*3);say('bad'+g);t.textContent=C.text['bad'+g];}}
function result(){view='result';const st=Math.max(1,Math.round(score/qs.length*3));addStars(st);if(score===qs.length)celebrate();completeDaily();
 if(st===3)celebrate();goalTick();const p=progress();if((p[lessonNo]||0)<st){p[lessonNo]=st;localStorage.setItem('p_'+sub.k,JSON.stringify(p));}
 $.innerHTML=hdr(true)+tutor(C.text.done)+`<div class="card"><div class="res">${'⭐'.repeat(st)}</div><div class="word">جاوبت ${score} من ${qs.length} صح</div></div><div class="row"><button class="btn alt" onclick="startLesson(lessonNo)">🔁 نعيد الدرس</button><button class="btn" onclick="menu()">📚 الدروس</button></div>`;
 say('done');}
/* ===================== PATCH 2: JS-SNIPPETS (Claude) ===================== */

/* 4. haptic */
function haptic(ms){try{navigator.vibrate&&navigator.vibrate(ms||15);}catch(e){}}

/* 1. mute (persisted). Wraps HTMLAudioElement.play once, so say() obeys it with no changes. */
function isMuted(){return localStorage.getItem('mute')==='1';}
function uiMute(){
  const P=HTMLAudioElement.prototype;if(P.__muteWrapped)return;
  const orig=P.play;
  P.play=function(){
    if(isMuted()){try{this.pause();}catch(e){}return Promise.resolve();}
    return orig.apply(this,arguments);
  };
  P.__muteWrapped=true;
}
function toggleMute(){
  localStorage.setItem('mute',isMuted()?'0':'1');
  if(isMuted()){try{stop();speechSynthesis.cancel();}catch(e){}}
  document.querySelectorAll('.mute').forEach(b=>{
    b.innerHTML=isMuted()?'🔕':'🔔';b.setAttribute('aria-pressed',isMuted());
  });
  haptic(10);
}

/* 2. confetti, about 1.25s, then removes itself */
function celebrate(){
  const d=document.createElement('div'),f=['⭐','🎉','🎈','✨','🌟','🎊'];
  d.className='celebrate';d.setAttribute('aria-hidden','true');
  for(let i=0;i<28;i++){
    const s=document.createElement('span');s.textContent=f[i%f.length];
    s.style.cssText='left:'+(Math.random()*100)+'%;--x:'+Math.round(Math.random()*120-60)+'px;'+
      '--d:'+(Math.random()*.3).toFixed(2)+'s;font-size:'+((22+Math.random()*20)|0)+'px';
    d.appendChild(s);
  }
  document.body.appendChild(d);setTimeout(()=>d.remove(),1300);
}

/* 3. swipe */
function swipeNav(el){
  let x=0,y=0,t=0;
  el.addEventListener('touchstart',e=>{const p=e.changedTouches[0];x=p.clientX;y=p.clientY;t=Date.now();},{passive:true});
  el.addEventListener('touchend',e=>{
    if(view!=='lesson')return;
    const p=e.changedTouches[0],dx=p.clientX-x,dy=p.clientY-y;
    if(Math.abs(dx)<60||Math.abs(dx)<Math.abs(dy)*1.5||Date.now()-t>800)return;
    haptic(10);nav(dx<0?1:-1);
  },{passive:true});
}

/* 5. Android back button */
function guardBack(){
  let armed=0;const push=()=>history.pushState({g:1},'');
  push();
  addEventListener('popstate',()=>{
    if(view!=='home'){back();push();return;}
    if(armed){return;}
    armed=1;const s=document.querySelector('.tutor .say');if(s)s.textContent='دوس رجوع تاني عشان تقفل التطبيق';
    setTimeout(()=>{armed=0;push();},2000);
  });
}

/* 6. audio with speech fallback (respects mute) */
function safePlay(src,text){
  if(isMuted())return;
  let done=0;
  const speak=()=>{
    if(done++||!window.speechSynthesis)return;
    const t=text||(document.querySelector('.tutor .say')||{}).textContent;if(!t)return;
    try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ar-EG';u.rate=.85;speechSynthesis.speak(u);}catch(e){}
  };
  try{stop();player=new Audio(src);player.onerror=speak;player.play().catch(speak);}catch(e){speak();}
}

/* 7. percent of lessons with 3 stars */
function pct(courseKey){
  let p={};try{p=JSON.parse(localStorage.getItem('p_'+courseKey)||'{}');}catch(e){}
  const n=(typeof LS==='function'&&C[courseKey])?LS(courseKey).length:0;
  return n?Math.round(Object.values(p).filter(s=>s>=3).length/n*100):0;
}

/* ---- startup ---- */
uiMute();guardBack();
/* ===================== DAILY GOAL + STREAK (engine from ChatGPT's design) ===================== */
function todayKey(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function goalData(){try{return JSON.parse(localStorage.getItem('goal')||'{}');}catch(e){return {};}}
function goalTick(){
  const g=goalData(),t=todayKey();
  if(g.day!==t){g.day=t;g.n=0;}
  g.n=(g.n||0)+1;localStorage.setItem('goal',JSON.stringify(g));
}
function goalBar(){
  const n=dailyCount();
  const p=Math.min(100,Math.round(n/3*100));
  return '<div class="goal'+(n>=3?' done':'')+'"><span>🎯 هدف النهارده</span><div class="goalbar"><i style="width:'+p+'%"></i></div><b>'+n+'/3'+'</b></div>';
}
function streakData(){try{return JSON.parse(localStorage.getItem('streak')||'{}');}catch(e){return {};}}
function streakTick(){
  const s=streakData(),t=todayKey();
  if(s.day===t)return;
  const y=new Date();y.setDate(y.getDate()-1);
  const yk=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();
  s.n=(s.day===yk?(s.n||0)+1:1);s.day=t;
  localStorage.setItem('streak',JSON.stringify(s));
}
function streakChip(){const n=streakCount();return '<span class="streak'+(n?'':' off')+'">'+n+'</span>';}
/* ===== review + progress engine (ChatGPT patch, adapted to this file) ===== */
const DAILY_GOAL=3, DK='jd_', RK='jd_review_';
function dayKey(){return new Date().toLocaleDateString('en-CA');}
function dailyCount(){return +(localStorage.getItem(DK+'day_'+dayKey())||0);}
function streakCount(){return +(localStorage.getItem(DK+'streak')||0);}
function completeDaily(){
 const d=dayKey(),done=JSON.parse(localStorage.getItem(DK+'done_'+d)||'{}');
 const id=sub.k+':'+lessonNo;
 if(done[id])return;
 done[id]=1;localStorage.setItem(DK+'done_'+d,JSON.stringify(done));
 localStorage.setItem(DK+'day_'+d,String(dailyCount()+1));
 const last=localStorage.getItem(DK+'last');
 if(last!==d){
  localStorage.setItem(DK+'streak',String(last&&Math.round((new Date(d)-new Date(last))/86400000)===1?streakCount()+1:1));
  localStorage.setItem(DK+'last',d);
 }
}
function reviewData(k){try{return JSON.parse(localStorage.getItem(RK+k)||'{}')}catch(e){return {};}}
function trackItem(item,ok){
 const i=C[sub.k].indexOf(item);if(i<0)return;
 const d=reviewData(sub.k),x=d[i]||{r:0,w:0,last:0};
 if(ok)x.r++;else x.w++;
 x.last=Date.now();d[i]=x;
 localStorage.setItem(RK+sub.k,JSON.stringify(d));
}
let reviewItems=[],reviewIndex=0,reviewScore=0,reviewRetry=false;
function startReview(){
 reviewItems=[];
 SUBJ.forEach(s=>Object.values(s.lv).forEach(k=>{
  (C[k]||[]).forEach((item,i)=>{
   const x=reviewData(k)[i]||{};
   if((x.w||0)>(x.r||0)||!x.last||Date.now()-x.last>7*86400000)
    reviewItems.push({k,item});
  });
 }));
 reviewItems=shuffle(reviewItems).slice(0,5);
 if(!reviewItems.length){alert('برافو! مفيش أسئلة محتاجة مراجعة');return;}
 reviewIndex=0;reviewScore=0;reviewRetry=false;reviewQ();
}
function reviewQ(){
 if(reviewIndex>=reviewItems.length){alert('خلصنا المراجعة! جاوبت '+reviewScore+' صح');home();return;}
 const x=reviewItems[reviewIndex],s=SUBJ.find(z=>Object.values(z.lv).includes(x.k));
 sub=Object.assign({},s,{k:x.k,level:+Object.keys(s.lv).find(l=>s.lv[l]===x.k)});
 const a=x.item;window._reviewItem=a;
 const val=o=>o.ans||(o.lang?o.g:o.big);
 const opts=shuffle((a.opts||[val(a),...(C[x.k]||[]).filter(z=>z!==a&&val(z)!==val(a)).slice(0,2).map(val)]).map(v=>({v:String(v),ok:String(v)===String(a.ans||val(a))})));
 window._reviewChoices=opts;
 view='review';
 $.innerHTML=hdr(true)+tutor(a.q||a.t)+'<div class="center">مراجعة '+(reviewIndex+1)+' من '+reviewItems.length+'</div><div class="card"><div class="big">'+E(a.big||'')+'</div></div><div class="opts">'+opts.map((o,j)=>'<button class="opt lg" id="o'+j+'" onclick="reviewAnswer('+j+')">'+E(o.v)+'</button>').join('')+'</div><div id="feedback" class="quiz-feedback"></div>';
 reviewRetry=false;locked=false;
 say(a.qa);
}
function reviewAnswer(j){
 if(locked)return;
 const a=window._reviewItem,o=window._reviewChoices[j],right=window._reviewChoices.find(x=>x.ok);
 if(o.ok){locked=true;reviewScore++;trackItem(a,true);haptic(15);setTimeout(()=>{reviewIndex++;reviewQ()},800);return;}
 if(!reviewRetry){
  reviewRetry=true;trackItem(a,false);locked=true;haptic(40);
  document.getElementById('feedback').innerHTML='الإجابة الصح: '+E(right.v)+'<button class="retry-btn" onclick="locked=false">🔁 حاول تاني</button>';
 }else{
  locked=true;setTimeout(()=>{reviewIndex++;reviewQ()},800);
 }
}
function subjectProgress(s){
 let total=0,done=0;
 Object.values(s.lv).forEach(k=>{
  if(!C[k])return;
  const L=LS(k),p=JSON.parse(localStorage.getItem('p_'+k)||'{}');
  total+=L.length;done+=L.filter((x,i)=>(p[i]||0)>=3).length;
 });
 return total?Math.round(done/total*100):0;
}
function progressScreen(){
 view='progress';
 $.innerHTML=hdr(true)+tutor('شوف شطارتك!')+'<div class="card pcard">'+SUBJ.map(s=>'<div class="subject-progress"><b>'+s.ic+' '+s.n+'</b><b>'+subjectProgress(s)+'%</b><div class="daily-track"><i style="width:'+subjectProgress(s)+'%"></i></div></div>').join('')+'</div>';
}
function retryQuiz(){
 locked=false;
 document.querySelectorAll('.opt').forEach(b=>b.classList.remove('no','ok'));
}

const H=location.hash.slice(1).split("-");
if(H[0]==="uq"){first=false;setSub(+H[1],+H[2]);startUnitQuiz(LS(sub.k)[+H[3]||0].u);qi=2;quizQ();}
else if(H[0]==="kg"){first=false;kg();}
else if(H[0]==="menu"){first=false;setSub(+H[1],H[2]!=null?+H[2]:null);menu();}
else if(H[0]==="lesson"){first=false;setSub(+H[1]);startLesson(+H[2]||0);idx=+H[3]||0;lesson();}
else if(H[0]==="quiz"){first=false;setSub(+H[1]);startLesson(+H[2]||0);startQuiz();}
else if(H[0]==="parent"){first=false;localStorage.setItem("p_ar",JSON.stringify({0:3,1:2}));localStorage.setItem("p_m",JSON.stringify({0:3}));parent();}
else if(H[0]==="levels"){first=false;setSub(+H[1]);levels();}
else if(H[0]==="text"){mode="text";home();}
else if(H[0]==="result"){sub=SUBJ[0];lessonNo=0;items=C.ar.slice(0,5);qs=items;score=4;result();}
else home();
