/* الفصل الثاني — الصف الأول — الدرس 1.3: استكشاف الأخطاء — سلسلة «خُطوة» الحلقة 3
   تعمل على محرّك story2.html دون تعديله: story2.html?d=f2-1-3 */
(function(){
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const T=()=>still?0:performance.now()/1000;
const NAVY='#1d2b57', GOLD='#ffb627';
function shape(c,f,s,w){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||3;c.lineJoin='round';c.lineCap='round';c.stroke()}}
function box(c,x,y,w,h,r,f,s,sw){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);shape(c,f,s,sw)}
function oval(c,x,y,rx,ry,f,s,w){c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);shape(c,f,s,w)}
function path(c,p,f,s,w,open){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));if(!open)c.closePath();shape(c,f,s,w)}
function gear(c,x,y,r,f,a){c.save();c.translate(x,y);c.rotate(a||0);c.beginPath();for(let i=0;i<32;i++){const q=Math.floor(i/2)%2?r:r*.78,t=i*Math.PI/16;c.lineTo(q*Math.cos(t),q*Math.sin(t))}c.closePath();shape(c,f,'#b97800',Math.max(1.5,r*.07));oval(c,0,0,r*.32,r*.32,'#fff','#b97800',Math.max(1.5,r*.07));c.restore()}
/* الروبوت خُطوة: (x,y) موضع قدميه. mood: happy/shock/sleep/think — feet: none/sock/both/over/cap */
function bot(c,x,y,k,o){o=o||{};const t=T(),b=o.calm?0:Math.sin(t*2.4)*3;
 c.save();c.translate(x,y);c.scale(k,k);if(o.rot)c.rotate(o.rot);
 if(!o.noShadow)oval(c,0,4,62,9,'rgba(20,35,70,.18)');
 [-24,24].forEach(q=>{box(c,q-11,-46,22,36,8,'#dfe6f3',NAVY,3);
  const f=o.feet||'none';
  if(f==='none')box(c,q-17,-16,34,17,8,'#fff',NAVY,3);
  if(f==='sock'||f==='both'){box(c,q-13,-36,26,26,6,'#ff6f91',NAVY,3);box(c,q-13,-28,26,6,0,'#fff')}
  if(f==='sock')box(c,q-17,-16,34,17,8,'#ff6f91',NAVY,3);
  if(f==='both'||f==='over'){box(c,q-20,-18,40,20,9,'#3b4a7d',NAVY,3);box(c,q-20,-4,40,6,3,'#fff',NAVY,2)}
  if(f==='over'){box(c,q-24,-40,48,38,14,'rgba(255,111,145,.93)',NAVY,3);box(c,q-23,-30,46,7,0,'#fff');box(c,q-23,-17,46,6,0,'#fff')}
  if(f==='cap'){if(q<0)box(c,q-17,-16,34,17,8,'#fff',NAVY,3);else kumma(c,q,-6,46)}});
 c.translate(0,b);
 const arm=(s,a)=>{c.save();c.translate(s*42,-98);c.rotate(s*-a);box(c,-9,-4,18,46,9,'#fff',NAVY,3);oval(c,0,50,13,13,NAVY);if(o.hand)o.hand(c,s);c.restore()};
 arm(-1,o.armL==null?.35:o.armL);arm(1,o.armR==null?.35:o.armR);
 let g=c.createLinearGradient(0,-120,0,-36);g.addColorStop(0,'#fff');g.addColorStop(1,'#d9e2f2');box(c,-42,-118,84,82,26,g,NAVY,3.5);
 if(o.back)box(c,-20,-100,40,44,10,GOLD,NAVY,3);else gear(c,0,-76,17,GOLD,o.calm?0:t*.6);
 c.save();c.translate(0,-160);c.rotate(o.tilt||0);
 c.beginPath();c.moveTo(0,-44);c.lineTo(0,-62);shape(c,null,NAVY,5);oval(c,0,-68,10,10,GOLD,NAVY,3);
 [-1,1].forEach(s=>box(c,s*66-9,-20,18,40,8,GOLD,NAVY,3));
 g=c.createLinearGradient(0,-48,0,48);g.addColorStop(0,'#fff');g.addColorStop(1,'#dbe4f4');box(c,-66,-48,132,96,42,g,NAVY,3.5);
 if(o.back){[-12,0,12].forEach(q=>box(c,-26,q-3,52,6,3,'#a9b8d6'))}else{box(c,-50,-31,100,64,28,'#0e1738');
 const m=o.mood||'happy',e='#59dcff',bl=m!=='sleep'&&(t%3.6)<.13&&!still;
 [-23,23].forEach(q=>{c.beginPath();
  if(m==='sleep'||bl){c.moveTo(q-9,-6);c.lineTo(q+9,-6);shape(c,null,e,5)}
  else if(m==='shock')oval(c,q,-6,10,12,e);
  else if(m==='think'){oval(c,q,-6,8,8,e)}
  else{c.arc(q,0,10,Math.PI*1.08,Math.PI*1.92);shape(c,null,e,5)}});
 c.beginPath();if(m==='shock')oval(c,0,18,7,8,'#ff8fa9');else if(m==='think'){c.moveTo(-8,18);c.lineTo(9,15);shape(c,null,e,4)}else if(m==='sleep'){oval(c,0,17,4,4,e)}else{c.arc(0,8,13,.25*Math.PI,.75*Math.PI);shape(c,null,e,4.5)}
 }if(o.head)o.head(c);c.restore();c.restore()}
