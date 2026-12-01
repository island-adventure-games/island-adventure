(()=>{
'use strict';
const WU=1429,HU=804; // world units (map is drawn into this box)
const $=id=>document.getElementById(id);
const cv=$('c'),cx=cv.getContext('2d');
let LANG=localStorage.getItem('i2_lang')||((navigator.language||'').startsWith('ar')?'ar':'en');
const T={
en:{title:'Island Survival',sub:'Your plane went down. Walk, gather, craft, talk to the villagers and live through the night.',start:'Start',hint:'WASD / arrows to move, E to interact, C for crafting. On a phone use the joystick and the round button.',
hunger:'Hunger',thirst:'Thirst',energy:'Energy',hp:'Health',day:'Day',press:'Interact',
wood:'Wood',stone:'Stone',coconut:'Coconut',banana:'Banana',fiber:'Fiber',fish:'Raw fish',cooked:'Cooked fish',water:'Water',rope:'Rope',
pack:'Backpack & crafting',inv:'Inventory',empty:'Empty',craft:'Crafting',make:'Make',close:'Close',
campfire:'Campfire',spear:'Spear',shelter:'Shelter',bottle:'Water flask',
needs:'Needs',placed:'Placed.',cant:'Not enough materials.',notHere:'Cannot build here.',
got:'You got',crate:'Open the crate',palm:'Pick coconuts',tree:'Chop tree',rock:'Break stones',sticks:'Collect wood',banana:'Pick bananas',drink:'Drink fresh water',fishing:'Fish with spear',cook:'Cook fish on fire',sleep:'Sleep in shelter',talk:'Talk',eat:'Eat',
empty2:'Nothing left, it grows back soon.',needSpear:'You need a spear to fish.',needFire:'Cook it on a campfire.',noFish:'No fish biting. Try again.',
tooEarly:'You can only sleep at night.',slept:'You slept through the night. Energy restored.',
eatCoco:'Ate a coconut',eatBan:'Ate a banana',eatCook:'Ate cooked fish',
collapsed:'You collapsed and woke up on the beach.',
obj:'Goals',
o:['Search the wreck crate on the beach','Gather wood and stones, craft a campfire','Drink fresh water at the stream','Walk to the village and talk to the elder','Make a spear, catch a fish at the pier, cook it','Build a shelter and sleep through the night'],
done:'Day one survived! The signal fire and rescue come in the next phase.',
aiSet:'AI settings',aiTxt:'Villagers can answer you with AI. Paste your own key. It is saved only in this browser and sent only to the AI provider you pick. Without a key they use scripted lines.',aiProv:'Provider',aiKey:'API key',save:'Save',clear:'Remove key',saved:'Saved in this browser.',removed:'Key removed.',
say:'Say something',send:'Send',thinking:'...',offline:'(scripted answer)',aiOn:'AI on',
ask1:'Where is fresh water?',ask2:'Any advice?',ask3:'Tell me about the island',gift:'Can you spare something?',bye:'Goodbye',
elder:'Elder Musa',fisher:'Fisherman Nabil',girl:'Little Salma',healer:'Healer Hoda'},
ar:{title:'نجاة على الجزيرة',sub:'طيارتك وقعت. امشي، اجمع، اصنع، اتكلم مع أهل القرية وعدّي الليل.',start:'ابدأ',hint:'WASD أو الأسهم للحركة، E للتفاعل، C للصناعة. على الموبايل استخدم الجويستيك والزر الدائري.',
hunger:'الجوع',thirst:'العطش',energy:'الطاقة',hp:'الصحة',day:'يوم',press:'تفاعل',
wood:'خشب',stone:'حجر',coconut:'جوز هند',banana:'موز',fiber:'ألياف',fish:'سمك نيء',cooked:'سمك مطبوخ',water:'مية',rope:'حبل',
pack:'الشنطة والصناعة',inv:'الشنطة',empty:'فاضية',craft:'الصناعة',make:'اصنع',close:'إغلاق',
campfire:'نار مخيم',spear:'رمح',shelter:'مأوى',bottle:'قربة مية',
needs:'محتاج',placed:'تم التركيب.',cant:'الخامات مش كفاية.',notHere:'مينفعش تبني هنا.',
got:'خدت',crate:'افتح الصندوق',palm:'اجمع جوز هند',tree:'اقطع الشجرة',rock:'اكسر حجارة',sticks:'اجمع خشب',banana:'اقطف موز',drink:'اشرب مية عذبة',fishing:'اصطاد بالرمح',cook:'اطبخ السمك على النار',sleep:'نام في المأوى',talk:'اتكلم',eat:'كُل',
empty2:'مفيش حاجة دلوقتي، هتنمو تاني قريب.',needSpear:'محتاج رمح عشان تصطاد.',needFire:'اطبخه على نار المخيم.',noFish:'مفيش سمك بياكل. جرب تاني.',
tooEarly:'مينفعش تنام غير بالليل.',slept:'نمت لحد الصبح. الطاقة رجعت.',
eatCoco:'أكلت جوزة هند',eatBan:'أكلت موزة',eatCook:'أكلت سمك مطبوخ',
collapsed:'وقعت من التعب وصحيت على الشاطئ.',
obj:'الأهداف',
o:['دوّر على صندوق الحطام في الشاطئ','اجمع خشب وحجارة واصنع نار مخيم','اشرب مية عذبة من الجدول','امشي للقرية واتكلم مع الشيخ','اصنع رمح، اصطاد سمكة من الرصيف واطبخها','ابنِ مأوى ونام لحد الصبح'],
done:'عدّيت أول يوم! نار الإشارة والإنقاذ في المرحلة الجاية.',
aiSet:'إعدادات الذكاء الاصطناعي',aiTxt:'أهل القرية ممكن يردوا عليك بالذكاء الاصطناعي. حط مفتاحك. بيتحفظ في المتصفح ده بس وبيتبعت لمزوّد الذكاء الاصطناعي اللي تختاره بس. من غير مفتاح بيردوا بجمل جاهزة.',aiProv:'المزوّد',aiKey:'مفتاح API',save:'حفظ',clear:'امسح المفتاح',saved:'اتحفظ في المتصفح ده.',removed:'اتمسح المفتاح.',
say:'قول حاجة',send:'ابعت',thinking:'...',offline:'(رد جاهز)',aiOn:'الذكاء مفعّل',
ask1:'فين المية العذبة؟',ask2:'أي نصيحة؟',ask3:'احكيلي عن الجزيرة',gift:'تقدر تساعدني بحاجة؟',bye:'مع السلامة',
elder:'الشيخ موسى',fisher:'الصياد نبيل',girl:'سلمى الصغيرة',healer:'الحكيمة هدى'}
};
const t=k=>T[LANG][k]!==undefined?T[LANG][k]:k;

// ---- assets
const IM={};const files=['map.jpg','mask.png','hero_down','hero_left','hero_right','hero_up','walk_down','walk_left','walk_right','walk_up','canopy','tree_palm1','tree_broad','tree_palm2','tree_banana','stump1','stump2','p_palm','p_rock','p_sticks','p_crate','p_fire','p_shelter','p_rack','p_banana','npc_elder','npc_fisher','npc_girl','npc_healer'];
function load(n){return new Promise(r=>{const i=new Image();i.onload=()=>{IM[n.replace(/\..*/,'')]=i;r()};i.onerror=()=>r();i.src=n.includes('.')?n:n+'.png'})}
let mask,maskW,maskH;
function walkable(x,y){if(x<1||y<1||x>=maskW-1||y>=maskH-1)return false;const k=(((y|0)*maskW)+(x|0))*4;return mask[k]>128}

// ---- state
const S={px:150,py:470,dir:'down',mv:false,ph:0,hunger:80,thirst:80,energy:90,hp:100,time:0.34,day:1,obj:0,inv:{wood:0,stone:0,coconut:0,banana:0,fiber:0,fish:0,cooked:0,water:0,rope:0},spear:false,fires:[],shelters:[],started:false,doneShown:false,crateOpen:0,drank:false,talkedElder:false,ateFish:false,slept:false};
const DAY_LEN=240;// seconds per day cycle
const N=[]; // nodes
function node(type,x,y){N.push({type,x,y,left:type==='crate'?1:3,cool:0})}
[[ 'crate',252,585],['crate',335,560],
 ['sticks',120,470],['sticks',205,610],['sticks',160,520],['sticks',320,540],
 ['rock',100,452],['rock',385,640],['rock',110,540],
 ['palm',235,470],['palm',360,500],['banana',440,470],
 ['palm',690,262],['palm',845,250],['banana',655,300],['banana',885,300],
 ['sticks',760,215],['sticks',700,232],['sticks',830,350],['rock',835,362],['rock',700,362],
 ['rock',812,138],['rock',818,160],
 ['palm',990,330],['banana',1040,310]
].forEach(a=>node(a[0],a[1],a[2]));
const TMETA={"tree_palm1": [161, 300, 50], "tree_broad": [171, 280, 82], "tree_palm2": [160, 300, 80], "tree_banana": [155, 260, 91], "stump1": [112, 110, 40], "stump2": [140, 120, 81], "log1": [98, 70, 32], "logs": [99, 80, 37]};
const TREES=[[932, 548, "tree_palm2", "stump1"], [1076, 464, "tree_banana", "stump2"], [804, 308, "tree_palm2", "stump1"], [916, 428, "tree_banana", "stump2"], [1112, 592, "tree_palm1", "stump1"], [568, 684, "tree_banana", "stump2"], [1232, 416, "tree_broad", "stump1"], [1176, 556, "tree_palm2", "stump2"], [936, 352, "tree_palm2", "stump1"], [784, 368, "tree_banana", "stump2"], [136, 400, "tree_banana", "stump2"], [664, 424, "tree_banana", "stump2"], [820, 548, "tree_palm1", "stump1"], [756, 592, "tree_broad", "stump2"], [656, 676, "tree_palm1", "stump1"], [572, 608, "tree_palm2", "stump2"], [872, 508, "tree_broad", "stump2"], [1204, 484, "tree_palm1", "stump2"], [700, 300, "tree_banana", "stump1"], [404, 452, "tree_palm1", "stump1"], [744, 424, "tree_palm1", "stump1"], [1132, 492, "tree_banana", "stump2"], [840, 412, "tree_palm1", "stump2"], [556, 424, "tree_palm2", "stump1"], [68, 428, "tree_broad", "stump1"], [652, 592, "tree_broad", "stump2"], [360, 284, "tree_palm2", "stump1"], [320, 212, "tree_broad", "stump1"], [1124, 232, "tree_banana", "stump1"], [420, 612, "tree_palm2", "stump2"]].map(a=>({x:a[0],y:a[1],k:a[2],st:a[3],hp:3,gone:false,sh:0}));
function treeHit(x,y){for(const t of TREES)if(!t.gone&&(x-t.x)**2+(y-t.y)**2<64)return true;return false}
const SPOTS={drink:[{x:508,y:352},{x:640,y:316}],fish:[{x:1385,y:452}]};
const NPC=[
 {id:'elder',x:1065,y:338,img:'npc_elder'},
 {id:'fisher',x:1285,y:428,img:'npc_fisher'},
 {id:'girl',x:1018,y:352,img:'npc_girl'},
 {id:'healer',x:1105,y:378,img:'npc_healer'}];
const SCRIPT={
 elder:{en:['Welcome, stranger. The sea brought you to us. Rest by the fire and ask what you like.','Fresh water runs in the stream west of the clearing. Boil nothing, just drink from the moving part.','Build a shelter before dark. The night here is cold and the wind is loud.','This island is small, but it is generous if you are patient.'],
        ar:['أهلا يا غريب. البحر جابك لينا. ارتاح عند النار واسأل اللي تحبه.','المية العذبة في الجدول غرب الساحة. اشرب من الجزء اللي بيجري.','ابنِ مأوى قبل الضلمة. الليل هنا برد والريح عالية.','الجزيرة صغيرة بس كريمة لو صبرت.']},
 fisher:{en:['Nothing beats a spear and a quiet pier. The fish come at the edge of the light.','Cook it on a fire. Raw fish will not feed you here.','If you need a bite, take this one. I caught more than I can eat.','Storms come from the east. Keep your shelter facing west.'],
        ar:['مفيش أحسن من رمح ورصيف هادي. السمك بيجي عند طرف الضو.','اطبخه على نار. السمك النيء مش هيشبعك.','لو جعان خد دي. صدت أكتر مما آكل.','العواصف بتيجي من الشرق. خلي المأوى ناحية الغرب.']},
 girl:{en:['Are you the one from the big plane? It was so loud!','I know where the sweet bananas grow, near the clearing.','Be careful on the beach. The crabs pinch.','Do you have a family far away? I hope they find you.'],
       ar:['إنت اللي كنت في الطيارة الكبيرة؟ كانت صوتها عالي أوي!','أنا عارفة فين الموز الحلو، جنب الساحة.','خد بالك على الشاطئ. الكابوريا بتقرص.','عندك أهل بعيد؟ أتمنى يلاقوك.']},
 healer:{en:['You look tired. Eat, drink, and sleep. The body heals when you let it.','Coconut water is clean. Bananas keep your strength.','Do not drink from the sea. It makes thirst worse.','Take these bananas. They will do you good.'],
        ar:['شكلك تعبان. كُل واشرب ونام. الجسم بيتعافى لما تسيبه.','مية جوز الهند نضيفة. والموز بيديك قوة.','متشربش من البحر. العطش بيزيد.','خد الموز ده. هينفعك.']}
};
const PERSONA={
 elder:'Elder Musa, the wise calm elder of a small island fishing village. Speaks warmly and briefly.',
 fisher:'Nabil, a practical weathered fisherman who loves fishing and the sea.',
 girl:'Salma, a curious cheerful island girl about 10 years old.',
 healer:'Hoda, a kind herbalist healer who cares about food, water and rest.'};
const GIFT={elder:()=>{give('fiber',2)},fisher:()=>{give('fish',1)},girl:()=>{give('banana',1)},healer:()=>{give('banana',2)}};

// ---- helpers
function toast(m,ms=2200){const e=$('toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('on'),ms)}
function give(k,n){S.inv[k]=(S.inv[k]||0)+n;toast(t('got')+' '+n+' '+t(k));hud()}
function dist(a,b,c,d){return Math.hypot(a-c,b-d)}
function nightness(){const v=0.5-0.5*Math.cos(2*Math.PI*S.time);return Math.max(0,Math.min(0.78,(0.5-v)*2))}
function isNight(){return nightness()>0.45}

// ---- crafting
const REC=[
 {id:'campfire',cost:{wood:3,stone:2}},
 {id:'spear',cost:{wood:2,stone:1}},
 {id:'shelter',cost:{wood:6,fiber:4}},
 {id:'rope',cost:{fiber:3},rope:1}];
const RN={campfire:()=>t('campfire'),spear:()=>t('spear'),shelter:()=>t('shelter'),rope:()=>t('rope')};
function can(r){return Object.entries(r.cost).every(([k,v])=>(S.inv[k]||0)>=v)&&!(r.id==='spear'&&S.spear)}
function craft(id){const r=REC.find(x=>x.id===id);if(!can(r)){toast(t('cant'));return}
 if(id==='campfire'||id==='shelter'){if(!walkable(S.px,S.py+4)){toast(t('notHere'));return}
   if(id==='campfire')S.fires.push({x:S.px,y:S.py+6});else S.shelters.push({x:S.px,y:S.py+8});}
 for(const[k,v]of Object.entries(r.cost))S.inv[k]-=v;
 if(id==='spear')S.spear=true;if(id==='rope')S.inv.rope++;
 toast(t('placed'));checkObj();hud();panel()}
function panel(open){const p=$('panel');if(open===true)p.classList.remove('hidden');if(p.classList.contains('hidden'))return;
 const inv=Object.entries(S.inv).filter(([k,v])=>v>0).map(([k,v])=>`<span>${t(k)} x${v}</span>`).join('')+(S.spear?`<span>${t('spear')}</span>`:'');
 p.innerHTML=`<button class="x" id="px">${t('close')}</button><h2>${t('pack')}</h2><h3>${t('inv')}</h3><div class="inv">${inv||t('empty')}</div><h3>${t('craft')}</h3>`+
 REC.map(r=>`<div class="rec"><span>${RN[r.id]()}<br><small>${t('needs')}: ${Object.entries(r.cost).map(([k,v])=>t(k)+' '+v).join(', ')}</small></span><button data-r="${r.id}" ${can(r)?'':'disabled'}>${t('make')}</button></div>`).join('')+
 `<h3>${t('eat')}</h3><div class="inv">`+['coconut','banana','cooked'].filter(k=>S.inv[k]>0).map(k=>`<span><button data-e="${k}" style="padding:3px 8px">${t(k)} x${S.inv[k]}</button></span>`).join('')+`</div>`;
 $('px').onclick=()=>p.classList.add('hidden');
 p.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>craft(b.dataset.r));
 p.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>eat(b.dataset.e));}
function eat(k){if(!S.inv[k])return;S.inv[k]--;if(k==='coconut'){S.hunger=Math.min(100,S.hunger+12);S.thirst=Math.min(100,S.thirst+18);toast(t('eatCoco'))}
 if(k==='banana'){S.hunger=Math.min(100,S.hunger+16);S.energy=Math.min(100,S.energy+5);toast(t('eatBan'))}
 if(k==='cooked'){S.hunger=Math.min(100,S.hunger+45);S.hp=Math.min(100,S.hp+10);S.ateFish=true;toast(t('eatCook'));checkObj()}
 hud();panel()}

// ---- objectives
function checkObj(){let o=S.obj;
 if(o===0&&S.crateOpen>0)o=1;
 if(o===1&&S.fires.length>0)o=2;
 if(o===2&&S.drank)o=3;
 if(o===3&&S.talkedElder)o=4;
 if(o===4&&S.ateFish)o=5;
 if(o===5&&S.slept)o=6;
 if(o!==S.obj){S.obj=o;if(o>0)toast('✓ '+t('o')[o-1],2600)}
 if(S.obj===6&&!S.doneShown){S.doneShown=true;setTimeout(()=>toast(t('done'),6000),2600)}
 hud()}

// ---- interaction target
function target(){let best=null,bd=1e9;const R=34;
 for(const n of N){if(n.left<=0)continue;const d=dist(S.px,S.py,n.x,n.y+8);if(d<R&&d<bd){bd=d;best={k:'node',n,label:t(n.type==='crate'?'crate':n.type)}}}
 for(const tr of TREES){if(tr.gone)continue;const d=dist(S.px,S.py,tr.x,tr.y);if(d<38&&d<bd){bd=d;best={k:'tree',tr,label:t('tree')}}}
 for(const s of SPOTS.drink){const d=dist(S.px,S.py,s.x,s.y);if(d<44&&d<bd){bd=d;best={k:'drink',label:t('drink')}}}
 for(const s of SPOTS.fish){const d=dist(S.px,S.py,s.x,s.y);if(d<50&&d<bd){bd=d;best={k:'fish',label:t('fishing')}}}
 for(const f of S.fires){const d=dist(S.px,S.py,f.x,f.y);if(d<40&&d<bd){bd=d;best={k:'cook',label:t('cook')}}}
 for(const f of S.shelters){const d=dist(S.px,S.py,f.x,f.y);if(d<44&&d<bd){bd=d;best={k:'sleep',label:t('sleep')}}}
 for(const p of NPC){const d=dist(S.px,S.py,p.x,p.y);if(d<52&&d<bd){bd=d;best={k:'npc',p,label:t('talk')+' '+t(p.id)}}}
 return best}
function act(){if(!S.started||talking)return;const g=target();if(!g)return;
 if(g.k==='npc'){openTalk(g.p);return}
 if(g.k==='tree'){const tr=g.tr;tr.hp--;tr.sh=0.35;if(tr.hp>0){toast('🪓 '+(3-tr.hp)+'/3',900);return}tr.gone=true;give('wood',4);if(tr.k.indexOf('palm')>=0||tr.k==='tree_banana'){S.inv[tr.k==='tree_banana'?'banana':'coconut']++;hud()}return}
 if(g.k==='drink'){S.thirst=Math.min(100,S.thirst+40);S.drank=true;toast('💧 '+t('drink'));checkObj();return}
 if(g.k==='fish'){if(!S.spear){toast(t('needSpear'));return}if(Math.random()<0.6){give('fish',1)}else toast(t('noFish'));return}
 if(g.k==='cook'){if(S.inv.fish>0){S.inv.fish--;S.inv.cooked++;toast('🔥 '+t('cooked'));hud()}else toast(t('needFire'));return}
 if(g.k==='sleep'){if(!isNight()){toast(t('tooEarly'));return}S.time=0.27;S.day++;S.energy=100;S.slept=true;toast(t('slept'),3200);checkObj();return}
 const n=g.n;n.left--;n.cool=40;
 if(n.type==='crate'){S.crateOpen++;give('rope',1);S.inv.water++;S.inv.stone+=2;S.inv.wood+=3;toast(t('got')+' '+t('rope')+', '+t('water')+', '+t('stone')+', '+t('wood'));checkObj()}
 else if(n.type==='palm')give('coconut',2);
 else if(n.type==='banana'){give('banana',2);S.inv.fiber++}
 else if(n.type==='rock')give('stone',2);
 else if(n.type==='sticks')give('wood',3);
 hud()}
// water flask: drink from inventory water via panel? keep simple: drink with E in eat list handled above
// ---- talk / AI
let talking=null;
function aiCfg(){try{return JSON.parse(localStorage.getItem('i2_ai')||'null')}catch(e){return null}}
function openTalk(p){talking={p,i:0,busy:false};if(p.id==='elder'&&!S.talkedElder){S.talkedElder=true;checkObj()}
 const el=$('talk');el.classList.remove('hidden');renderTalk(SCRIPT[p.id][LANG][0],false)}
function renderTalk(line,off){const p=talking.p,ai=aiCfg();const el=$('talk');
 el.innerHTML=`<img src="${p.img}.png" alt=""><div class="t"><div class="n">${t(p.id)}${ai?' · '+t('aiOn'):''}</div><div class="l" id="tl"></div><div class="o"><button data-q="1">${t('ask1')}</button><button data-q="2">${t('ask2')}</button><button data-q="3">${t('ask3')}</button><button data-q="g">${t('gift')}</button><button data-q="x">${t('bye')}</button></div>${ai?`<div class="f"><input id="ti" placeholder="${t('say')}" maxlength="200"><button id="ts">${t('send')}</button></div>`:''}</div>`;
 $('tl').textContent=line+(off?' '+t('offline'):'');
 el.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>ask(b.dataset.q));
 if(ai){const go=()=>{const v=$('ti').value.trim();if(v)free(v)};$('ts').onclick=go;$('ti').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')go()}}}
const Q={'1':{en:'Where can I find fresh water?',ar:'فين ألاقي مية عذبة؟'},'2':{en:'Do you have any advice for me?',ar:'عندك أي نصيحة ليا؟'},'3':{en:'Tell me about this island.',ar:'احكيلي عن الجزيرة دي.'}};
async function ask(q){if(q==='x'){closeTalk();return}
 if(q==='g'){const p=talking.p;if(talking.gifted){renderTalk(LANG==='ar'?'خدت مني قبل كده. ارجع بعدين.':'You already took from me. Come back later.');return}talking.gifted=true;(GIFT[p.id])();renderTalk(SCRIPT[p.id][LANG][3]);return}
 const ai=aiCfg();const sc=SCRIPT[talking.p.id][LANG];
 if(!ai){talking.i=(q==='1'?1:q==='2'?2:3);renderTalk(sc[talking.i]);return}
 free(Q[q][LANG],sc[q==='1'?1:q==='2'?2:3])}
async function free(text,fb){if(talking.busy)return;talking.busy=true;$('tl').textContent=t('thinking');const p=talking.p;
 const sys=`You are ${PERSONA[p.id]} You are an NPC in a small 2D island survival game. The player is a plane-crash survivor. Reply in ${LANG==='ar'?'Egyptian Arabic (colloquial)':'English'}, in character, at most 2 short sentences, no emojis, no markdown. Facts: fresh water is in the stream west of the clearing; fish are caught with a spear at the pier and must be cooked; build a shelter before night. Player status: day ${S.day}, hunger ${S.hunger|0}/100, thirst ${S.thirst|0}/100.`;
 try{const r=await callAI(sys,text);if(!talking)return;talking.busy=false;renderTalk(r,false)}
 catch(e){if(!talking)return;talking.busy=false;const sc=SCRIPT[p.id][LANG];renderTalk(fb||sc[(Math.random()*sc.length)|0],true)}}
async function callAI(sys,user){const c=aiCfg();const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),15000);
 try{
 if(c.p==='openai'){const r=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+c.k},body:JSON.stringify({model:'gpt-4o-mini',max_tokens:120,messages:[{role:'system',content:sys},{role:'user',content:user}]})});
  const j=await r.json();if(!r.ok)throw 0;return j.choices[0].message.content.trim()}
 if(c.p==='gemini'){const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key='+encodeURIComponent(c.k),{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({systemInstruction:{parts:[{text:sys}]},contents:[{role:'user',parts:[{text:user}]}],generationConfig:{maxOutputTokens:120}})});
  const j=await r.json();if(!r.ok)throw 0;return j.candidates[0].content.parts[0].text.trim()}
 if(c.p==='anthropic'){const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json','x-api-key':c.k,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:'claude-3-5-haiku-latest',max_tokens:120,system:sys,messages:[{role:'user',content:user}]})});
  const j=await r.json();if(!r.ok)throw 0;return j.content[0].text.trim()}
 throw 0}finally{clearTimeout(to)}}
