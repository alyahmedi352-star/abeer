/* الفصل الثاني — الصف الأول — الدرس 1.1: اتباع التعليمات — سلسلة «خُطوة» الحلقة 1
   تعمل على محرّك story2.html دون تعديله: story2.html?d=f2-1-1 */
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
 gear(c,0,-76,17,GOLD,o.calm?0:t*.6);
 c.save();c.translate(0,-160);c.rotate(o.tilt||0);
 c.beginPath();c.moveTo(0,-44);c.lineTo(0,-62);shape(c,null,NAVY,5);oval(c,0,-68,10,10,GOLD,NAVY,3);
 [-1,1].forEach(s=>box(c,s*66-9,-20,18,40,8,GOLD,NAVY,3));
 g=c.createLinearGradient(0,-48,0,48);g.addColorStop(0,'#fff');g.addColorStop(1,'#dbe4f4');box(c,-66,-48,132,96,42,g,NAVY,3.5);
 box(c,-50,-31,100,64,28,'#0e1738');
 const m=o.mood||'happy',e='#59dcff',bl=m!=='sleep'&&(t%3.6)<.13&&!still;
 [-23,23].forEach(q=>{c.beginPath();
  if(m==='sleep'||bl){c.moveTo(q-9,-6);c.lineTo(q+9,-6);shape(c,null,e,5)}
  else if(m==='shock')oval(c,q,-6,10,12,e);
  else if(m==='think'){oval(c,q,-6,8,8,e)}
  else{c.arc(q,0,10,Math.PI*1.08,Math.PI*1.92);shape(c,null,e,5)}});
 c.beginPath();if(m==='shock')oval(c,0,18,7,8,'#ff8fa9');else if(m==='think'){c.moveTo(-8,18);c.lineTo(9,15);shape(c,null,e,4)}else if(m==='sleep'){oval(c,0,17,4,4,e)}else{c.arc(0,8,13,.25*Math.PI,.75*Math.PI);shape(c,null,e,4.5)}
 if(o.head)o.head(c);c.restore();c.restore()}
function kumma(c,x,y,w){const h=w*.5;box(c,x-w/2,y-h,w,h,[w*.18,w*.18,4,4],'#fff',NAVY,2.5);for(let i=0;i<5;i++){const q=x-w/2+w*(i+.5)/5;path(c,[[q,y-h*.75],[q+w*.07,y-h*.45],[q,y-h*.15],[q-w*.07,y-h*.45]],i%2?GOLD:'#3a6fd8')}}
function say(c,t,x,y,dir,sz){sz=sz||21;c.save();c.font='800 '+sz+'px Tajawal,Tahoma,Arial,sans-serif';c.direction='rtl';const L=String(t).split('\n'),w=Math.max(...L.map(q=>c.measureText(q).width))+38,h=L.length*sz*1.45+20;
 c.shadowColor='rgba(20,35,70,.16)';c.shadowBlur=12;c.shadowOffsetY=4;box(c,x-w/2,y-h/2,w,h,18,'#fff');c.shadowColor='transparent';
 const s=dir||1;path(c,[[x+s*(w/2-46),y+h/2-2],[x+s*(w/2-8),y+h/2+20],[x+s*(w/2-22),y+h/2-2]],'#fff');
 c.fillStyle=NAVY;c.textAlign='center';c.textBaseline='middle';L.forEach((q,i)=>c.fillText(q,x,y+(i-(L.length-1)/2)*sz*1.45+2));c.restore()}