function kumma(c,x,y,w){const h=w*.5;box(c,x-w/2,y-h,w,h,[w*.18,w*.18,4,4],'#fff',NAVY,2.5);for(let i=0;i<5;i++){const q=x-w/2+w*(i+.5)/5;path(c,[[q,y-h*.75],[q+w*.07,y-h*.45],[q,y-h*.15],[q-w*.07,y-h*.45]],i%2?GOLD:'#3a6fd8')}}
function say(c,t,x,y,dir,sz){sz=sz||21;c.save();c.font='800 '+sz+'px Tajawal,Tahoma,Arial,sans-serif';c.direction='rtl';const L=String(t).split('\n'),w=Math.max(...L.map(q=>c.measureText(q).width))+38,h=L.length*sz*1.45+20;
 c.shadowColor='rgba(20,35,70,.16)';c.shadowBlur=12;c.shadowOffsetY=4;box(c,x-w/2,y-h/2,w,h,18,'#fff');c.shadowColor='transparent';
 const s=dir||1;path(c,[[x+s*(w/2-46),y+h/2-2],[x+s*(w/2-8),y+h/2+20],[x+s*(w/2-22),y+h/2-2]],'#fff');
 c.fillStyle=NAVY;c.textAlign='center';c.textBaseline='middle';L.forEach((q,i)=>c.fillText(q,x,y+(i-(L.length-1)/2)*sz*1.45+2));c.restore()}
function room(c,a,b,f){const g=c.createLinearGradient(0,0,0,360);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,720,480);c.fillStyle=f;c.fillRect(0,372,720,108);c.fillStyle='rgba(255,255,255,.55)';c.fillRect(0,366,720,8)}
function win(c,x,y,w,h,night){box(c,x-8,y-8,w+16,h+16,[70,70,8,8],'#fff');c.save();c.beginPath();c.roundRect?c.roundRect(x,y,w,h,[62,62,2,2]):c.rect(x,y,w,h);c.clip();const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,night?'#1f2b66':'#7fd0f7');g.addColorStop(1,night?'#5b62b5':'#fdeecb');c.fillStyle=g;c.fillRect(x,y,w,h);oval(c,x+w*.7,y+h*.4,15,15,night?'#fff6cf':'#ffd257');if(night)[[.2,.35],[.35,.2],[.25,.6]].forEach(q=>oval(c,x+w*q[0],y+h*q[1],2.5,2.5,'#fff'));path(c,[[x-5,y+h],[x+w*.3,y+h*.55],[x+w*.55,y+h*.8],[x+w*.8,y+h*.62],[x+w+5,y+h]],'#c99b6d');c.restore();c.fillStyle='#fff';c.fillRect(x+w/2-3,y,6,h)}
function stars(c,n){for(let i=0;i<n;i++){const x=(i*97+31)%700+10,y=((i*61+20)%470+(still?0:T()*34*(1+i%3*.4)))%480;c.save();c.translate(x,y);c.rotate(i+T());box(c,-5,-3,10,6,1,['#ff6f91',GOLD,'#4cc38a','#59b7ff','#a77bff'][i%5]);c.restore()}}