function closeTalk(){talking=null;$('talk').classList.add('hidden')}
function aiPanel(){const p=$('panel'),c=aiCfg()||{p:'openai',k:''};p.classList.remove('hidden');
 p.innerHTML=`<button class="x" id="px">${t('close')}</button><h2>${t('aiSet')}</h2><p class="small">${t('aiTxt')}</p><label class="small">${t('aiProv')}</label><select id="ap"><option value="openai">OpenAI (gpt-4o-mini)</option><option value="gemini">Google Gemini (2.0 flash)</option><option value="anthropic">Anthropic (Claude Haiku)</option></select><label class="small">${t('aiKey')}</label><input id="ak" type="password" autocomplete="off" placeholder="sk-..." value="${c.k?'••••••••':''}"><div style="display:flex;gap:8px;margin-top:8px"><button class="rec" style="background:#f2b134;color:#2a1d05;border:0;border-radius:10px;padding:9px 16px;font-weight:700" id="as">${t('save')}</button><button class="rec" style="border:0;border-radius:10px;padding:9px 16px;color:#fff7e6" id="ac">${t('clear')}</button></div>`;
 $('ap').value=c.p;$('px').onclick=()=>p.classList.add('hidden');
 $('as').onclick=()=>{const k=$('ak').value.trim();if(!k||k.startsWith('•')){if(aiCfg()){const o=aiCfg();o.p=$('ap').value;localStorage.setItem('i2_ai',JSON.stringify(o))}}else localStorage.setItem('i2_ai',JSON.stringify({p:$('ap').value,k}));toast(t('saved'));p.classList.add('hidden')};
 $('ac').onclick=()=>{localStorage.removeItem('i2_ai');toast(t('removed'));p.classList.add('hidden')}}

