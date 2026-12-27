/* الفصل الثاني — الصف الأول — الدرس 1.4: تنفيذ مهمة معقدة — سلسلة «خُطوة» الحلقة 4
   تعمل على محرّك story2.html دون تعديله: story2.html?d=f2-1-4 */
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

function gift(c,x,y,z,f){box(c,x-z/2,y-z,z,z,6,f,NAVY,3);c.fillStyle=GOLD;c.fillRect(x-z*.09,y-z+2,z*.18,z-4);oval(c,x-z*.16,y-z-6,z*.17,z*.1,GOLD,NAVY,2.5);oval(c,x+z*.16,y-z-6,z*.17,z*.1,GOLD,NAVY,2.5)}
function halwa(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);oval(c,0,8,36,12,'#f2efe6',NAVY,3);oval(c,0,-2,27,15,'#a8501f',NAVY,3);[[-12,-6],[2,-10],[13,-4],[-2,1]].forEach(q=>oval(c,q[0],q[1],4.5,3,'#ffe3b0'));c.restore()}
function balloons(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);[[-26,-60,'#ff6f91'],[0,-78,'#59b7ff'],[26,-58,GOLD]].forEach((q,i)=>{const d=Math.sin(T()*2+i)*3;path(c,[[0,30],[q[0]+d,q[1]+20]],null,NAVY,2,true);oval(c,q[0]+d,q[1],18,23,q[2],NAVY,2.5);oval(c,q[0]+d-6,q[1]-8,4,6,'rgba(255,255,255,.7)')});c.restore()}
function teacher(c,x,y){const b=Math.sin(T()*2)*2;oval(c,x,y,52,9,'rgba(20,35,70,.18)');path(c,[[x-34,y-122],[x+34,y-122],[x+50,y],[x-50,y]],'#3f5fa8',NAVY,3.5);[-1,1].forEach(q=>{path(c,[[x+q*32,y-112],[x+q*54,y-66]],null,NAVY,21,true);path(c,[[x+q*32,y-112],[x+q*54,y-66]],null,'#3f5fa8',15,true);oval(c,x+q*55,y-60,8,8,'#f2c3a0',NAVY,2.5)});c.save();c.translate(x,y-160+b);path(c,[[-34,10],[34,10],[42,52],[0,64],[-42,52]],'#f3eefc',NAVY,3.5);oval(c,0,0,42,45,'#f3eefc',NAVY,3.5);oval(c,0,4,28,31,'#f7cfae','#d9a582',2);[-10,10].forEach(q=>oval(c,q,2,3.6,4.6,NAVY));c.beginPath();c.arc(0,12,9,.2*Math.PI,.8*Math.PI);shape(c,null,'#b5433f',3.5);[-17,17].forEach(q=>oval(c,q,13,5,3.5,'rgba(240,130,120,.45)'));c.restore()}
function bunting(c){c.beginPath();c.moveTo(0,20);c.quadraticCurveTo(360,86,720,20);shape(c,null,NAVY,3);for(let i=1;i<14;i++){const t=i/14,x=720*t,y=20+4*33*t*(1-t);path(c,[[x-17,y],[x+17,y],[x,y+32]],['#ff6f91',GOLD,'#59b7ff','#4cc38a'][i%4],NAVY,2)}}
const up=(x,y,n,d)=>Array.from({length:n+1},(_,i)=>[x,y-i*d]),side=(x,y,n,d)=>Array.from({length:n},(_,i)=>[x+(i+1)*d,y]);
const Q={
 0(c,s,H){room(c,'#ffdbe6','#fff3f6','#d9b38a');bunting(c);bot(c,360,440,1.35,{armL:2.4,armR:2.4});balloons(c,545,220,1.1);gift(c,230,440,62,'#59b7ff');gift(c,488,440,50,'#ff6f91');H.kid('boy',560,280,160);H.kid('girl',34,270,170);say(c,'مفاجأة كبيرة… من أين نبدأ؟',178,122,1,19)},
 1(c,s,H){room(c,'#ffe9d2','#fff5e6','#d9b38a');win(c,60,56,110,120);const v=s.d,ok=pick(v,'split');
  if(v==='all'){const w=Math.sin(T()*3)*.05;bot(c,430,440,1.25,{mood:'shock',armL:2.6,armR:2.6});c.save();c.translate(430,150);c.rotate(w);gift(c,0,0,70,'#59b7ff');gift(c,8,-72,52,'#ff6f91');c.restore();halwa(c,540,440,.9);H.emoji('💥',330,120,46)}
  else bot(c,430,440,1.35,{mood:v==null?'shock':ok?'happy':'sleep',calm:v==='forget',armL:ok?2.3:.4,armR:ok?2.3:.4,head:v==null?d=>{[0,1,2].forEach(i=>{const y=((T()*24+i*20)%60);oval(d,-20+i*20,-60-y,9+y*.12,9+y*.12,'rgba(140,151,168,'+(.7-y/90)+')')})}:null});
  if(ok)[['الزينة','🎈'],['الحلوى','🍮'],['الصف','🏫']].forEach((q,i)=>{const y=70+i*78;box(c,556,y,140,64,14,'#fff','#2f8a57',4);H.text(q[0],650,y+33,20,NAVY);if(i===1)halwa(c,592,y+32,.55);else H.emoji(q[1],590,y+32,32);oval(c,696,y+4,14,14,NAVY);num(c,i+1,696,y+4,16,'#fff')});
  H.kid('girl',30,290,150);say(c,v==null?'رأسي يسخن!':ok?'ثلاث مهام صغيرة… سهلة!':v==='all'?'كثير! كثير!':'ززز… أيّ حفلة؟',ok?186:225,ok?225:215,1,ok?18:20)},
 2(c,s,H){grass(c);[[60,240],[330,440],[470,330],[640,440],[60,440],[340,260],[600,300]].forEach(q=>tree(c,q[0],q[1]));const A=up(230,432,4,74),D=side(230,136,3,78),L=[[152,136],[74,136]];cells(c,A.concat(D,L),68);for(let i=1;i<5;i++)num(c,i,A[i][0]+22,A[i][1]+22,14);fort(c,590,170,130,'محل الزينة','#ffe0ec');balloons(c,672,120,.8);oval(c,74,82,54,18,'#4fb8f0','#d9b98a',4);H.emoji('🐟',74,78,30);
  const v=s.t,ok=pick(v,'r'),w=walk(v==='r'?[A[4],...D]:v==='l'?[A[4],...L]:v==='b'?[A[4],A[3],A[2]]:[A[4]],since('t',v),.45);mini(c,w,{back:v==null,mood:ok||!w.done||v==null?'happy':'shock',armL:ok&&w.done?2.4:.35,armR:ok&&w.done?2.4:.35});
  strip(c,['f','f','f','f',v||'?'].concat(ok?['f','f','f']:[]),494,436,{z:40,up:true,good:ok?4:null,bad:v&&!ok?4:null});if(v&&w.done)say(c,ok?'وجدتُ الزينة!':v==='l'?'هذا سمك لا زينة!':'رجعتُ إلى الوراء؟',ok?320:v==='l'?250:390,ok?50:v==='l'?50:244,ok?1:-1,19);tag(c,'يمين',300,196,15);tag(c,'يسار',128,196,15)},
 3(c,s,H){grass(c);[[300,440],[440,440],[210,60],[660,170],[60,170],[540,60]].forEach(q=>tree(c,q[0],q[1]));const S0=[640,370],E=[80,370],Z=[360,190],lo=[1,2,3,4,5,6].map(i=>[640-80*i,370]),a=[[560,370],[560,280],[560,190],[460,190]],b=[[260,190],[160,190],[160,280],[160,370]];cells(c,[S0,...lo,...a.slice(1),Z,...b.slice(0,3),E],68);fort(c,64,330,104,'المدرسة');box(c,308,72,104,70,8,'#ffe7c2',NAVY,3);for(let i=0;i<5;i++)box(c,302+i*23.2,58,23.2,24,[0,0,10,10],i%2?'#fff':'#e8574b',NAVY,2.5);halwa(c,360,118,.85);tag(c,'الحلوى العُمانية',360,40,17);
  const v=s.p,ok=pick(v,'via'),pt=v==='via'?[S0,...a,Z,...b,E]:v==='short'?[S0,...lo,E]:v==='only'?[S0,...a,Z]:[S0],e=since('p',v),w=walk(pt,e,.34),has=(ok&&e>.34*5)||(v==='only'&&w.done);
  mini(c,w,{mood:v==null?'think':ok||!w.done?'happy':'shock',armL:ok&&w.done?2.4:.35,hand:has?(d,q)=>{if(q===1){d.save();d.translate(4,66);d.scale(1,-1);d.scale(1,-1);halwa(d,0,0,.8);d.restore()}}:null});if(v==null||w.done)say(c,v==null?'أيّ طريق أختار؟':ok?'الحلوى ثم المدرسة!':v==='short'?'وصلتُ… أين الحلوى؟':'الحلوى معي… والمدرسة؟',v==null?560:v==='only'?390:220,v==null?232:v==='only'?290:235,v==null?1:-1,19)},
 4(c,s,H){grass(c);[[70,110],[90,400],[230,300],[640,420],[600,90],[200,130]].forEach(q=>tree(c,q[0],q[1]));const m=up(330,430,4,80),d=[[414,350],[414,270],[414,190]];cells(c,m.concat(d),72);fort(c,330,92,136,'المدرسة');H.emoji('🐫',330,250,58);H.text('ز',372,212+Math.sin(T()*2)*4,20,'#fff');H.text('ز',388,192+Math.sin(T()*2+1)*4,15,'#fff');
  const v=s.o,ok=pick(v,'around'),w=walk(v==='around'?[m[0],m[1],...d,m[3],m[4]]:v==='straight'?[m[0],m[1],[330,328]]:v==='home'?[m[1],m[0]]:[m[1]],since('o',v),.42);
  mini(c,w,{k:.4,back:v==null,mood:ok||!w.done||v==null?'happy':'shock',armL:ok&&w.done?2.4:.35,armR:ok&&w.done?2.4:.35});if(v&&w.done)say(c,ok?'مررتُ بهدوء!':v==='straight'?'عفوًا يا جمل!':'المدرسة أمامي!',ok?520:v==='straight'?170:190,ok?150:v==='straight'?200:340,ok?-1:1,19)},
 5(c,s,H){const v=s.z,ok=pick(v,'good'),dec=ok;room(c,dec?'#ffdbe6':'#e6ecf3',dec?'#fff3f6':'#f7f9fc','#c9b08a');box(c,250,112,220,106,8,'#2f6b4f','#b9794a',8);if(dec)H.text('شكرًا يا معلّمتنا',360,166,24,'#fff');
  if(dec){bunting(c);stars(c,24);balloons(c,190,230,1);balloons(c,536,230,1);halwa(c,360,372,1.2);box(c,290,384,140,14,5,'#b9794a',NAVY,3);box(c,300,398,10,50,2,'#8f5a34',NAVY,2);box(c,410,398,10,50,2,'#8f5a34',NAVY,2)}
  if(v!=='empty'&&v!=null){teacher(c,ok?620:600,446);say(c,ok?'ما أجملها مفاجأة!':'أين المفاجأة؟',ok?560:530,ok?196:196,1,20)}
  bot(c,ok?222:v==='call'?330:360,446,1.02,{mood:v==null?'think':ok?'happy':'shock',armL:ok?2.4:v==='empty'?2.2:.4,armR:ok?2.4:v==='empty'?2.2:.4});if(v==='empty')say(c,'أعلّق… لا شيء!',210,176,1,20);if(!ok)H.kid('boy',30,290,150);else H.kid('girl',22,316,126)},
 6(c,s,H){finale(c,H,4,'اكتملت التروس الأربعة!')}
};
const story={lesson:'الصف الأول · الفصل الثاني · الدرس ١.٤',topic:'تنفيذ مهمة معقدة · خُطوة، الحلقة ٤',file:'turs-altakhteet',back:'https://alyahmedi352-star.github.io/abeer/',
 title:'المفاجأة الكبيرة',
 intro:'قرّر سالم ومريم أن يفاجئا معلّمتهما بحفلة شكر. زينة، وحلوى عُمانية، وصف جميل! قال خُطوة: «هذه مهمة معقّدة… أي فيها مهام كثيرة!»',
 pages:[
  {title:'رأس خُطوة يسخن!',text:'فكّر خُطوة في كل المهام معًا، فخرج البخار من رأسه!',q:'كيف ننجز المهمة الكبيرة؟',
   groups:[{key:'d',need:'split',options:[['all','نفعل كل شيء معًا','حمل خُطوة كل شيء مرة واحدة، فمال وكاد يقع! هناك طريقة أسهل.'],['forget','ننسى الأمر','نام خُطوة ولم تبدأ الحفلة! المهمة ممكنة إذا قسّمناها.'],['split','نقسّمها إلى مهام أصغر','أحسنت! المهمة المعقّدة تصبح سهلة عندما نقسّمها.']]}]},
  {title:'المهمة ١: الزينة',text:'مشى خُطوة ٤ خطوات إلى الأمام، ثم وصل إلى منعطف. محل الزينة جهة اليمين.',q:'ما الأمر التالي؟',
   groups:[{key:'t',need:'r',options:[['r','↪ دُر يمينًا','رائع! دار يمينًا، ثم ٣ خطوات إلى الأمام، فوصل إلى الزينة.'],['l','↩ دُر يسارًا','وصل إلى بركة السمك! محل الزينة في الجهة الأخرى.'],['b','⬇ إلى الخلف','رجع خُطوة إلى الوراء! انظر أين محل الزينة.']]}]},
  {title:'المهمة ٢: الحلوى أولًا',text:'قالت مريم: «أحضر الحلوى أولًا، ثم اذهب إلى المدرسة». وأمام خُطوة طريقان، أحدهما أقصر.',q:'أيّ طريق يحقّق الهدف؟',
   groups:[{key:'p',need:'via',options:[['short','الطريق الأقصر إلى المدرسة','وصل بسرعة، لكن دون حلوى! تذكّر ما نريده أولًا.'],['via','نمرّ بالحلوى، ثم المدرسة','أحسنت! الطريق أطول، لكنه يحقّق الهدف كاملًا.'],['only','إلى الحلوى فقط','الحلوى معه، لكنه لم يصل إلى المدرسة! بقي جزء من المهمة.']]}]},
  {title:'جمل نائم في الطريق!',text:'قبل المدرسة بقليل وجد خُطوة جملًا ينام وسط الطريق. الطريق الجانبي مفتوح.',q:'ماذا يفعل خُطوة؟',
   groups:[{key:'o',need:'around',options:[['straight','يكمل إلى الأمام','اصطدم بالجمل النائم! نحتاج طريقًا لا يمرّ بالعائق.'],['home','يرجع إلى البداية','رجع إلى البداية ولم يصل! يوجد طريق آخر.'],['around','يدور حول الجمل','ممتاز! تجنّب العائق ووصل بأمان.']]}]},
  {title:'المهمة ٣: لحظة المفاجأة',text:'الزينة هنا، والحلوى هنا، والمعلّمة في الممرّ. بقي أن نرتّب الخطوات الأخيرة.',q:'ما الترتيب الصحيح؟',
   groups:[{key:'z',need:'good',options:[['call','ننادي المعلّمة ← نزيّن الصف','دخلت المعلّمة والصف بلا زينة! ضاعت المفاجأة.'],['good','نحضر الزينة ← نزيّن ← ننادي المعلّمة','مفاجأة! جمعنا المهام الصغيرة فاكتملت المهمة الكبيرة.'],['empty','نزيّن ← نحضر الزينة','رفع خُطوة يديه ليعلّق… لا شيء! ماذا نحضر أولًا؟']]}]}
 ],
 end:{title:'خُطوة صار يفكّر!',text:'دارت التروس الأربعة معًا، فأضاء صدر خُطوة: «كنتُ أنفّذ فقط… والآن أفكّر قبل كل خطوة!» صفّق الجميع. ثم سأل سالم: «ما رأيكم أن نصنع فيلمًا متحرّكًا عن خُطوة؟» إلى اللقاء في وحدة «هيا نبرمج»!'},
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
 const go=()=>{const c=cv.getContext('2d');c.setTransform(2,0,0,2,0,0);Q[0](c,{},mkH(c));im.style.objectFit='contain';im.alt='خُطوة ومريم وسالم يجهّزون المفاجأة';im.src=cv.toDataURL('image/jpeg',.9);if(n++<6)setTimeout(go,n*250)};
 (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go)})();
/* حركة لطيفة: يُعاد رسم المشهد، وتتوقف إذا طلب الجهاز تقليل الحركة */
if(!still)(function loop(l){let last=0;const f=t=>{if(t-last>40&&step>0&&!document.hidden){last=t;const p=document.getElementById('pic');if(p&&p.tagName==='CANVAS')drawPic(p)}requestAnimationFrame(f)};requestAnimationFrame(f)})();
})();
