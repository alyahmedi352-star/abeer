/* الفصل الثاني — الصف الأول — الدرس 1.2: تنفيذ مهمة بسيطة — سلسلة «خُطوة» الحلقة 2
   تعمل على محرّك story2.html دون تعديله: story2.html?d=f2-1-2 */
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

const ROW=i=>[73+82*i,350],R=(a,b)=>{const o=[];for(let i=a;a<=b?i<=b:i>=b;i+=a<=b?1:-1)o.push(ROW(i));return o};
const say2=(c,t,w,z)=>say(c,t,Math.max(130,Math.min(590,w.x)),w.y-150,w.x>360?1:-1,z||19);
function pad(c,x,y,a,sel){box(c,x-150,y-92,300,184,22,'#22305f',NAVY,4);box(c,x-136,y-78,272,156,14,'#eaf4ff');a.forEach((k,i)=>{const X=x+84-i*84;box(c,X-30,y+14,60,54,14,CC[k],sel===k?GOLD:'rgba(0,0,0,.15)',sel===k?7:2);icon(c,k,X,y+41,38)})}
const Q={
 0(c,s,H){room(c,'#d5e9ff','#f3f9ff','#c9b08a');win(c,56,60,120,140);bot(c,360,440,1.4,{armL:.3,armR:2.4,mood:'happy'});c.save();c.translate(505,196+Math.sin(T()*2)*5);c.rotate(.15);box(c,-34,-42,68,84,8,'#ff6f91',NAVY,3.5);box(c,-22,-24,44,22,4,'#fff');c.restore();H.text('مريم',508,184,15,NAVY);H.kid('boy',560,280,160);H.kid('girl',34,270,170);say(c,'سأحضر الدفتر… خطوة خطوة!',330,38,1,23)},
 1(c,s,H){room(c,'#d5e9ff','#f3f9ff','#c9b08a');const v=s.b,ok=pick(v,'p');
  bot(c,560,440,1.2,{mood:v==null?'think':ok?'happy':'shock',armL:ok?2.4:.4,armR:ok?2.4:.4,head:v==='h'?d=>{path(d,[[-56,-40],[0,-86],[56,-40]],'#e8574b',NAVY,3);box(d,-40,-42,80,16,3,'#f7e2bd',NAVY,3)}:null});
  pad(c,270,190,['p','h','d'],v);const n=v==='d'?2:3;for(let i=0;i<3;i++){const X=354-i*84;if(i<n){box(c,X-24,122,48,48,10,CC.f,'rgba(0,0,0,.15)',2);icon(c,'f',X,146,34)}else{c.save();c.setLineDash([6,6]);box(c,X-24,122,48,48,10,null,'#e8574b',3);c.restore()}}
  H.kid('girl',30,300,150);say(c,v==null?'أنا جاهز… أنتظر!':ok?'انطلقتُ!':v==='h'?'عدتُ إلى البيت؟':'أين ذهب الأمر؟',v?400:390,330,-1,20)},
 2(c,s,H){grass(c);[[40,80],[210,70],[290,430],[110,440],[520,440],[350,110]].forEach(q=>tree(c,q[0],q[1]));fort(c,ROW(5)[0],306,128,'بيت مريم');box(c,ROW(7)[0]-44,262,88,8,3,'#b9794a',NAVY,2);box(c,ROW(7)[0]-44,284,88,8,3,'#b9794a',NAVY,2);[-40,0,40].forEach(q=>box(c,ROW(7)[0]+q-4,252,8,50,3,'#b9794a',NAVY,2));
  const P=R(0,7);cells(c,P,74);for(let i=1;i<8;i++)num(c,i,P[i][0]+24,P[i][1]+24,16);tag(c,'البداية',P[0][0]+4,412,15);
  const v=s.n,ok=pick(v,'5'),w=walk(R(0,v==='3'?3:v==='5'?5:v==='7'?7:0),since('n',v));H.emoji('🐐',ROW(7)[0]+14,268,46);
  mini(c,w,{mood:v==null?'think':!w.done?'happy':ok?'happy':'shock',armL:ok&&w.done?2.4:.35,armR:ok&&w.done?2.4:.35});say2(c,v==null?'كم خطوة؟':!w.done?'خطوة… خطوة…':ok?'وصلت إلى البيت!':v==='3'?'أين البيت؟':'هذه ليست مريم!',w)},
 3(c,s,H){room(c,'#ffe9d2','#fff5e6','#e8b98a');win(c,420,60,110,120);const P=R(0,7);cells(c,P,74);box(c,ROW(2)[0]-36,262,72,12,4,'#b9794a',NAVY,3);box(c,ROW(2)[0]-28,274,8,34,2,'#8f5a34',NAVY,2);box(c,ROW(2)[0]+20,274,8,34,2,'#8f5a34',NAVY,2);box(c,ROW(7)[0]+26,180,40,210,4,'#c98d55',NAVY,3);
  const v=s.k,ok=pick(v,'3'),w=walk(v==='3'?R(5,2):v==='1'?R(5,4):v==='f'?R(5,7):[ROW(5)],since('k',v),.5),got=ok&&w.done;if(!got){box(c,ROW(2)[0]-18,238,36,24,4,'#ff6f91',NAVY,2.5)}
  for(let i=1;i<4;i++)num(c,i,ROW(5-i)[0]+24,374,16);
  mini(c,w,{mood:v==null?'think':!w.done?'happy':ok?'happy':'shock',armL:got?2.4:.35,armR:got?2.4:.35,hand:got?(d,q)=>{if(q===1)box(d,-16,44,34,42,5,'#ff6f91',NAVY,3)}:null});say2(c,v==null?'الدفتر خلفي!':!w.done?'إلى الخلف… بحذر'.replace(v==='f'?'إلى الخلف… بحذر':'\u0000','إلى الأمام…'):ok?'أمسكتُ الدفتر!':v==='1'?'ما زال بعيدًا':'آي! الجدار!',w);H.kid('boy',566,30,130)},
 4(c,s,H){grass(c);[[60,90],[250,420],[480,430],[640,400],[90,420],[300,80],[440,90]].forEach(q=>tree(c,q[0],q[1]));const X=360,A=[[X,420],[X,338],[X,256]],L=[1,2,3].map(i=>[X-82*i,256]),D=[1,2,3].map(i=>[X+82*i,256]);fort(c,114,212,126,'الصف');oval(c,612,190,70,30,'#4fb8f0','#d9b98a',5);H.emoji('🦆',618,176+Math.sin(T()*2)*3,42);cells(c,A.concat(L,D),74);
  c.save();c.translate(X,190);icon(c,'f',0,0,40,true,'rgba(255,255,255,.9)');c.restore();
  const v=s.t,ok=pick(v,'l'),e=since('t',v),w=walk(v==='l'?[A[2],...L]:v==='r'?[A[2],...D]:v==='b'?[A[2],A[1],A[0]]:[A[2]],e,.5);
  mini(c,w,{back:v==null,mood:v==null||!w.done?'happy':ok?'happy':'shock',armL:ok&&w.done?2.4:.35,armR:ok&&w.done?2.4:.35});tag(c,'يسار',150,330,17);tag(c,'يمين',570,330,17);if(v)say(c,!w.done?'أنعطف الآن…':ok?'وصلت إلى الصف!':v==='r'?'مرحبًا يا بطّة!':'عدتُ إلى الوراء؟',Math.max(140,Math.min(580,w.x)),w.y-134<40?44:w.y-134,w.x>360?1:-1,18)},
 5(c,s,H){room(c,'#dff3e4','#f5fbf3','#c9b08a');box(c,180,50,250,120,8,'#2f6b4f','#b9794a',8);H.text('أهلًا يا خُطوة',305,108,26,'#fff');const P=R(1,7);cells(c,P,74);box(c,0,190,34,200,0,'#c98d55',NAVY,3);H.emoji('🪑',ROW(3)[0],286,50);H.kid('girl',ROW(5)[0]+40,34,130);
  const v=s.o,ok=pick(v,'good'),e=since('o',v),p=v==='good'?R(1,5).concat(R(4,3)):v==='bad'?[ROW(1),[62,350],[62,350]].concat(R(1,4)):v==='half'?R(1,5):[ROW(1)],w=walk(p,e,.42),book=!(v==='good'&&e>4*.42)&&!(v==='half'&&w.done);
  mini(c,w,{mood:v==null?'think':!w.done?'happy':ok?'happy':'shock',armL:ok&&w.done?2.4:.35,hand:book?(d,q)=>{if(q===1)box(d,-16,44,34,42,5,'#ff6f91',NAVY,3)}:null});if(!book)box(c,ROW(5)[0]+78,136,32,40,5,'#ff6f91',NAVY,3);
  strip(c,v==='good'?['f','f','f','f','b','b']:v==='bad'?['b','b','f','f','f','f']:v==='half'?['f','f','f','f']:['?','?','?','?','?','?'],360,438,{z:42});if(v&&w.done)say2(c,ok?'سلّمتُ الدفتر وجلست!':v==='bad'?'صدمتُ الجدار أولًا!':'أين أجلس الآن؟',w)},
 6(c,s,H){finale(c,H,2,'تُرس الأوامر')}
};
const story={lesson:'الصف الأول · الفصل الثاني · الدرس ١.٢',topic:'تنفيذ مهمة بسيطة · خُطوة، الحلقة ٢',file:'turs-alawamir',back:'https://alyahmedi352-star.github.io/abeer/',
 title:'دفتر مريم الهارب',
 intro:'نسيت مريم دفترها في البيت! قال خُطوة: «سأحضره وحدي، لكن أعطياني الأوامر». في صدره لوحة فيها أوامر: أمام، وخلف، ويمين، ويسار.',
 pages:[
  {title:'لماذا لا يتحرّك؟',text:'وضع سالم ثلاثة أوامر في اللوحة، لكن خُطوة بقي واقفًا ينتظر.',q:'أيّ زر ننقره لينفّذ خُطوة الأوامر؟',
   groups:[{key:'b',need:'p',options:[['h','🏠 الصفحة الرئيسية','ظنّ خُطوة أنه عاد إلى البيت! هذا الزر لا ينفّذ الأوامر.'],['p','▶ زر التشغيل','أحسنت! زر التشغيل ينفّذ الأوامر المرتّبة.'],['d','⌫ حذف أمر','اختفى أمر من اللوحة! نريد تنفيذ الأوامر لا حذفها.']]}]},
  {title:'كم خطوة إلى البيت؟',text:'قالت مريم: «كل مربع يساوي خطوة. عُدّ المربعات حتى باب البيت».',q:'كم أمر «أمام» يحتاج خُطوة؟',
   groups:[{key:'n',need:'5',options:[['3','٣ أوامر','توقّف خُطوة قبل البيت! عُدّ المربعات مرة أخرى.'],['7','٧ أوامر','تجاوز خُطوة البيت ووصل إلى العنزة! الأوامر أكثر من اللازم.'],['5','٥ أوامر','رائع! خمسة مربعات تساوي خمسة أوامر.']]}]},
  {title:'الدفتر خلفه!',text:'دخل خُطوة البيت ومشى بسرعة، فتجاوز الطاولة. الدفتر الآن خلفه بثلاثة مربعات.',q:'ماذا نقول لخُطوة؟',
   groups:[{key:'k',need:'3',options:[['3','تحرّك إلى الخلف ٣ مرات','أحسنت! كل أمر يساوي خطوة واحدة.'],['1','تحرّك إلى الخلف مرة واحدة','رجع خطوة واحدة فقط! الدفتر يبعد ثلاثة مربعات.'],['f','تحرّك إلى الأمام ٣ مرات','اصطدم بالجدار! الدفتر خلفه، لا أمامه.']]}]},
  {title:'عند المفترق',text:'خرج خُطوة ومعه الدفتر، ووصل إلى مفترق الطريق. الصف في جهة اليسار.',q:'أيّ أمر نعطيه؟',
   groups:[{key:'t',need:'l',options:[['r','↪ دُر يمينًا','وصل إلى بركة البطّة! الصف في الجهة الأخرى.'],['l','↩ دُر يسارًا','ممتاز! دار خُطوة يسارًا ووصل إلى الصف.'],['b','⬇ إلى الخلف','رجع خُطوة من حيث جاء! الصف جهة اليسار.']]}]},
  {title:'المهمة الأخيرة',text:'قالت مريم: «سلّمني الدفتر، ثم ارجع إلى كرسيّك». مريم على بُعد ٤ خطوات، ثم يرجع خطوتين.',q:'اختر الأوامر بالترتيب الصحيح.',
   groups:[{key:'o',need:'good',options:[['bad','٢ إلى الخلف، ثم ٤ إلى الأمام','صدم الجدار أولًا، ثم توقّف قبل مريم! الترتيب مهم.'],['half','٤ إلى الأمام فقط','سلّم الدفتر وبقي واقفًا! نسينا أوامر الرجوع إلى الكرسي.'],['good','٤ إلى الأمام، ثم ٢ إلى الخلف','رائع! نفّذ خُطوة المهمة كاملة وبالترتيب.']]}]}
 ],
 end:{title:'مهمة ناجحة!',text:'فتحت مريم دفترها وقالت: «شكرًا يا خُطوة!» لمع تُرس الأوامر، وبقي تُرسان. ثم قال خُطوة: «الآن سأذهب إلى المكتبة وحدي»… لكنه وصل إلى المقصف! ماذا حدث؟ يتبع…'},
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
 const go=()=>{const c=cv.getContext('2d');c.setTransform(2,0,0,2,0,0);Q[0](c,{},mkH(c));im.style.objectFit='contain';im.alt='خُطوة ينطلق لإحضار دفتر مريم';im.src=cv.toDataURL('image/jpeg',.9);if(n++<6)setTimeout(go,n*250)};
 (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go)})();
/* حركة لطيفة: يُعاد رسم المشهد، وتتوقف إذا طلب الجهاز تقليل الحركة */
if(!still)(function loop(l){let last=0;const f=t=>{if(t-last>40&&step>0&&!document.hidden){last=t;const p=document.getElementById('pic');if(p&&p.tagName==='CANVAS')drawPic(p)}requestAnimationFrame(f)};requestAnimationFrame(f)})();
})();