// ---- HUD
function hud(){$('mh').style.width=S.hunger+'%';$('mt').style.width=S.thirst+'%';$('me').style.width=S.energy+'%';$('mp').style.width=S.hp+'%';
 const hr=S.time*24;const hh=Math.floor(hr),mm=Math.floor((hr-hh)*60/10)*10;
 $('clock').textContent=t('day')+' '+S.day+' · '+String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')+(isNight()?' 🌙':' ☀');
 const o=t('o');$('obj').innerHTML=S.obj>=6?'<b>✓</b> '+t('done'):'<b>'+t('obj')+'</b><br>'+(S.obj+1)+'. '+o[S.obj];
 $('bAI').textContent=aiCfg()?'AI ●':'AI';$('bLang').textContent=LANG==='ar'?'EN':'AR'}
function applyLang(){$('ih').textContent=t('hunger');$('it').textContent=t('thirst');$('ie').textContent=t('energy');$('ip').textContent=t('hp');document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ar'?'rtl':'ltr';localStorage.setItem('i2_lang',LANG);
 $('tTitle').textContent=t('title');$('tSub').textContent=t('sub');$('bStart').textContent=t('start');$('tHint').textContent=t('hint');hud();panel();if(talking)renderTalk(SCRIPT[talking.p.id][LANG][0])}