function room(c,a,b,f){const g=c.createLinearGradient(0,0,0,360);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,720,480);c.fillStyle=f;c.fillRect(0,372,720,108);c.fillStyle='rgba(255,255,255,.55)';c.fillRect(0,366,720,8)}
function win(c,x,y,w,h,night){box(c,x-8,y-8,w+16,h+16,[70,70,8,8],'#fff');c.save();c.beginPath();c.roundRect?c.roundRect(x,y,w,h,[62,62,2,2]):c.rect(x,y,w,h);c.clip();const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,night?'#1f2b66':'#7fd0f7');g.addColorStop(1,night?'#5b62b5':'#fdeecb');c.fillStyle=g;c.fillRect(x,y,w,h);oval(c,x+w*.7,y+h*.4,15,15,night?'#fff6cf':'#ffd257');if(night)[[.2,.35],[.35,.2],[.25,.6]].forEach(q=>oval(c,x+w*q[0],y+h*q[1],2.5,2.5,'#fff'));path(c,[[x-5,y+h],[x+w*.3,y+h*.55],[x+w*.55,y+h*.8],[x+w*.8,y+h*.62],[x+w+5,y+h]],'#c99b6d');c.restore();c.fillStyle='#fff';c.fillRect(x+w/2-3,y,6,h)}
function stars(c,n){for(let i=0;i<n;i++){const x=(i*97+31)%700+10,y=((i*61+20)%470+(still?0:T()*34*(1+i%3*.4)))%480;c.save();c.translate(x,y);c.rotate(i+T());box(c,-5,-3,10,6,1,['#ff6f91',GOLD,'#4cc38a','#59b7ff','#a77bff'][i%5]);c.restore()}}
const pick=(v,ok)=>v==null?null:v===ok;
const Q={
 1(c,s,H){room(c,'#ffe9d2','#fff5e6','#e8b98a');win(c,70,56,120,130);oval(c,430,432,190,26,'#ff9f7a');oval(c,430,432,160,19,'#ffd0b5');
  box(c,600,120,96,262,10,'#b9794a',NAVY,3);c.fillStyle='#8f5a34';c.fillRect(646,124,4,254);oval(c,638,255,5,5,GOLD);oval(c,658,255,5,5,GOLD);
  const v=s.w,ok=pick(v,'sock');bot(c,430,428,1.42,{mood:v==null?'think':ok?'happy':'shock',feet:v==='sock'?'both':v==='shoe'?'over':v==='cap'?'cap':'none',armL:ok?2.3:.5,armR:ok?2.3:.5,tilt:v==null?-.07:0});
  if(v==null){box(c,250,400,34,16,7,'#3b4a7d',NAVY,2.5);box(c,290,408,34,16,7,'#3b4a7d',NAVY,2.5);box(c,556,392,18,30,6,'#ff6f91',NAVY,2.5);box(c,576,398,18,30,6,'#ff6f91',NAVY,2.5)}
  H.kid('boy',30,262,160);say(c,v==null?'ماذا ألبس أولًا؟':ok?'مريح جدًّا!':v==='shoe'?'الجورب فوق الحذاء؟!':'الكمّة في قدمي؟!',235,v==null?120:110,1)},
 2(c,s,H){room(c,'#cdeef2','#eafafa','#9fd0d8');c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;for(let i=0;i<13;i++){c.beginPath();c.moveTo(i*60,0);c.lineTo(i*60,366);c.stroke()}for(let i=0;i<7;i++){c.beginPath();c.moveTo(0,i*56);c.lineTo(720,i*56);c.stroke()}
  const v=s.h,ok=pick(v,'soap');
  bot(c,430,440,1.42,{mood:v==null?'think':ok?'happy':'shock',armL:.75,armR:.75,head:v==='towel'?d=>{path(d,[[-74,-30],[-60,-56],[60,-56],[74,-30],[70,26],[52,20],[50,-22],[-50,-22],[-52,20],[-70,26]],'#ff9db4',NAVY,3)}:null});
  box(c,300,330,260,34,14,'#fff',NAVY,3);path(c,[[322,364],[538,364],[506,440],[354,440]],'#f3f8fb',NAVY,3);
  c.beginPath();c.moveTo(560,332);c.lineTo(560,268);c.quadraticCurveTo(560,246,536,246);c.lineTo(520,246);shape(c,null,'#8fa4bd',14);
  const hx=[368,492];hx.forEach(x=>{oval(c,x,316,21,19,NAVY);if(!ok)[[-7,-4],[6,3],[2,-10]].forEach(q=>oval(c,x+q[0],316+q[1],4,4,'#a8743f'))});
  if(v==='rinse')for(let i=0;i<9;i++)oval(c,520+(i%3)*5-5,262+((i*13+T()*90)%62),3,6,'#4fb8f0');
  if(v==null)[[352,346],[384,350],[480,348],[508,344]].forEach(q=>oval(c,q[0],q[1]-52,4,6,'#4fb8f0'));
  if(ok)for(let i=0;i<26;i++){const a=i*2.4,r=8+(i*7)%17,sd=i%2?1:-1,x=430+sd*(i%3===0?(i*9)%44:88+(i*13)%62),y=(i%3===0?318:312)-(i%3===0?(i*5)%16:((i*23+T()*16)%150));oval(c,x,y,r,r,'rgba(255,255,255,.72)','#8fd3f5',2);oval(c,x-r*.3,y-r*.3,r*.2,r*.2,'#fff')}
  box(c,310,302,34,28,7,'#a77bff',NAVY,2.5);box(c,321,290,12,13,3,'#fff',NAVY,2.5);
  H.kid('girl',30,262,160);say(c,v==null?'بلّلتُ يديّ… ثم ماذا؟':ok?'فقاعات! فقاعات!':v==='towel'?'المنشفة اتّسخت!':'البقع ما زالت هنا!',200,120,1)},
 3(c,s,H){room(c,'#fff0c9','#fff8e6','#d9a066');win(c,64,50,110,120);
  const a=s.a,z=s.z,fin=a==='bread'&&z==='bread',bad=(a&&a!=='bread')||(z&&z!=='bread');
  bot(c,430,420,1.42,{mood:fin?'happy':bad?'shock':'think',armL:fin?2.4:.6,armR:fin?2.4:.6,head:a==='cheese'?d=>{path(d,[[-62,-30],[4,-70],[66,-34],[40,-18],[-36,-12]],'#ffd34d','#b97800',3);[[-20,-34],[16,-44],[30,-28]].forEach(q=>oval(d,q[0],q[1],5,5,'#e8a91f'))}:null});
  box(c,196,346,500,26,8,'#b9794a',NAVY,3);box(c,216,372,26,108,4,'#9a6239',NAVY,3);box(c,650,372,26,108,4,'#9a6239',NAVY,3);
  oval(c,430,340,112,17,'#fff',NAVY,3);const S0=(y)=>box(c,366,y,128,20,9,'#f2c078','#a8743f',3),let_=y=>{c.beginPath();c.moveTo(356,y);for(let i=0;i<7;i++)c.quadraticCurveTo(366+i*21,y+16,377+i*21,y);c.lineTo(500,y-7);c.lineTo(358,y-7);c.closePath();shape(c,'#63c25c','#2f8a3b',2.5)};
  if(a==='bread'){S0(318);if(z){let_(312);box(c,362,295,136,10,3,'#ffd34d','#b97800',2.5);box(c,370,284,54,11,5,'#f0533f','#a92a1c',2.5);box(c,436,284,54,11,5,'#f0533f','#a92a1c',2.5);if(z==='bread')S0(262);else{box(c,362,272,136,11,3,'#ffd34d','#b97800',2.5);box(c,358,258,144,11,3,'#ffd34d','#b97800',2.5)}}}
  if(!fin){[['🥬',250],['🧀',300],['🍅',575]].forEach(q=>H.emoji(q[0],q[1],324,36));if(a!=='bread')H.emoji('🍞',628,322,40)}
  H.kid('girl',30,262,160);say(c,fin?'شطيرة كاملة!':a==='cheese'?'وضعتُ الجبن…\nلم تقولي أين!':z==='cheese'?'أين غطاء الشطيرة؟':a==='bread'?'والآن آخر خطوة؟':'كيف نصنع الشطيرة؟',216,112,1)},
 4(c,s,H){c.fillStyle='#8fd06a';c.fillRect(0,0,720,480);for(let i=0;i<60;i++)oval(c,(i*137)%720,(i*89)%480,3,2,'#7abf57');
  c.beginPath();c.moveTo(-10,300);c.bezierCurveTo(160,250,260,250,330,300);c.bezierCurveTo(420,360,540,330,730,250);shape(c,null,'#d9b98a',46);shape(c,null,'#4fb8f0',30);
  const R=[[620,420],[620,372],[440,372],[440,150],[230,150],[230,112]];const road=()=>{path(c,R,null,'#d8cfc0',58,true);path(c,R,null,'#fff',48,true)};road();
  [[60,410],[120,390],[330,430],[560,120],[640,150],[330,60],[70,220],[530,200],[330,210]].forEach(q=>{oval(c,q[0],q[1]+14,22,7,'rgba(0,0,0,.12)');box(c,q[0]-4,q[1]-4,8,18,2,'#8f5a34');oval(c,q[0],q[1]-16,21,21,'#3f9b46');oval(c,q[0]-7,q[1]-21,7,7,'#64bd5f')});
  box(c,140,34,184,82,6,'#f7e2bd',NAVY,3);for(let i=0;i<7;i++)box(c,143+i*27,22,16,14,2,'#f7e2bd',NAVY,2.5);box(c,214,72,36,44,[18,18,0,0],'#b9794a',NAVY,3);box(c,158,60,32,26,[14,14,0,0],'#7fd0f7',NAVY,2.5);box(c,274,60,32,26,[14,14,0,0],'#7fd0f7',NAVY,2.5);H.text('المدرسة',232,54,17,NAVY);
  H.text('الفلج',90,280,17,'#fff');
  const v=s.p,ok=pick(v,'road');
  if(ok){let n=0;for(let i=1;i<R.length;i++){const A=R[i-1],B=R[i],d=Math.hypot(B[0]-A[0],B[1]-A[1]);for(let q=14;q<d;q+=30){const m=n++%2?7:-7,ux=(B[0]-A[0])/d,uy=(B[1]-A[1])/d;oval(c,A[0]+ux*q-uy*m,A[1]+uy*q+ux*m,5,5,GOLD)}}}
  else if(v==='grass')path(c,[[620,420],[300,300]],null,'#e8574b',5,true);
  if(v==='grass'){bot(c,300,322,.62,{mood:'shock',armL:2.4,armR:2.4,noShadow:true});c.beginPath();c.moveTo(250,296);c.quadraticCurveTo(300,312,350,304);c.lineTo(350,326);c.lineTo(250,322);c.closePath();shape(c,'rgba(79,184,240,.9)');say(c,'بلل! بلل!',300,150,1,19)}
  else if(ok){bot(c,230,206,.55,{armL:2.4,armR:2.4});say(c,'وصلت خطوة بخطوة!',470,60,-1,19)}
  else{bot(c,620,440,.62,{mood:v?'sleep':'think',calm:v==='stand'});say(c,v?'ززز… لم يخبرني\nأحد أن أتحرّك':'من أين أمشي؟',v?530:520,v?262:290,1,19)}},
 5(c,s,H){const v=s.o,ok=pick(v,'good');room(c,ok?'#ffe9d2':'#a9b6f0',ok?'#fff5e6':'#d9defb',ok?'#e8b98a':'#a08fd0');win(c,70,150,110,116,!ok);
  const ic={good:['⏰','🪥','🎒'],bag:['🎒','⏰','🪥'],brush:['🪥','🎒','⏰']}[v]||['؟','؟','؟'];
  ic.forEach((e,i)=>{const x=560-i*150;box(c,x-50,20,100,84,18,'#fff',v?(ok?'#2f8a57':'#e8574b'):'#8d97c9',4);if(e==='؟')H.text(e,x,64,44,'#8d97c9');else H.emoji(e,x,64,46);oval(c,x+44,24,15,15,NAVY);H.text(['١','٢','٣'][i],x+44,26,17,'#fff');if(i<2)H.text('←',x-75,64,30,NAVY)});
  if(ok){bot(c,430,440,1.25,{armL:.4,armR:2.3,hand:(d,q)=>{if(q===1){box(d,-4,46,8,50,3,'#59b7ff',NAVY,2);box(d,-4,90,16,14,3,'#fff',NAVY,2)}}});box(c,356,322,30,66,12,'#ff8a3d',NAVY,3);box(c,474,322,30,66,12,'#ff8a3d',NAVY,3);[[330,240],[540,236],[556,300]].forEach((q,i)=>H.emoji('✨',q[0],q[1]+Math.sin(T()*3+i)*4,30))}
  else{box(c,220,372,460,44,10,'#b9794a',NAVY,3);box(c,226,404,20,44,4,'#8f5a34',NAVY,3);box(c,654,404,20,44,4,'#8f5a34',NAVY,3);box(c,236,346,430,36,14,'#fff',NAVY,3);box(c,556,308,104,48,20,'#fff',NAVY,3);
   c.save();c.translate(0,8);bot(c,404,314,1.02,{mood:v?'sleep':'sleep',rot:Math.PI/2,calm:true,noShadow:true});c.restore();
   if(v==='bag'){box(c,440,232,86,64,16,'#ff8a3d',NAVY,3);box(c,456,262,54,24,8,'#ffb070',NAVY,2.5)}if(v==='brush'){for(let i=0;i<9;i++)oval(c,556+(i*17)%70,352-(i*11)%34,9+i%4*2,9+i%4*2,'#fff','#8fd3f5',2);box(c,496,246,74,9,4,'#59b7ff',NAVY,2.5);box(c,558,236,18,14,3,'#fff',NAVY,2.5)}
   box(c,240,300,250,76,[24,24,10,10],'#7b8df0',NAVY,3);[270,320,370,420,466].forEach((x,i)=>H.emoji('⭐',x,334+(i%2)*18,17));H.text('Z',640,250+Math.sin(T()*2)*5,30,'#6c78c9');H.text('z',668,222+Math.sin(T()*2+1)*5,22,'#6c78c9')}
  H.kid('boy',30,290,150);if(v&&!ok)say(c,v==='bag'?'ينام بالحقيبة!':'معجون على الوسادة!',300,215,-1,19)},
 6(c,s,H){const g=c.createLinearGradient(0,0,0,480);g.addColorStop(0,'#7fd0f7');g.addColorStop(1,'#fff3cf');c.fillStyle=g;c.fillRect(0,0,720,480);
  for(let i=0;i<12;i++){const a=i*Math.PI/6+T()*.08;path(c,[[360,230],[360+620*Math.cos(a),230+620*Math.sin(a)],[360+620*Math.cos(a+.24),230+620*Math.sin(a+.24)]],'rgba(255,255,255,.28)')}
  c.fillStyle='#e8c79a';c.fillRect(0,410,720,70);stars(c,34);
  bot(c,360,436,1.28,{armL:2.5,armR:2.5});gear(c,360,88,38,GOLD,T()*.5);H.text('تُرس الترتيب',360,28,24,NAVY);
  for(let i=0;i<4;i++)gear(c,435-i*50,462,16,i?'#dcd6c8':GOLD,0);
  H.kid('boy',500,180,190);H.kid('girl',56,180,190)},
 0(c,s,H){room(c,'#ffd9b8','#fff2df','#d99a6c');win(c,56,60,120,140);
  path(c,[[230,300],[490,300],[520,430],[200,430]],'#c98d55',NAVY,3);path(c,[[230,300],[170,262],[300,250],[360,300]],'#dba66f',NAVY,3);path(c,[[490,300],[552,262],[420,250],[360,300]],'#dba66f',NAVY,3);
  c.save();c.beginPath();c.rect(0,0,720,322);c.clip();bot(c,360,386,1.4,{armL:2.4,armR:2.4,noShadow:true});c.restore();
  path(c,[[212,320],[508,320],[528,440],[192,440]],'#d79c62',NAVY,3);H.text('إلى سالم ومريم',360,382,28,NAVY);
  H.kid('boy',546,250,170);H.kid('girl',34,250,170);say(c,'أنا خُطوة! أصدّق كل ما تقولان!',360,38,1,24)}
};
const story={lesson:'الصف الأول · الفصل الثاني · الدرس ١.١',topic:'اتباع التعليمات · خُطوة، الحلقة ١',file:'turs-altarteeb',back:'https://alyahmedi352-star.github.io/abeer/',
 title:'الروبوت الذي يصدّق كل شيء',
 intro:'وصل إلى سالم ومريم صندوق كبير، وقفز منه روبوت صغير: «أنا خُطوة! أنفّذ كل ما تقولان… بالضبط!» ضحك سالم: «بالضبط؟ إذن علينا أن ننتبه!»',
 pages:[
  {title:'إلى المدرسة!',text:'قال سالم: «البس يا خُطوة، سنذهب إلى المدرسة». نظر خُطوة إلى قدميه واحتار.',q:'ماذا يلبس أولًا؟',
   groups:[{key:'w',need:'sock',options:[['shoe','👟 الحذاء','نفّذ خُطوة: الحذاء أولًا، ثم الجورب فوقه! هل يمشي هكذا؟ جرّب مرة أخرى.'],['sock','🧦 الجورب','أحسنت! الجورب أولًا، ثم الحذاء. الترتيب مهم.'],['cap','🧢 الكمّة','وضع خُطوة الكمّة على قدمه! فكّر: ماذا نلبس في القدم أولًا؟']]}]},
  {title:'يدان من طين',text:'لعب خُطوة في الحديقة فاتّسخت يداه. بلّلهما بالماء، ثم وقف ينتظر.',q:'ما الخطوة التالية؟',
   groups:[{key:'h',need:'soap',options:[['towel','🧻 يجفّف يديه','مسح خُطوة الطين بالمنشفة، ثم وضعها على رأسه! نسينا خطوة قبل التجفيف.'],['rinse','🚿 يشطف يديه','نزل الماء وبقيت البقع! ماذا نضع قبل الشطف؟'],['soap','🧼 يضع الصابون','رائع! يضع الصابون، ثم يفرك، ثم يشطف، ثم يجفّف.']]}]},
  {title:'شطيرة على الرأس!',text:'قالت مريم: «نحضّر شطيرة: خبز، ثم خس، ثم جبن، ثم طماطم، ثم…» وخُطوة ينتظر التعليمات.',q:'اختر أول خطوة، ثم آخر خطوة.',
   groups:[{key:'a',need:'bread',options:[['cheese','١- ضع الجبن!','وضعه خُطوة على رأسه! لم نقل له أين يضعه. نحتاج خطوة أوضح.'],['bread','١- ضع شريحة خبز في الصحن','أحسنت! خطوة واضحة، وهي الأولى. والآن آخر خطوة.']]},
    {key:'z',need:'bread',options:[['bread','٥- غطِّها بشريحة خبز','أحسنت! هذه آخر خطوة. قسّمنا المهمة الكبيرة إلى خطوات صغيرة.'],['cheese','٥- ضع جبنًا أكثر','جبن فوق جبن! الشطيرة ما زالت بلا غطاء. جرّب غيرها.']]}]},
  {title:'الطريق إلى المدرسة',text:'قال سالم: «سنصل إلى المدرسة إذا اتّبعنا المسار». والمسار هو الطريق الذي نتبعه خطوة بخطوة.',q:'ماذا نقول لخُطوة؟',
   groups:[{key:'p',need:'road',options:[['grass','🌿 اذهب إلى المدرسة مباشرة','مشى خُطوة مباشرة… فوقع في الفلج! أين الطريق الأبيض؟'],['stand','🧍 قف هنا','وقف خُطوة، ثم نام واقفًا! يحتاج إلى تعليمات ليتحرّك.'],['road','👣 سِر في الطريق الأبيض خطوة بخطوة','وصل خُطوة! المسار الواضح يوصلنا إلى المكان الصحيح.']]}]},
  {title:'بطاقة الصباح',text:'في المساء قال خُطوة: «اكتبا لي بطاقة للغد، وسأنفّذها كما هي!» ثم نام.',q:'أيّ بطاقة نضعها بجانب سريره؟',
   groups:[{key:'o',need:'good',options:[['bag','🎒 الحقيبة ← ⏰ استيقظ ← 🪥 الأسنان','حمل خُطوة حقيبته وهو نائم! ماذا نفعل أولًا في الصباح؟'],['good','⏰ استيقظ ← 🪥 الأسنان ← 🎒 الحقيبة','أحسنت! وضعنا الخطوات في ترتيبها الصحيح، وهذا اسمه «التسلسل».'],['brush','🪥 الأسنان ← 🎒 الحقيبة ← ⏰ استيقظ','صار المعجون على الوسادة! ماذا نفعل قبل تنظيف الأسنان؟']]}]}
 ],
 end:{title:'خُطوة يفهم الترتيب!',text:'لمع تُرس ذهبي في صدر خُطوة: «الآن عرفت: كل خطوة في مكانها!» حصلتَ على تُرس الترتيب، وبقيت ثلاثة تروس. وفجأة صاحت مريم: «نسيت دفتري في البيت!» فهل يستطيع خُطوة أن يحضره وحده؟ يتبع…'},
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
 const go=()=>{const c=cv.getContext('2d');c.setTransform(2,0,0,2,0,0);Q[0](c,{},mkH(c));im.style.objectFit='contain';im.alt='خُطوة يقفز من الصندوق أمام سالم ومريم';im.src=cv.toDataURL('image/jpeg',.9);if(n++<6)setTimeout(go,n*250)};
 (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go)})();
/* حركة لطيفة: يُعاد رسم المشهد، وتتوقف إذا طلب الجهاز تقليل الحركة */
if(!still)(function loop(l){let last=0;const f=t=>{if(t-last>40&&step>0&&!document.hidden){last=t;const p=document.getElementById('pic');if(p&&p.tagName==='CANVAS')drawPic(p)}requestAnimationFrame(f)};requestAnimationFrame(f)})();
})();