/* زمن اختيار الإجابة: ليمشي خُطوة مربعًا مربعًا */
const mem={};function since(k,v){if(!mem[k]||mem[k].v!==v)mem[k]={v,t:T()};return still||v==null?99:T()-mem[k].t}
function walk(p,e,sp){sp=sp||.42;const n=p.length-1,k=Math.min(n,e/sp),i=Math.min(n-1,Math.floor(k)),f=k-i;if(n<1)return{x:p[0][0],y:p[0][1],done:true};const a=p[i],b=p[i+1],q=f*f*(3-2*f);return{x:a[0]+(b[0]-a[0])*q,y:a[1]+(b[1]-a[1])*q-Math.sin(Math.PI*f)*7,done:k>=n,dx:b[0]-a[0],dy:b[1]-a[1]}}
function cells(c,p,z,o){o=o||{};p.forEach((q,i)=>{box(c,q[0]-z/2,q[1]-z/2+3,z,z,10,'rgba(20,35,70,.14)');box(c,q[0]-z/2,q[1]-z/2,z,z,10,o.hi&&o.hi(i)?'#ffe9a8':'#fffdf6','#c9bfae',2.5)})}
function num(c,t,x,y,z,col){c.save();c.font='800 '+(z||18)+'px Tajawal,Tahoma,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=col||'#b3a78f';c.fillText(String(t).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),x,y+1);c.restore()}
/* رموز الأوامر: f أمام، b خلف، l يسار، r يمين، p تشغيل، d حذف، h رئيسية، s إعادة */
function icon(c,k,x,y,z,up,col){c.save();c.translate(x,y);c.scale(z/40,z/40);const w=col||'#fff';if((k==='f'||k==='b')&&up)c.rotate(-Math.PI/2);if(k==='b')c.scale(-1,1);if(k==='l')c.scale(-1,1);
 if(k==='f'||k==='b'){path(c,[[-13,0],[8,0]],null,w,7,true);path(c,[[2,-10],[13,0],[2,10]],null,w,7,true)}
 if(k==='l'||k==='r'){c.beginPath();c.moveTo(-9,14);c.lineTo(-9,2);c.quadraticCurveTo(-9,-7,0,-7);c.lineTo(9,-7);shape(c,null,w,6.5);path(c,[[4,-15],[13,-7],[4,1]],null,w,6.5,true)}
 if(k==='p')path(c,[[-8,-13],[14,0],[-8,13]],w,w,3);
 if(k==='d'){path(c,[[-15,0],[-5,-12],[15,-12],[15,12],[-5,12]],w,w,3);path(c,[[0,-5],[9,5]],null,'#e8574b',4,true);path(c,[[9,-5],[0,5]],null,'#e8574b',4,true)}
 if(k==='h'){path(c,[[-15,0],[0,-14],[15,0]],w,w,3);box(c,-10,0,20,14,2,w)}
 if(k==='s'){c.beginPath();c.arc(0,0,11,.3,5.2);shape(c,null,w,6);path(c,[[1,-17],[10,-9],[-1,-3]],w,w,2)}
 c.restore()}
const CC={f:'#2f86d6',b:'#7b61c9',l:'#f08a24',r:'#1fa08a',p:'#2fa84f',d:'#e8574b',h:'#8d97c9',s:'#8d97c9'};
/* شريط الأوامر من اليمين إلى اليسار مع أرقام */
function strip(c,a,x,y,o){o=o||{};const z=o.z||52,g=z+10,w=a.length*g+16;box(c,x-w/2,y-z/2-12,w,z+24,18,'rgba(255,255,255,.93)',NAVY,3);a.forEach((k,i)=>{const X=x+w/2-8-g/2-i*g;box(c,X-z/2,y-z/2,z,z,12,k==='?'?'#eef1f8':CC[k],o.bad===i?'#e8574b':o.good===i?'#1c7a3c':'rgba(0,0,0,.15)',o.bad===i||o.good===i?6:2);if(k==='?')num(c,'؟',X,y,z*.55,'#8d97c9');else icon(c,k,X,y,z*.72,o.up);oval(c,X+z/2-4,y-z/2+2,12,12,NAVY);num(c,i+1,X+z/2-4,y-z/2+2,15,'#fff')})}
function mini(c,w,o){bot(c,w.x,w.y+18,o.k||.5,o)}
function tag(c,t,x,y,z){z=z||18;c.save();c.font='800 '+z+'px Tajawal,Tahoma,Arial,sans-serif';const w=c.measureText(t).width+24;c.restore();box(c,x-w/2,y-z*.9,w,z*1.8,z*.9,'#fff',NAVY,2.5);c.save();c.direction='rtl';num(c,t,x,y,z,NAVY);c.restore()}
function grass(c){c.fillStyle='#8fd06a';c.fillRect(0,0,720,480);for(let i=0;i<60;i++)oval(c,(i*137)%720,(i*89)%480,3,2,'#7abf57')}
function tree(c,x,y){oval(c,x,y+14,22,7,'rgba(0,0,0,.12)');box(c,x-4,y-4,8,18,2,'#8f5a34');oval(c,x,y-16,21,21,'#3f9b46');oval(c,x-7,y-21,7,7,'#64bd5f')}
function fort(c,x,y,w,t,col){const h=w*.5;box(c,x-w/2,y-h,w,h,5,col||'#f7e2bd',NAVY,3);const n=5;for(let i=0;i<n;i++)box(c,x-w/2+3+i*(w-6)/n+2,y-h-10,(w-6)/n-5,12,2,col||'#f7e2bd',NAVY,2.5);box(c,x-13,y-32,26,32,[13,13,0,0],'#b9794a',NAVY,3);if(t){c.save();c.direction='rtl';num(c,t,x,y-h+14,16,NAVY);c.restore()}}
function finale(c,H,n,name){const g=c.createLinearGradient(0,0,0,480);g.addColorStop(0,'#7fd0f7');g.addColorStop(1,'#fff3cf');c.fillStyle=g;c.fillRect(0,0,720,480);for(let i=0;i<12;i++){const a=i*Math.PI/6+T()*.08;path(c,[[360,230],[360+620*Math.cos(a),230+620*Math.sin(a)],[360+620*Math.cos(a+.24),230+620*Math.sin(a+.24)]],'rgba(255,255,255,.28)')}c.fillStyle='#e8c79a';c.fillRect(0,410,720,70);stars(c,34);bot(c,360,436,1.28,{armL:2.5,armR:2.5});gear(c,360,88,38,GOLD,T()*.5);H.text(name,360,28,24,NAVY);for(let i=0;i<4;i++)gear(c,435-i*50,462,16,i<n?GOLD:'#dcd6c8',n>3?T()*(i%2?1:-1):0);H.kid('boy',500,180,190);H.kid('girl',56,180,190)}
const pick=(v,ok)=>v==null?null:v===ok;

const ROW=i=>[95+88*i,350],R=(a,b)=>{const o=[];for(let i=a;a<=b?i<=b:i>=b;i+=a<=b?1:-1)o.push(ROW(i));return o};
function glass(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);path(c,[[18,18],[44,44]],null,'#8f5a34',12,true);oval(c,0,0,26,26,'rgba(190,232,255,.55)',GOLD,7);path(c,[[-12,-4],[-4,-12]],null,'#fff',5,true);c.restore()}
const lens=(d,q)=>{if(q===1){d.save();d.translate(4,62);d.rotate(Math.PI);glass(d,0,34,.62);d.restore()}};
const Q={
 0(c,s,H){room(c,'#d9d4f7','#f4f1ff','#b9a27f');win(c,56,60,120,140,true);bot(c,360,440,1.4,{mood:'think',armL:.4,armR:2.2,head:d=>{path(d,[[-74,-34],[74,-34],[58,-46],[-58,-46]],'#b9794a',NAVY,3);box(d,-48,-80,96,38,[18,18,2,2],'#c98d55',NAVY,3);box(d,-48,-52,96,10,0,NAVY)}});glass(c,512,200,1.7);for(let i=0;i<5;i++)oval(c,190+i*20,458-(i%2)*12,8,5,'rgba(29,43,87,.35)');H.kid('boy',560,280,160);H.kid('girl',34,270,170);say(c,'سأجد الخطأ مهما اختبأ!',250,34,1,22)},
 1(c,s,H){grass(c);[[60,430],[250,440],[480,440],[650,430]].forEach(q=>tree(c,q[0],q[1]));const X=360,Y=290,A=[[X,Y+148],[X,Y+74],[X,Y]],L=[1,2].map(i=>[X-90*i,Y]),D=[1,2].map(i=>[X+90*i,Y]);fort(c,112,Y-42,130,'المكتبة','#dfe8ff');H.emoji('📚',74,Y-6,36);fort(c,608,Y-42,130,'المقصف','#ffe0d6');H.emoji('🥪',648,Y-6,36);cells(c,A.concat(L,D),70);
  const v=s.e,ok=pick(v,'3'),w=walk(ok?[...A,...L]:v?[...A,...D]:[D[1]],since('e',v),.4);strip(c,['f','f',ok?'l':'r','f','f'],360,62,{z:54,up:true,good:ok?2:null,bad:v&&!ok?+v-1:null});
  mini(c,w,{mood:ok?'happy':w.done?'shock':'happy',armL:ok&&w.done?2.4:.35,armR:ok&&w.done?2.4:.35});say(c,ok?(w.done?'وصلتُ إلى المكتبة!':'أجرّب من جديد…'):w.done?'المقصف مرة أخرى؟':'أمشي كما في البطاقة…',w.x>360?430:290,150,w.x>360?1:-1,18)},
 2(c,s,H){room(c,'#cfeefa','#f2fbff','#a9d18a');win(c,70,60,110,120);const v=s.f,ok=pick(v,'water'),e=since('f',v),g=ok?Math.min(1,e/1.6):0;
  bot(c,560,440,1.15,{mood:v==null?'think':ok?'happy':'shock',armL:ok?2.2:v==='sing'?1.6:.5,armR:v==='sing'?1.6:.4});
  path(c,[[285,360],[435,360],[415,450],[305,450]],'#d9794a',NAVY,3.5);box(c,275,342,170,26,8,'#e98f5f',NAVY,3.5);oval(c,360,346,72,8,'#6b4226');
  if(ok){const h=30+150*g;path(c,[[360,344],[360,344-h]],null,'#3f9b46',9,true);[[-1,.45],[1,.62]].forEach(q=>{c.save();c.translate(360,344-h*q[1]);c.rotate(q[0]*-.5);oval(c,q[0]*24*g,0,24*g,10*g,'#63c25c','#2f8a3b',2);c.restore()});for(let i=0;i<8;i++)oval(c,360+Math.cos(i*.785)*26*g,344-h+Math.sin(i*.785)*26*g,15*g,15*g,'#ff6f91','#c23d62',2);oval(c,360,344-h,17*g,17*g,'#ffd34d','#b97800',2);for(let i=0;i<8;i++)if(e<2.4)oval(c,300+i*7,230+((i*23+T()*140)%110),3,6,'#4fb8f0');if(e<2.4||still)H.emoji('💧',300,214,36)}
  else{c.beginPath();c.moveTo(360,344);c.quadraticCurveTo(362,310,388,318);shape(c,null,'#a08a4a',7);oval(c,392,324,9,6,'#c9b06a','#8f7a3a',2);if(v==='seeds')for(let i=0;i<14;i++)oval(c,300+(i*37)%120,336-(i*7)%16,5,4,'#4a2f1b');if(v==='sing')['🎵','🎶','🎵'].forEach((m,i)=>H.emoji(m,420-i*44,230+Math.sin(T()*3+i)*10,34))}
  [['تربة','#8f5a34'],['بذور','#4a2f1b'],[ok?'ماء':'؟',ok?'#2f86d6':'#e8574b'],['شمس','#e8a91f']].forEach((q,i)=>{const X=585-i*118;box(c,X-50,24,100,48,14,'#fff',q[1],4);H.text(q[0],X,49,22,q[1]);if(i<3)H.text('←',X-59,49,20,NAVY)});
  H.kid('girl',30,290,150);say(c,v==null?'لماذا لم تنمُ؟':ok?'كانت عطشى!':v==='sing'?'لم يعجبها صوتي!':'بذور كثيرة… ولا زهرة',470,140,1,19)},
 3(c,s,H){grass(c);[[40,90],[200,80],[330,100],[250,440],[430,445]].forEach(q=>tree(c,q[0],q[1]));box(c,ROW(5)[0]-46,196,92,110,[46,46,4,4],'#ffd9e4',NAVY,3);H.emoji('🌷',ROW(5)[0]-20,270,40);H.emoji('🌻',ROW(5)[0]+20,262,40);tag(c,'الحديقة',ROW(5)[0]-4,176,17);
  const P=R(0,5);cells(c,P,78);for(let i=1;i<6;i++)num(c,i,P[i][0]+26,P[i][1]+26,16);const v=s.m,ok=pick(v,'add'),w=walk(v==='add'?R(0,5):v==='back'?R(0,4).concat([ROW(3)]):v==='del'?R(0,3):[ROW(4)],since('m',v),.4);
  strip(c,v==='add'?['f','f','f','f','f']:v==='back'?['f','f','f','f','b']:v==='del'?['f','f','f']:['f','f','f','f'],300,436,{z:46,good:ok?4:null,bad:v==='back'?4:null});
  mini(c,w,{k:.54,mood:ok?'happy':v==null?'think':w.done?'shock':'happy',armL:ok&&w.done?2.4:.35,armR:ok&&w.done?2.4:.35});say(c,v==null?'توقّفتُ قبل الباب!':!w.done?'خطوة… خطوة…':ok?'وصلتُ إلى الحديقة!':v==='back'?'ابتعدتُ أكثر!':'صرتُ أبعد!',Math.max(140,Math.min(400,w.x-110)),w.y-168,1,19)},
 4(c,s,H){room(c,'#ffe9d2','#fff5e6','#d9b38a');const v=s.g,ok=pick(v,'d');bot(c,575,440,1.15,{mood:v==null?'shock':ok?'happy':'think',armL:ok?2.3:.4,armR:.4,hand:ok?null:lens});
  box(c,60,70,400,232,24,'#22305f',NAVY,4);box(c,76,86,368,200,16,'#eaf4ff');for(let i=0;i<4;i++){const X=395-i*88;if(i<3){box(c,X-30,104,60,60,12,CC.f,'rgba(0,0,0,.15)',2);icon(c,'f',X,134,42)}else{c.save();c.setLineDash([7,6]);box(c,X-30,104,60,60,12,null,'#e8574b',4);c.restore();H.text('؟',X,136,34,'#e8574b')}}
  ['p','s','d'].forEach((k,i)=>{const X=370-i*110;box(c,X-38,196,76,70,16,CC[k],v===k?(ok?'#1c7a3c':'#e8574b'):'rgba(0,0,0,.15)',v===k?8:2);icon(c,k,X,231,46);if(v===k&&ok)glass(c,X+40,262,.8)});
  H.kid('boy',30,316,140);say(c,v==null?'كان هنا أربعة أوامر!':ok?'وجدتُ السبب!':v==='p'?'هذا يشغّل الأوامر فقط':'هذا يعيدني إلى البداية',330,356,-1,20)},
 5(c,s,H){room(c,'#dff3e4','#f5fbf3','#c9b08a');win(c,70,56,110,120);const v=s.r,ok=pick(v,'fix'),a=T();oval(c,430,440,170,22,'#b5dfc1');
  if(v==='same')for(let i=0;i<22;i++){const q=i*.2856;oval(c,430+Math.cos(q)*140,440+Math.sin(q)*17,5,3,'#7a6a4a')}
  const x=v==='same'?430+Math.sin(a*2)*60:430;bot(c,x,440,1.35,{mood:v==null?'think':ok?'happy':'shock',tilt:v==='same'?Math.sin(a*5)*.14:0,armL:ok?.5:.35,armR:ok?2.2:.35});if(ok)glass(c,566,214,1.4);
  if(v==='same')[0,1,2].forEach(i=>H.emoji('💫',x+Math.cos(a*2+i*2.1)*88,96+Math.sin(a*2+i*2.1)*14,30));if(v==='quit'){oval(c,400,84,40,24,'#8d97a8');oval(c,440,72,46,30,'#8d97a8');oval(c,480,86,38,22,'#8d97a8');for(let i=0;i<7;i++)oval(c,384+i*18,112+((i*17+a*80)%46),2.5,6,'#4fb8f0')}
  if(ok)[[300,180],[590,120],[310,300]].forEach((q,i)=>H.emoji('✨',q[0],q[1]+Math.sin(a*3+i)*4,30));H.kid('girl',30,290,150);say(c,v==null?'أخطأتُ… ماذا أفعل؟':ok?'خطأ صغير وصحّحته!':v==='same'?'نفس الطريق… نفس الخطأ':'لن تنتهي المهمة هكذا',v==='same'?570:v?200:205,v==='same'?40:215,v==='same'?-1:1,v==='same'?19:18)},
 6(c,s,H){finale(c,H,3,'تُرس المحقّق')}
};
const story={lesson:'الصف الأول · الفصل الثاني · الدرس ١.٣',topic:'استكشاف الأخطاء · خُطوة، الحلقة ٣',file:'turs-almuhaqqiq',back:'https://alyahmedi352-star.github.io/abeer/',
 title:'خُطوة المحقّق الصغير',
 intro:'أراد خُطوة أن يذهب إلى المكتبة، فوصل إلى المقصف! قال سالم: «في أوامرك خطأ». لبس خُطوة قبّعة المحقّق وقال: «سأبحث عن الخطأ ثم أصحّحه. هذا اسمه: استكشاف الأخطاء!»',
 pages:[
  {title:'أين الخطأ في البطاقة؟',text:'هذه أوامر خُطوة. المكتبة جهة اليسار، لكنه يصل كل مرة إلى المقصف جهة اليمين.',q:'ما رقم الأمر الخاطئ؟',
   groups:[{key:'e',need:'3',options:[['1','الأمر ١','الأمر ١ صحيح، فهو يتقدّم به إلى المفترق. انظر أين دار خُطوة.'],['3','الأمر ٣','اكتشفتَ الخطأ! بدّلنا «يمين» بـ«يسار» فوصل إلى المكتبة.'],['5','الأمر ٥','الأمر ٥ صحيح، فهو خطوة إلى الأمام. انظر أين دار خُطوة.']]}]},
  {title:'الزهرة التي لم تنمُ',text:'زرعت مريم زهرة: وضعت التربة، ثم البذور، ثم وضعتها في الشمس. لكنها لم تنمُ!',q:'ما الخطوة المفقودة؟',
   groups:[{key:'f',need:'water',options:[['water','💧 نسقيها بالماء','أحسنت! أضفنا الخطوة المفقودة فنمت الزهرة.'],['sing','🎵 نغنّي لها','غنّى خُطوة كثيرًا… ولم تنمُ! ماذا تشرب النبتة؟'],['seeds','🌰 نضع بذورًا أكثر','البذور كثيرة، لكن التربة جافّة! ماذا ينقصها؟']]}]},
  {title:'قبل الباب بمربع',text:'أعطى سالم خُطوة أربعة أوامر ليصل إلى الحديقة، لكنه توقّف قبلها. عُدّ المربعات.',q:'كيف نصحّح الأوامر؟',
   groups:[{key:'m',need:'add',options:[['del','نحذف أمرًا','صار أبعد عن الباب! الأوامر كانت ناقصة أصلًا.'],['back','نضيف أمر «خلف»','رجع إلى الوراء! الباب أمامه.'],['add','نضيف أمر «أمام»','رائع! خمسة مربعات تحتاج خمسة أوامر.']]}]},
  {title:'الأمر المختفي',text:'وضع سالم أربعة أوامر، ثم نقر زرًّا بالخطأ فبقيت ثلاثة!',q:'أيّ زر نقره سالم؟',
   groups:[{key:'g',need:'d',options:[['p','▶ التشغيل','زر التشغيل ينفّذ الأوامر ولا يحذفها.'],['d','⌫ حذف أمر','أحسنت أيها المحقّق! هذا الزر يحذف الأمر.'],['s','⟲ إعادة إلى البداية','هذا الزر يعيد خُطوة إلى مكانه الأول فقط.']]}]},
  {title:'سرّ المحقّق',text:'قال خُطوة: «كلنا نخطئ أحيانًا». ثم سأل سالمًا ومريم عن أهم سؤال.',q:'ماذا نفعل عندما نخطئ؟',
   groups:[{key:'r',need:'fix',options:[['same','نعيد الخطوات نفسها','دار خُطوة ودار حتى تعب! الخطأ ما زال موجودًا.'],['fix','نبحث عن الخطأ ونصحّحه','أحسنت! هذا سرّ المحقّق: نبحث، ثم نصحّح، ثم نجرّب.'],['quit','نترك المهمة','حزن خُطوة، ولم تكتمل المهمة. الخطأ يمكن تصحيحه!']]}]}
 ],
 end:{title:'لا خطأ يختبئ من خُطوة!',text:'لمع تُرس المحقّق في صدر خُطوة، وبقي تُرس واحد فقط. وهمست مريم: «غدًا نفاجئ معلّمتنا بحفلة!» قال خُطوة: «حفلة؟ هذه مهمة كبيرة جدًّا!» يتبع…'},
 paint(c,s,st,H){Q[st]&&Q[st](c,s,H)}};