// ---- input
const keys={};let joy={x:0,y:0};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.key.toLowerCase();keys[k]=true;
 if(k==='e'||k===' '){e.preventDefault();act()}
 if(k==='c'||k==='i'){const p=$('panel');if(p.classList.contains('hidden')){panel(true)}else p.classList.add('hidden')}
 if(k==='escape'){closeTalk();$('panel').classList.add('hidden')}});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
if('ontouchstart' in window||navigator.maxTouchPoints>0)document.body.classList.add('touch');
const J=$('joy'),K=$('knob');let jid=null;
function jset(e){const r=J.getBoundingClientRect(),cxx=r.left+r.width/2,cyy=r.top+r.height/2;let dx=e.clientX-cxx,dy=e.clientY-cyy;const m=Math.hypot(dx,dy),max=r.width/2-10;if(m>max){dx*=max/m;dy*=max/m}K.style.left=(41+dx)+'px';K.style.top=(41+dy)+'px';joy.x=dx/max;joy.y=dy/max}
J.addEventListener('pointerdown',e=>{jid=e.pointerId;J.setPointerCapture(jid);jset(e);e.preventDefault()});
J.addEventListener('pointermove',e=>{if(e.pointerId===jid)jset(e)});
const jend=e=>{if(e.pointerId===jid){jid=null;joy.x=joy.y=0;K.style.left='41px';K.style.top='41px'}};
J.addEventListener('pointerup',jend);J.addEventListener('pointercancel',jend);
$('bAct').addEventListener('pointerdown',e=>{e.preventDefault();act()});
$('bPack').onclick=()=>{const p=$('panel');if(p.classList.contains('hidden'))panel(true);else p.classList.add('hidden')};
$('bAI').onclick=aiPanel;
$('bLang').onclick=()=>{LANG=LANG==='ar'?'en':'ar';applyLang()};
$('bStart').onclick=()=>{$('title').classList.add('hidden');S.started=true;checkObj()};

// ---- sizing
let W,H,DPR,Z;
function resize(){DPR=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;Z=Math.max(W/620,H/360,Math.min(W/WU,H/HU)*1.0);Z=Math.max(Z,Math.max(W/WU,H/HU))}
addEventListener('resize',resize);

// ---- update/draw
let last=0;
function update(dt){for(const t of TREES)if(t.sh>0)t.sh=Math.max(0,t.sh-dt);if(!S.started||talking||!$('panel').classList.contains('hidden')&&false){}
 if(S.started){
  let dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x,dy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+joy.y;
  const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}
  if(talking){dx=dy=0}
  const sp=(S.energy<8?34:62)*(isNight()?0.95:1);S.mv=m>0.15;
  if(S.mv){if(Math.abs(dx)>Math.abs(dy))S.dir=dx>0?'right':'left';else S.dir=dy>0?'down':'up';
   let nx=S.px+dx*sp*dt,ny=S.py+dy*sp*dt;
   const ok=(x,y)=>walkable(x,y)&&walkable(x-2,y)&&walkable(x+2,y)&&!treeHit(x,y);
   const step=Math.hypot(nx-S.px,ny-S.py);let moved=false;
   if(ok(nx,ny)){S.px=nx;S.py=ny;moved=true}
   else{
    if(ok(nx,S.py)){S.px=nx;moved=true}
    if(ok(S.px,ny)){S.py=ny;moved=true}
    if(!moved){const a0=Math.atan2(dy,dx);for(const da of [0.5,-0.5,1,-1,1.4,-1.4]){const a=a0+da,tx=S.px+Math.cos(a)*step*0.8,ty=S.py+Math.sin(a)*step*0.8;if(ok(tx,ty)){S.px=tx;S.py=ty;moved=true;break}}}
   }
   S.ph+=dt*(moved?9:2)}
  // time & survival
  S.time=(S.time+dt/DAY_LEN)%1;
  const night=isNight();
  S.hunger=Math.max(0,S.hunger-dt*0.2);S.thirst=Math.max(0,S.thirst-dt*0.28);S.energy=Math.max(0,S.energy-dt*(night?0.2:0.08));
  if(S.hunger<=0||S.thirst<=0)S.hp=Math.max(0,S.hp-dt*2.5);else if(S.hunger>40&&S.thirst>40)S.hp=Math.min(100,S.hp+dt*0.8);
  if(S.hp<=0){S.px=150;S.py=470;S.hunger=S.thirst=S.energy=S.hp=60;toast(t('collapsed'),3500)}
  for(const n of N){if(n.left<=0&&(n.cool-=dt)<=0){n.left=n.type==='crate'?0:3;if(n.type==='crate')n.left=0}}
  for(const n of N){if(n.type!=='crate'&&n.left<=0&&n.cool<=0)n.left=3}
  hudT-=dt;if(hudT<0){hudT=0.4;hud()}
  const g=target();const pe=$('prompt');if(g&&!talking){pe.textContent=(document.body.classList.contains('touch')?'':'[E] ')+g.label;pe.classList.add('on')}else pe.classList.remove('on')
 }}