/* ألوان الصفحة تتبع ثيم المنصة المحفوظ على الجهاز، وتتبدّل معه */
(function(){const P={ocean:['#0B4F8A','#13A3A0','#06325A','#FFC857','#ECF5F8'],sapphire:['#172057','#2F5FB3','#0C1236','#FFC857','#EEF1F8'],starry:['#141E3C','#3B2F7A','#0A0F22','#8FD3FF','#EDEEF6'],dusk:['#4A2C8F','#C2457A','#2C1A5C','#FFD166','#F5EFF7'],garnet:['#6E1630','#B5523B','#420B1C','#F2CF8A','#F8EFEE'],amber:['#3B230F','#9A6420','#22130A','#FFD98A','#F7F2EA'],forest:['#0E3B2E','#2E7D5B','#072219','#F2CF8A','#EEF4F0']};
let st=document.getElementById('thm');if(!st){st=document.createElement('style');st.id='thm';document.head.append(st)}
const set=()=>{let k='dusk';try{k=JSON.parse(localStorage.getItem('abeer.pal'))||k}catch(e){}const[a,b,d,g,bg]=P[k]||P.dusk;
st.textContent=`body{background:${bg}}.art{background:linear-gradient(160deg,${b},${a} 55%,${d})}header strong,h1,#question{color:${a}}small{color:${a}}.book{border-color:${a}22}button,a.btn{color:${d};border-color:${a}33;background:${a}0f}button:hover{background:${a}1f}.primary,.primary:hover{background:${g};border-color:${g}}button[aria-pressed=true]{background:#d1eddd;border-color:#438561}button:focus-visible,a.btn:focus-visible{outline-color:${b}}`};
set();addEventListener('storage',set);addEventListener('pageshow',set);document.addEventListener('visibilitychange',set)})();
STORY2(story);
/* صورة البداية: مشهد الصندوق بدل صورة المختبر */
(function(){const cv=document.createElement('canvas');cv.width=1440;cv.height=960;const im=el('cover');let n=0;
 const go=()=>{const c=cv.getContext('2d');c.setTransform(2,0,0,2,0,0);Q[0](c,{},mkH(c));im.style.objectFit='contain';im.alt='خُطوة بقبّعة المحقّق ومعه عدسة مكبّرة';im.src=cv.toDataURL('image/jpeg',.9);if(n++<6)setTimeout(go,n*250)};
 (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go)})();
/* حركة لطيفة: يُعاد رسم المشهد، وتتوقف إذا طلب الجهاز تقليل الحركة */
if(!still)(function loop(l){let last=0;const f=t=>{if(t-last>40&&step>0&&!document.hidden){last=t;const p=document.getElementById('pic');if(p&&p.tagName==='CANVAS')drawPic(p)}requestAnimationFrame(f)};requestAnimationFrame(f)})();
})();