let hudT=0;
const WALKM={down:[145,305,81],left:[168,300,88],right:[190,301,95],up:[145,300,86]};
const SPR={palm:[0.17],rock:[0.12],sticks:[0.1],crate:[0.1],fire:[0.1],shelter:[0.13],rack:[0.1],banana:[0.15]};
function spr(name,x,y,s){const i=IM[name];if(!i)return;const w=i.width*s,h=i.height*s;cx.drawImage(i,x-w/2,y-h,w,h)}
function draw(ts){
 cx.setTransform(DPR,0,0,DPR,0,0);cx.fillStyle='#0b3a44';cx.fillRect(0,0,W,H);
 const vw=W/Z,vh=H/Z;let camx=S.px-vw/2,camy=S.py-vh/2-10;camx=Math.max(0,Math.min(WU-vw,camx));camy=Math.max(0,Math.min(HU-vh,camy));
 if(vw>=WU)camx=(WU-vw)/2;if(vh>=HU)camy=(HU-vh)/2;
 cx.setTransform(DPR*Z,0,0,DPR*Z,-camx*DPR*Z,-camy*DPR*Z);cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';
 if(IM.map)cx.drawImage(IM.map,0,0,WU,HU);
 // y-sorted objects
 const list=[];
 for(const tr of TREES){const m=TMETA[tr.k],sm=TMETA[tr.st],sc=0.2;if(tr.gone){const si=IM[tr.st];if(si)list.push({y:tr.y,f:()=>{const k=0.2;cx.drawImage(si,tr.x-sm[2]*k,tr.y-sm[1]*k+2,sm[0]*k,sm[1]*k)}});continue}
  const im=IM[tr.k];if(!im)continue;list.push({y:tr.y,f:()=>{cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(tr.x,tr.y,11,4,0,0,7);cx.fill();const sw=tr.sh>0?Math.sin(tr.sh*60)*tr.sh*5:0;cx.save();cx.translate(tr.x,tr.y);cx.rotate(sw*0.02);cx.drawImage(im,-m[2]*sc,-m[1]*sc,m[0]*sc,m[1]*sc);cx.restore()}})}
 for(const n of N){if(n.left>0)list.push({y:n.y,f:()=>{const type=n.type==='crate'?'crate':n.type;spr('p_'+type,n.x,n.y,SPR[type][0])}})}
 for(const f of S.fires)list.push({y:f.y,f:()=>{spr('p_fire',f.x,f.y+4,0.07);const fl=0.5+0.5*Math.sin(ts/90+f.x);}});
 for(const f of S.shelters)list.push({y:f.y,f:()=>spr('p_shelter',f.x,f.y,0.1)});
 for(const p of NPC)list.push({y:p.y,f:()=>{const i=IM[p.img];if(!i)return;const h=32,w=i.width*h/i.height;cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(p.x,p.y,10,4,0,0,7);cx.fill();cx.drawImage(i,p.x-w/2,p.y-h+2+Math.sin(ts/700+p.x)*0.5,w,h)}});
 list.push({y:S.py,f:()=>{const i=IM['hero_'+S.dir];if(!i)return;const h=32,w=i.width*h/i.height;
   cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.ellipse(S.px,S.py,9,3.5,0,0,7);cx.fill();
   const wk=IM['walk_'+S.dir],M=WALKM[S.dir];
   if(S.mv&&wk&&M){const fi=Math.floor(((S.ph%(Math.PI*2))+Math.PI*2)%(Math.PI*2)/(Math.PI*2)*6)%6,k=h/300;
    cx.drawImage(wk,fi*M[0],0,M[0],M[1],S.px-M[2]*k,S.py+1-M[1]*k,M[0]*k,M[1]*k)}
   else{const bob=Math.sin(ts/600)*0.4;cx.drawImage(i,S.px-w/2,S.py+1-h-bob,w,h)}}});
 list.sort((a,b)=>a.y-b.y);list.forEach(o=>o.f());
 if(IM.canopy)cx.drawImage(IM.canopy,0,0,WU,HU);
 // night overlay
 const nn=nightness();
 if(nn>0.01){cx.setTransform(1,0,0,1,0,0);const oc=draw.oc||(draw.oc=document.createElement('canvas'));if(oc.width!==cv.width||oc.height!==cv.height){oc.width=cv.width;oc.height=cv.height}
  const o=oc.getContext('2d');o.setTransform(1,0,0,1,0,0);o.globalCompositeOperation='source-over';o.clearRect(0,0,oc.width,oc.height);o.fillStyle=`rgba(8,16,48,${nn})`;o.fillRect(0,0,oc.width,oc.height);
  o.globalCompositeOperation='destination-out';
  const hole=(x,y,r,a)=>{const sx=(x-camx)*DPR*Z,sy=(y-camy)*DPR*Z,rr=r*DPR*Z;const g=o.createRadialGradient(sx,sy,rr*0.1,sx,sy,rr);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=g;o.beginPath();o.arc(sx,sy,rr,0,7);o.fill()};
  hole(S.px,S.py-18,60,0.5);for(const f of S.fires)hole(f.x,f.y-8,120,0.95+Math.sin(ts/120)*0.03);
  cx.drawImage(oc,0,0)}
 else if(nn<=0.01){/* golden hour tint */cx.setTransform(1,0,0,1,0,0);const g=cx.createLinearGradient(0,0,0,cv.height);g.addColorStop(0,'rgba(255,190,90,0.06)');g.addColorStop(1,'rgba(255,120,60,0.05)');cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height)}
}
function loop(ts){const dt=Math.min(0.05,(ts-last)/1000||0);last=ts;update(dt);draw(ts);requestAnimationFrame(loop)}

// ---- boot
Promise.all(files.map(load)).then(()=>{
 const mi=IM.mask;maskW=mi.width;maskH=mi.height;const c=document.createElement('canvas');c.width=maskW;c.height=maskH;const x=c.getContext('2d');x.drawImage(mi,0,0);mask=x.getImageData(0,0,maskW,maskH).data;
 if(!walkable(S.px,S.py)){let best=null,bd=1e9;for(let yy=0;yy<maskH;yy+=3)for(let xx=0;xx<maskW;xx+=3)if(walkable(xx,yy)){const d=Math.hypot(xx-S.px,yy-S.py);if(d<bd){bd=d;best=[xx,yy]}}if(best){S.px=best[0];S.py=best[1]}}
 resize();applyLang();hud();requestAnimationFrame(loop);addEventListener('blur',()=>{for(const k in keys)keys[k]=false;joy.x=joy.y=0});
 const m=location.hash.match(/demo=(\d+),(\d+),([\d.]+)(?:,(\w+))?/);if(m){$('title').classList.add('hidden');S.started=true;S.px=+m[1];S.py=+m[2];S.time=+m[3];if(m[4])S.dir=m[4];S.inv.wood=6;S.inv.stone=3;S.inv.fiber=4;S.inv.banana=2}});
window.__g={TREES,S,N,NPC,craft,act,walkable,SPOTS,setT:v=>{S.time=v},start:()=>$('bStart').click(),talk:i=>openTalk(NPC[i]),panel:()=>panel(true),aiPanel,keys,joy};
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
