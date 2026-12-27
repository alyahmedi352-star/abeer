/* الفصل الثاني — الصف الأول — الدرس 2.8 — سلسلة «استوديو سالم ومريم» اللقطة 8
   تعمل على محرّك story2.html دون تعديله: story2.html?d=f2-2-8 */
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
/* ═══ استوديو سالم ومريم: منصة ينفّذ عليها الأبطال اللبنات ═══ */
const G=30,SX=150,SY=22,SW=552,SH=306,X=q=>SX+21+q*G,Y=q=>SY+18+q*G;
const BC={f:'#3aa6e8',b:'#3aa6e8',u:'#3aa6e8',d:'#3aa6e8',j:'#3aa6e8',r:'#3aa6e8',l:'#3aa6e8',s:'#f39a2e',go:'#f7c71f','?':'#eef1f8'};
function flag(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);path(c,[[-9,13],[-9,-13]],null,'#1c6b38',4,true);path(c,[[-8,-13],[13,-11],[8,-4],[13,3],[-8,2]],'#2fa84f','#1c6b38',2);c.restore()}
function sym(c,k,x,y,z,n){const w='#fff';c.save();c.translate(x,y);c.scale(z/40,z/40);
 if('fbud'.includes(k)&&k.length===1){c.rotate({f:0,b:Math.PI,u:-Math.PI/2,d:Math.PI/2}[k]);path(c,[[-13,0],[8,0]],null,w,7,true);path(c,[[1,-10],[13,0],[1,10]],null,w,7,true)}
 if(k==='j'){c.beginPath();c.moveTo(-10,14);c.lineTo(-10,-2);c.arc(0,-2,10,Math.PI,0);c.lineTo(10,6);shape(c,null,w,6.5);path(c,[[1,2],[10,13],[19,2]],w,w,2)}
 if(k==='r'||k==='l'){if(k==='l')c.scale(-1,1);c.beginPath();c.arc(0,1,11,-.2*Math.PI,1.25*Math.PI);c.restore();c.save();c.translate(x,y);c.scale(z/40*(k==='l'?-1:1),z/40);c.beginPath();c.arc(0,1,11,.15*Math.PI,1.72*Math.PI);shape(c,null,w,6);path(c,[[3,-17],[17,-9],[4,-1]],w,w,2)}
 if(n==='?')n=1;if(k==='s')for(let i=0;i<n;i++)path(c,[[-8+i*11-(n-1)*5.5,-11],[2+i*11-(n-1)*5.5,0],[-8+i*11-(n-1)*5.5,11]],null,w,5.5,true);
 if(k==='go')flag(c,0,0,1);if(k==='?'){c.restore();num(c,'؟',x,y,z*.6,'#8d97c9');return}c.restore()}
const SPD={1:'منخفضة',2:'متوسطة',3:'عالية'};
/* شريط اللبنات من اليسار إلى اليمين كما في التطبيق */
function blocks(c,a,x,y,o){o=o||{};let z=o.z||56;const mw=o.w||520;if(a.length*(z+3)>mw)z=mw/a.length-3;const g=z+3,w=a.length*g,x0=o.left?x:x-w/2;a.forEach((q,i)=>{const k=q[0],px=x0+i*g,col=BC[k];
  if(i<a.length-1){oval(c,px+z+2,y,7,7,col)}box(c,px,y-z/2,z,z,k==='go'?[z/2,8,8,z/2]:10,col,o.bad===i?'#e8574b':o.good===i?'#1c7a3c':'rgba(20,35,70,.25)',o.bad===i||o.good===i?6:2);if(i>0)oval(c,px+1,y,6,6,BC[a[i-1][0]]);
  sym(c,k,px+z/2,y-(q[1]&&k!=='go'?z*.08:0),z*.66,q[1]);if(q[1]!=null&&k!=='go'){const t=k==='s'?(SPD[q[1]]||'؟'):q[1];box(c,px+(k==='s'?1:z*.2),y+z/2-9,k==='s'?z-2:z*.6,19,9,'#fff','rgba(20,35,70,.35)',1.5);num(c,t,px+z/2,y+z/2+1,k==='s'?12:15,NAVY)}
  if(o.act===i){c.save();c.globalAlpha=.9;box(c,px-3,y-z/2-3,z+6,z+6,13,null,GOLD,5);c.restore()}})}
/* المنفّذ: يعيد موضع الكائن عند الزمن e */
function run(p,at,e,o){let x=at[0],y=at[1],r=(o&&o.rot)||0,sp=2,t=e,act=-1,done=true,jy=0,sh=0;const F={1:2,2:1,3:.5};p=p||[];
 for(let i=0;i<p.length;i++){const[k,n]=p[i];if(k==='s'){sp=n;continue}if(k==='go')continue;const D=(k==='x'?.5:k==='w'?n:k==='j'?.55+n*.08:'rl'.includes(k)?.12*n:.13*n)*(k==='w'||k==='x'?1:F[sp]);const q=Math.min(1,t/D);
  if(k==='f')x+=n*q;if(k==='b')x-=n*q;if(k==='u')y-=n*q;if(k==='d')y+=n*q;if(k==='r')r+=n*30*q;if(k==='l')r-=n*30*q;if(k==='j'&&q<1)jy=-n*4*q*(1-q);if(k==='x'&&q<1)sh=Math.sin(q*30)*.18;
  t-=D;if(q<1){act=i;done=false;break}}return{x:x+sh,y:y+jy,r,act,done,sp}}
const SP={bot(c,z,m){bot(c,0,114*z*.36,z*.36,Object.assign({noShadow:true,mood:'happy',armL:.4,armR:.4},m))},
 fly(c,z){c.save();c.scale(z,z);oval(c,-9,-9,12,6,'rgba(200,225,255,.85)',NAVY,1.5);oval(c,9,-9,12,6,'rgba(200,225,255,.85)',NAVY,1.5);oval(c,0,2,9,12,'#39415c',NAVY,2);oval(c,-5,-9,4,4,'#d8433a');oval(c,5,-9,4,4,'#d8433a');c.restore()},
 cam(c,z){c.save();c.scale(z,z);path(c,[[-14,38],[0,8],[14,38]],null,NAVY,5,true);path(c,[[0,8],[0,38]],null,NAVY,5,true);box(c,-24,-16,42,28,6,'#39415c',NAVY,3);path(c,[[18,-8],[32,-15],[32,11],[18,4]],'#59b7ff',NAVY,3);oval(c,-12,-24,10,10,'#8d97a8',NAVY,3);oval(c,8,-24,10,10,'#8d97a8',NAVY,3);oval(c,-14,-6,4,4,'#e8574b');c.restore()},
 house(c,z){c.save();c.scale(z,z);box(c,-26,-6,52,40,3,'#ffd9a0',NAVY,3);path(c,[[-34,-4],[0,-34],[34,-4]],'#e8574b',NAVY,3);box(c,-8,10,16,24,[8,8,0,0],'#8f5a34',NAVY,2.5);c.restore()},
 rock(c,z){c.save();c.scale(z,z);path(c,[[-22,14],[-16,-10],[2,-18],[20,-6],[24,14]],'#a9b0bd',NAVY,3);path(c,[[-8,-6],[2,-12]],null,'#dfe3ea',3,true);c.restore()}};
const FLIP='🐟🐠🐡🐧🐘🦓🐍🦆🐒🐸🐢🦅🐫🤿';
function sprite(c,H,s,x,y,r,z,m){c.save();c.translate(x,y);c.rotate(r*Math.PI/180);if(SP[s])SP[s](c,z||1,m);else{if(FLIP.includes(s))c.scale(-1,1);H.emoji(s,0,0,(z||1)*50)}c.restore()}
/* الخلفيات */
function sky(c,a,b){const g=c.createLinearGradient(0,SY,0,SY+SH);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(SX,SY,SW,SH)}
const FL=SY+SH;function hill(c,y,h,f,n){c.beginPath();c.moveTo(SX,FL);c.lineTo(SX,y);for(let i=0;i<n;i++){const w=SW/n;c.quadraticCurveTo(SX+w*(i+.5),y-h*(i%2?1:.6),SX+w*(i+1),y)}c.lineTo(SX+SW,FL);c.closePath();shape(c,f)}
const BG={
 none(c){c.fillStyle='#f4f1fa';c.fillRect(SX,SY,SW,SH)},
 grid(c){c.fillStyle='#fbfaf4';c.fillRect(SX,SY,SW,SH);c.strokeStyle='#e6e1d2';c.lineWidth=1.5;for(let i=0;i<=18;i++){c.beginPath();c.moveTo(X(i-.5),SY);c.lineTo(X(i-.5),FL);c.stroke()}for(let i=0;i<=10;i++){c.beginPath();c.moveTo(SX,Y(i-.5));c.lineTo(SX+SW,Y(i-.5));c.stroke()}},
 park(c){sky(c,'#8fd8f7','#fdf3d0');[60,200,330,440].forEach((q,i)=>{const h=[54,78,46,66][i];box(c,SX+q,SY+150-h,54,h+10,2,'#e9cf9f');for(let k=0;k<3;k++)box(c,SX+q+k*20,SY+143-h,13,9,1,'#e9cf9f')});hill(c,SY+160,26,'#7cc65a',3);c.fillStyle='#62b548';c.fillRect(SX,SY+230,SW,SH-230);tree(c,SX+46,SY+190);tree(c,SX+508,SY+186)},
 gym(c){c.fillStyle='#dfeaf6';c.fillRect(SX,SY,SW,130);for(let r=0;r<4;r++)for(let i=0;i<2;i++)box(c,SX+16+i*250,SY+22+r*26,220,16,3,r%2?'#3f6fc0':'#345ea8');c.fillStyle='#e9b04a';c.fillRect(SX,SY+130,SW,SH-130);c.fillStyle='#3f9b57';c.fillRect(SX,SY+126,SW,12);oval(c,SX+140,SY+232,64,22,null,'#fff',4);c.beginPath();c.moveTo(SX+400,SY+140);c.quadraticCurveTo(SX+330,SY+230,SX+420,FL);shape(c,null,'#fff',4);box(c,SX+520,SY+40,8,190,2,'#8d97a8',NAVY,2);box(c,SX+504,SY+34,10,62,2,'#fff',NAVY,2.5);path(c,[[SX+466,SY+88],[SX+504,SY+88]],null,'#e8574b',7,true);path(c,[[SX+470,SY+92],[SX+478,SY+120],[SX+492,SY+120],[SX+500,SY+92]],null,'#fff',3,true)},
 desert(c){sky(c,'#ffd98f','#fff1cf');oval(c,SX+450,SY+62,30,30,'#ffb627');hill(c,SY+190,56,'#edbd70',3);hill(c,SY+236,30,'#e0a552',2)},
 sea(c){sky(c,'#8fe0f5','#1b7fc0');for(let i=0;i<5;i++)path(c,[[SX+60+i*110,SY],[SX+100+i*110,SY],[SX+40+i*110,FL-30],[SX-30+i*110+20,FL-30]].map(q=>[Math.max(SX,q[0]),q[1]]),'rgba(255,255,255,.12)');hill(c,FL-24,16,'#e9cf9f',4);[[30,'#ff6f91'],[70,'#f39a2e'],[500,'#a77bff'],[530,'#ff6f91']].forEach((q,i)=>{for(let k=-1;k<2;k++){c.beginPath();c.moveTo(SX+q[0],FL-14);c.quadraticCurveTo(SX+q[0]+k*4,FL-46,SX+q[0]+k*15+Math.sin(T()*2+i)*3,FL-62);shape(c,null,q[1],7)}});for(let i=0;i<9;i++)oval(c,SX+40+i*62,SY+SH-20-((T()*22+i*53)%270),4+i%3*2,4+i%3*2,null,'rgba(255,255,255,.7)',2)},
 moon(c){c.fillStyle='#241c52';c.fillRect(SX,SY,SW,SH);for(let i=0;i<34;i++)oval(c,SX+(i*83)%SW,SY+(i*47)%190,1.8,1.8,'#fff');oval(c,SX+460,SY+64,34,34,'#3aa6e8',NAVY,2);path(c,[[SX+440,SY+56],[SX+462,SY+44],[SX+474,SY+62],[SX+452,SY+76]],'#62b548');hill(c,SY+222,18,'#c9cad6',2);[[80,262,40],[280,284,54],[470,258,34]].forEach(q=>oval(c,SX+q[0],SY+q[1],q[2],10,'#aeb0c0','#9a9cb0',2))},
 ice(c){sky(c,'#c9ecfb','#f4fcff');path(c,[[SX,SY+180],[SX+90,SY+100],[SX+170,SY+180],[SX+290,SY+84],[SX+420,SY+180],[SX+500,SY+120],[SX+SW,SY+170],[SX+SW,SY+200],[SX,SY+200]],'#a9dcf0');c.fillStyle='#f6fcff';c.fillRect(SX,SY+190,SW,SH-190);oval(c,SX+440,SY+276,90,18,'#5fc0e6','#cfeefa',4);for(let i=0;i<22;i++)oval(c,SX+(i*67)%SW,SY+((i*41+T()*20)%SH),2.6,2.6,'#fff')},
 sav(c){sky(c,'#a9def5','#fff3cf');hill(c,SY+170,24,'#a5c96a',3);c.fillStyle='#f0cf5c';c.fillRect(SX,SY+186,SW,SH-186);box(c,SX+276,SY+96,12,100,3,'#8f5a34');oval(c,SX+282,SY+86,86,22,'#5d9a3c');oval(c,SX+240,SY+100,40,13,'#6cad48');for(let i=0;i<30;i++)path(c,[[SX+(i*37)%SW,FL-4],[SX+(i*37)%SW+5,FL-20]],null,'#d3a93a',3,true)},
 city(c){sky(c,'#9fdcf5','#eaf8ff');['#f39a2e','#f6e2a0','#f7c71f','#c2503f','#d98aa8','#8fb7e0'].forEach((q,i)=>{const h=[130,150,176,142,164,120][i],x=SX+i*92;box(c,x,SY+206-h,92,h,2,q,NAVY,2);for(let a=0;a<3;a++)for(let b=0;b<3;b++)box(c,x+12+a*25,SY+222-h+b*34,15,20,2,'#eaf6ff','rgba(20,35,70,.3)',1.5)});c.fillStyle='#b9bec9';c.fillRect(SX,SY+206,SW,16);c.fillStyle='#4b5263';c.fillRect(SX,SY+222,SW,SH-222);for(let i=0;i<8;i++)box(c,SX+16+i*72,SY+264,38,6,2,'#ffd257')},
 street(c){sky(c,'#9fdcf5','#eaf8ff');c.fillStyle='#62b548';c.fillRect(SX,SY+90,SW,SH-90);c.fillStyle='#4b5263';c.fillRect(SX,SY+142,SW,72);for(let i=0;i<8;i++)box(c,SX+16+i*72,SY+175,38,6,2,'#ffd257');for(let i=0;i<5;i++)box(c,SX+305,SY+147+i*14,56,8,1,'#fff')},
 forest(c){sky(c,'#a6e3a1','#4fa65a');for(let i=0;i<7;i++)box(c,SX+20+i*84,SY,20,SH-40,2,i%2?'#6d8f4a':'#5a7d3e');hill(c,SY+214,20,'#3f8f4a',4);for(let i=0;i<8;i++)oval(c,SX+i*78,SY+8,58,30,i%2?'#3f9b46':'#58b158');path(c,[[SX,SY+146],[SX+190,SY+158],[SX+400,SY+140]],null,'#8f5a34',13,true)},
 night(c){sky(c,'#1b2350','#3b4a8c');for(let i=0;i<26;i++)oval(c,SX+(i*83)%SW,SY+(i*37)%150,1.8,1.8,'#fff');oval(c,SX+440,SY+56,24,24,'#fff3b0');oval(c,SX+452,SY+50,22,22,'#26306a');hill(c,SY+176,34,'#141b42',3);c.fillStyle='#24523f';c.fillRect(SX,SY+190,SW,SH-190);oval(c,SX+436,SY+262,108,32,'#2f62b8','#5f8fe0',4)}};
const TOOL=[['go',''],['bg',''],['re',''],['pl','']];
function tools(c,sel,ok){[['go','#eaf7ec'],['bg','#eaf4ff'],['re','#eaf4ff'],['pl','#eaf4ff']].forEach((q,i)=>{const x=42+(i%2)*62,y=232+Math.floor(i/2)*62;box(c,x-25,y-25,50,50,14,q[1],sel===q[0]?(ok?'#1c7a3c':'#e8574b'):'rgba(20,35,70,.25)',sel===q[0]?6:2);
 if(q[0]==='go')flag(c,x,y,1.05);if(q[0]==='bg'){box(c,x-16,y-12,32,25,4,'#8fd8f7','#3a6ea5',2.5);path(c,[[x-15,y+12],[x-5,y-1],[x+3,y+8],[x+9,y+2],[x+15,y+12]],'#62b548');oval(c,x+8,y-5,3.5,3.5,'#ffd257')}
 if(q[0]==='re'){c.beginPath();c.arc(x,y+1,12,-2.3,2.4);shape(c,null,'#3a6ea5',5);path(c,[[x-17,y-13],[x-2,y-12],[x-11,y]],'#3a6ea5','#3a6ea5',1)}
 if(q[0]==='pl'){oval(c,x,y,15,15,'#3a6ea5');path(c,[[x-7,y],[x+7,y]],null,'#fff',5,true);path(c,[[x,y-7],[x,y+7]],null,'#fff',5,true)}})}
function shot(c,b,f){c.save();c.beginPath();if(c.roundRect)c.roundRect(SX,SY,SW,SH,16);else c.rect(SX,SY,SW,SH);c.clip();(BG[b]||BG.none)(c);f&&f();c.restore();box(c,SX,SY,SW,SH,16,null,NAVY,4)}
const near=(t,x,y)=>{const L=t.split('\n'),w=Math.max(...L.map(q=>q.length))*9.6+40;let bx=x,by=y-66-(L.length-1)*13;if(by<SY+26){by=Math.max(SY+30,y-6);bx=x+(x>SX+SW/2?-1:1)*(w/2+58)}return[Math.max(SX+w/2+6,Math.min(SX+SW-w/2-6,bx)),by]};
function talk(c,t,x,y,z){const[a,b]=near(t,x,y);say(c,t,a,b,a>x+20?-1:1,18)}
function studio(c,s,H,pg,kc){room(c,'#efe9fb','#faf7ff','#d9cfee');box(c,SX,340,SW,124,16,'#fff',NAVY,3);H.kid(pg.kid||'boy',18,30,142);
 const v=s[pg.k],ok=v!=null&&v===pg.need,O=v!=null?(pg.o.find(q=>q[0]===v)||[])[3]||{}:{},e=since(kc,v);const bgn=typeof pg.bg==='function'?pg.bg(s):(O.bg||pg.bg);
 const A=O.act||pg.act||[{sp:pg.sp||'bot',at:pg.at,z:pg.z,p:v==null?(pg.idle||[]):(O.p||[]),rot:pg.rot,hide:pg.nob}],R=A.map(a=>run(a.p,O.at&&!a.fix?O.at:a.at,v==null&&!pg.play?(pg.end?99:0):e,{rot:a.rot})),all=R.every(q=>q.done);
 const cx={c,s,H,v,ok,e,R,all,O,X,Y};
 shot(c,bgn,()=>{pg.pre&&pg.pre(cx);if(pg.goal&&!(ok&&all&&pg.goal.eat))sprite(c,H,pg.goal.sp,X(pg.goal.at[0]),Y(pg.goal.at[1])+(pg.goal.still?0:Math.sin(T()*3)*3),0,pg.goal.z||.9);
  if(pg.ghost){c.save();c.globalAlpha=.32;sprite(c,H,pg.ghost.sp||pg.sp||'bot',X(pg.ghost.at[0]),Y(pg.ghost.at[1]),pg.ghost.r||0,pg.ghost.z||pg.z||1);c.restore()}
  A.forEach((a,i)=>{if(a.hide)return;const r=R[i],m=a.sp==='bot'?{mood:v==null?(pg.mood||'think'):!r.done?'happy':ok?'happy':(O.mood||'shock'),armL:ok&&all?2.3:.4,armR:ok&&all?2.3:.4}:null;if(a.sp==='bot'&&Math.abs(r.r%360)<1)oval(c,X(r.x),Y(bgn==='grid'||pg.flat?r.y:a.at[1])+44*(a.z||1),24,5,'rgba(20,35,70,.16)');if(r.sp===3&&!r.done)for(let k=0;k<3;k++)path(c,[[X(r.x)-60-k*9,Y(r.y)-12+k*12],[X(r.x)-36-k*4,Y(r.y)-12+k*12]],null,'rgba(255,255,255,.85)',4,true);sprite(c,H,a.sp,X(r.x),Y(r.y),r.r,a.z,m)});
  pg.post&&pg.post(cx);const t=v==null?pg.ask:all?O.s:(O.w||null);if(t){const w=O.who!=null?O.who:pg.who||0,r=R[w];if(pg.side&&v!=null)talk(c,t,X(r.x)-135,Y(r.y)+62);else talk(c,t,pg.sx!=null?pg.sx:X(r.x),pg.sy!=null?pg.sy:Y(r.y))}});
 tools(c,O.t||(v!=null&&O.p&&O.p.length&&!pg.nogo?'go':null),ok||!O.t);
 if(pg.pad)pg.pad(cx);else{const p=v==null?(pg.show||[['go'],['?']]):(O.sh||[['go']].concat((O.p||[]).filter(q=>q[0]!=='x'&&q[0]!=='w')));const act=v!=null&&!all&&!O.sh?R[0].act+1:null;blocks(c,p,SX+SW/2,398,{act,bad:O.bad,good:O.good})}
 if(ok&&all)[[SX+20,350],[SX+SW-20,350]].forEach((q,i)=>H.emoji('✨',q[0],q[1]+Math.sin(T()*3+i)*4,26))}
/* بطاقات خطوات مرقّمة من اليمين إلى اليسار */
function cards(c,H,a,ok,v){const n=a.length,g=166;a.forEach((q,i)=>{const x=SX+SW/2+(n-1)*g/2-i*g;box(c,x-72,356,144,92,14,'#fff',v==null?'#8d97c9':ok?'#2f8a57':'#e8574b',4);if(v==null)num(c,'؟',x,402,40,'#8d97c9');else{H.emoji(q[0],x,386,34);H.text(q[1],x,428,17,NAVY)}oval(c,x+66,362,14,14,NAVY);num(c,i+1,x+66,362,16,'#fff');if(i<n-1)H.text('←',x-83,402,24,NAVY)})}
function film(c,x,y,n,tot,z){const w=z||44;box(c,x-tot*w/2-8,y-24,tot*w+16,48,6,'#241c3c',NAVY,2);for(let i=0;i<tot*2;i++){box(c,x-tot*w/2+i*w/2+6,y-20,8,5,1,'#fff');box(c,x-tot*w/2+i*w/2+6,y+15,8,5,1,'#fff')}for(let i=0;i<tot;i++){const px=x+tot*w/2-(i+1)*w+3;box(c,px,y-12,w-6,24,3,i<n?GOLD:'#5a527a');num(c,i+1,px+w/2-3,y,16,i<n?NAVY:'#8d86a8')}}
function clap(c,x,y,k,o){c.save();c.translate(x,y);c.scale(k,k);box(c,-46,-18,92,60,6,'#2a2540',NAVY,3);const st=()=>{for(let i=0;i<5;i++)path(c,[[-44+i*20,-14],[-34+i*20,-14],[-26+i*20,-28],[-36+i*20,-28]],i%2?'#2a2540':'#fff')};c.save();c.translate(-46,-18);c.rotate(-(o||0));c.translate(46,18);box(c,-46,-30,92,14,3,'#2a2540',NAVY,3);for(let i=0;i<4;i++)path(c,[[-38+i*23,-17],[-27+i*23,-17],[-21+i*23,-29],[-32+i*23,-29]],'#fff');c.restore();path(c,[[-34,4],[34,4]],null,'#fff',3,true);path(c,[[-34,20],[10,20]],null,'#fff',3,true);c.restore()}
function curtain(c){const g=c.createLinearGradient(0,0,0,480);g.addColorStop(0,'#3a2468');g.addColorStop(1,'#241446');c.fillStyle=g;c.fillRect(0,0,720,480);path(c,[[360,-40],[90,440],[630,440]],'rgba(255,240,190,.13)');for(let s=0;s<2;s++)for(let i=0;i<4;i++){const x=s?720-i*26:i*26;box(c,s?x-28:x,0,28,440,[0,0,14,14],i%2?'#b3263c':'#d23a50','#7d1626',2)}for(let i=0;i<9;i++)oval(c,i*90,0,48,34,i%2?'#b3263c':'#d23a50','#7d1626',2);c.fillStyle='#8f5a34';c.fillRect(0,428,720,52);c.fillStyle='#a86c40';c.fillRect(0,428,720,8)}
function filmEnd(c,H,n,name){curtain(c);stars(c,26);bot(c,360,426,1.18,{armL:2.4,armR:2.4});clap(c,470,330,.9,.35+Math.sin(T()*4)*.2);H.kid('boy',528,190,170);H.kid('girl',62,190,170);H.text(name,360,66,30,'#ffe9a8');film(c,360,456,n,10,52)}
function opening(c,H,E){const S0=E.cover;curtain(c);S0&&S0(c,H);H.kid('boy',540,236,166);H.kid('girl',46,236,166);if(E.hello)say(c,E.hello,360,52,1,22)}
function clock(c){const x=X(8.5),y=Y(4.8);oval(c,x,y,128,128,'#fff','#c9c3dd',5);for(let i=1;i<=12;i++){const a=i*Math.PI/6-Math.PI/2;num(c,i,x+Math.cos(a)*110,y+Math.sin(a)*110,19,i%3?'#a09ab8':'#3a6ed0')}}
function finish(c){for(let i=0;i<10;i++){box(c,X(16.1)+(i%2)*10-10,SY+i*31,10,31,0,NAVY);box(c,X(16.1)+((i+1)%2)*10-10,SY+i*31,10,31,0,'#fff')}}
const RC=m=>[['🦅',1.6,2],['🦓',4.6,3],['🐍',7.8,1]].map((q,i)=>({sp:q[0],at:[1.2,q[1]],z:[1,1.5,1][i],p:m?[['s',m===2?2:q[2]],['f',14]]:[]}));
const CAST=m=>[{sp:'🐒',at:[2.6,3.2],z:1.3,p:m?[['j',2],['l',12],['f',10]]:[]},{sp:'🦋',at:[4,5.6],z:1,p:m?[['s',3],['r',12],['f',9]]:[]},{sp:'🐸',at:[3,7.4],z:1.1,p:m?[['j',2],['f',4],['j',2],['f',4]]:[]}];
function row(q,e,n,i,m){const x=SX+SW-184*(i+1)+4;q.H.emoji(m||e,x+22,402,m?34:30);blocks(q.c,[go,['s',n],['f',14]],x+42,402,{z:42,left:true})}
/* بيانات الحلقات العشر — من كتاب الطالب، الصفحات 50–97 */
const go=['go'],star=(x,y)=>({sp:'⭐',at:[x,y],z:.8,eat:true});
const wall=(c,x1,y1,x2,y2)=>{const n=Math.round(Math.hypot(x2-x1,y2-y1)/16);for(let i=0;i<n;i++)path(c,[[x1+(x2-x1)*i/n,y1+(y2-y1)*i/n],[x1+(x2-x1)*(i+1)/n,y1+(y2-y1)*(i+1)/n]],null,i%2?'#fff':'#d8433a',9,true)};
const N=8,E={topic:'التحكم بالسرعة',ar:'٢.٨',file:'laqtat-assoraa',title:'سباق تحت البحر',badge:'لقطة السرعة',alt:'خُطوة مع الأسماك قبل السباق',hello:'استعدّوا… انطلقوا!',
 cover:(c,H)=>{c.save();c.beginPath();c.rect(170,96,380,300);c.clip();const g=c.createLinearGradient(0,96,0,396);g.addColorStop(0,'#8fe0f5');g.addColorStop(1,'#1b7fc0');c.fillStyle=g;c.fillRect(170,96,380,300);oval(c,360,410,260,40,'#e9cf9f');c.restore();box(c,170,96,380,300,14,null,'#ffe9a8',5);[['🐟',160,3],['🐠',222,2]].forEach((q,i)=>{c.save();c.translate(400+((T()*40*q[2])%120),q[1]);c.scale(-1,1);H.emoji(q[0],0,0,56);c.restore()});bot(c,280,392,.9,{armL:.6,armR:2.3})},
 intro:'مشهد الأكشن! اختارت مريم خلفية البحر، وقال سالم: «سنضيف ممثلين جددًا، ونجعل كل واحد يتحرّك بسرعة مختلفة».',
 pages:[
 {title:'ممثل جديد',text:'البحر جميل لكنه فارغ. نحتاج إلى سمكة!',q:'ماذا ننقر لإضافة كائن جديد؟',k:'a',need:'pl',bg:'sea',at:[3,6.6],ask:'أنا وحدي هنا!',post:q=>{if(q.ok)sprite(q.c,q.H,'🐟',X(11)+Math.sin(T()*2)*10,Y(4),0,1.4)},o:[
  ['bg','زر الخلفية','هذا يغيّر المكان، ولا يضيف ممثلين.',{p:[],t:'bg',sh:[go],s:'أين السمكة؟'}],
  ['pl','علامة ➕','أحسنت! اخترنا السمكة من المكتبة فظهرت.',{p:[['j',2]],t:'pl',sh:[go],s:'أهلًا يا سمكة!'}],
  ['re','زر الإعادة','هذا يعيد الكائن إلى مكانه فقط.',{p:[],t:'re',sh:[go],s:'ما زلت وحدي!'}]]},
 {title:'جمل في البحر!',text:'أضاف سالم كائنًا بالخطأ… جمل تحت الماء!',q:'كيف نحذف الجمل؟',k:'b',need:'long',bg:'sea',at:[3,6.6],kid:'girl',ask:'ماذا يفعل هنا؟',post:q=>{if(!q.ok){sprite(q.c,q.H,'🐫',X(11),Y(5.4)+(q.v==='tap'?Math.sin(T()*9)*4:0),0,1.8);if(q.v==='add')sprite(q.c,q.H,'🐫',X(14.6),Y(6.4),0,1.4)}else if(q.e<1.2)q.H.emoji('💨',X(11),Y(5.4),60)},o:[
  ['tap','ننقر عليه نقرة سريعة','نظر الجمل إلينا ولم يذهب! نحتاج إلى نقرة أطول.',{p:[],sh:[go],s:'ما زال هنا!'}],
  ['add','ننقر علامة ➕','صارا جملين! هذه تضيف ولا تحذف.',{p:[],t:'pl',sh:[go],s:'جمل آخر؟!'}],
  ['long','ننقر عليه نقرة مطوّلة، ثم ✖','أحسنت! تظهر علامة ✖ فنحذف الكائن.',{p:[['j',2]],sh:[go],s:'مع السلامة!'}]]},
 {title:'أين لبنة السرعة؟',text:'اللبنات مرتّبة في فئات، ولكل فئة لون.',q:'في أيّ فئة نجد لبنة السرعة؟',k:'d',need:'c',bg:'sea',at:[3,6.6],ask:'أريد أن أسرع!',pad:q=>[['g','#f7c71f','البدء'],['m','#3a6ed0','الحركة'],['c','#f39a2e','التحكّم']].forEach((a,i)=>{const x=SX+SW-100-i*176;box(q.c,x-72,356,144,92,14,a[1],q.v===a[0]?(q.ok?'#1c7a3c':'#e8574b'):'rgba(20,35,70,.25)',q.v===a[0]?7:2);sym(q.c,{g:'go',m:'f',c:'s'}[a[0]],x,388,46,3);q.H.text(a[2],x,430,20,a[0]==='g'?NAVY:'#fff')}),o:[
  ['g','الصفراء: البدء','هنا العلم الأخضر الذي يبدأ الأوامر. جرّب لونًا آخر.',{p:[],s:'ليست هنا!'}],
  ['c','البرتقالية: التحكّم (Control)','أحسنت! في فئة التحكّم لبنة السرعة.',{p:[['s',3],['f',9]],s:'وجدتها!'}],
  ['m','الزرقاء: الحركة (Motion)','هنا لبنات المشي والقفز والدوران. جرّب لونًا آخر.',{p:[['f',2]],s:'هذه للحركة!'}]]},
 {title:'السباق الكبير',text:'السمكة الصفراء سرعتها متوسطة، والغوّاص سرعته منخفضة. نريد أن تفوز السمكة الزرقاء.',q:'أيّ سرعة نعطي السمكة الزرقاء؟',k:'e',need:'3',bg:'sea',kid:'girl',at:[1,1],act:[{sp:'🐟',at:[1.2,1.3],z:1.2},{sp:'🐠',at:[1.2,4.4],z:1.2},{sp:'🤿',at:[1.2,7.4],z:1.1}],ask:'أريد الكأس!',pre:q=>{path(q.c,[[X(16),SY],[X(16),FL]],null,'#fff',5,true);for(let i=0;i<10;i++)box(q.c,X(16)+(i%2)*9-9,SY+i*31,9,31,0,NAVY)},show:[go,['s','?'],['f',14]],o:[1,2,3].map(n=>[String(n),SPD[n],['وصلت أخيرًا! نريدها الأسرع.','وصلت مع الصفراء! نريدها أن تسبقها.','رائع! السرعة العالية جعلتها تصل أولًا.'][n-1],{sh:[go,['s',n],['f',14]],s:['وصلتُ… أخيرًا','تعادل!','أنا الأولى!'][n-1],act:[{sp:'🐟',at:[1.2,1.3],z:1.2,p:[['s',n],['f',14]]},{sp:'🐠',at:[1.2,4.4],z:1.2,p:[['s',2],['f',14]]},{sp:'🤿',at:[1.2,7.4],z:1.1,p:[['s',1],['f',14]]}]}])},
 {title:'نسخة سريعة',text:'كتبت مريم أوامر السمكة الزرقاء، وتريد الأوامر نفسها للسمكة الصفراء.',q:'ما أسهل طريقة؟',k:'g',need:'copy',bg:'sea',at:[1,1],act:[{sp:'🐟',at:[2,1.2],z:1.3},{sp:'🐠',at:[2,6.4],z:1.3}],who:1,ask:'وأنا؟',show:[go,['s',3],['f',8]],o:[
  ['copy','نسحب الأوامر إلى أيقونتها','أحسنت! نُسخت الأوامر، فتحرّكت السمكتان معًا.',{sh:[go,['s',3],['f',8]],s:'نحن معًا!',act:[{sp:'🐟',at:[2,1.2],z:1.3,p:[['s',3],['f',8]]},{sp:'🐠',at:[2,6.4],z:1.3,p:[['s',3],['f',8]]}]}],
  ['go','ننقر العلم الأخضر','تحرّكت الزرقاء وحدها! الصفراء ليس لها أوامر بعد.',{t:'go',sh:[go,['s',3],['f',8]],s:'نسيتموني!',act:[{sp:'🐟',at:[2,1.2],z:1.3,p:[['s',3],['f',8]]},{sp:'🐠',at:[2,6.4],z:1.3,p:[]}]}],
  ['del','نحذف السمكة الزرقاء','اختفت الزرقاء وأوامرها، والصفراء ما زالت واقفة!',{sh:[go],s:'أين صديقتي؟',act:[{sp:'🐟',at:[2,2.4],hide:true,p:[]},{sp:'🐠',at:[2,6.4],z:1.3,p:[]}]}]]}],
 end:['أسرع مشهد في الفيلم!','وصلت الأسماك إلى خط النهاية، وكسبتَ اللقطة الثامنة. ثم وصلت رسالة من السهول: «عندنا سباق أيضًا. من سيفوز؟» يتبع…']};
const story={lesson:'الصف الأول · الفصل الثاني · الدرس '+E.ar,topic:E.topic+' · الاستوديو، اللقطة '+String(N).replace(/\d/g,q=>'٠١٢٣٤٥٦٧٨٩'[q]),file:E.file,back:'https://alyahmedi352-star.github.io/abeer/',title:E.title,intro:E.intro,pages:E.pages.map(p=>({title:p.title,text:p.text,q:p.q,groups:[{key:p.k,need:p.need,options:p.o.map(o=>[o[0],o[1],o[2]])}]})),end:{title:E.end[0],text:E.end[1]},
 paint(c,s,st,H){const L=E.pages.length;st===0?opening(c,H,E):st>L?filmEnd(c,H,N,E.badge):studio(c,s,H,E.pages[st-1],st)}};
const Q={0:(c,s,H)=>opening(c,H,E)};
/* ألوان الصفحة تتبع ثيم المنصة المحفوظ على الجهاز، وتتبدّل معه */
(function(){const P={ocean:['#0B4F8A','#13A3A0','#06325A','#FFC857','#ECF5F8'],sapphire:['#172057','#2F5FB3','#0C1236','#FFC857','#EEF1F8'],starry:['#141E3C','#3B2F7A','#0A0F22','#8FD3FF','#EDEEF6'],dusk:['#4A2C8F','#C2457A','#2C1A5C','#FFD166','#F5EFF7'],garnet:['#6E1630','#B5523B','#420B1C','#F2CF8A','#F8EFEE'],amber:['#3B230F','#9A6420','#22130A','#FFD98A','#F7F2EA'],forest:['#0E3B2E','#2E7D5B','#072219','#F2CF8A','#EEF4F0']};
let st=document.getElementById('thm');if(!st){st=document.createElement('style');st.id='thm';document.head.append(st)}
const set=()=>{let k='dusk';try{k=JSON.parse(localStorage.getItem('abeer.pal'))||k}catch(e){}const[a,b,d,g,bg]=P[k]||P.dusk;
st.textContent=`body{background:${bg}}.art{background:linear-gradient(160deg,${b},${a} 55%,${d})}header strong,h1,#question{color:${a}}small{color:${a}}.book{border-color:${a}22}button,a.btn{color:${d};border-color:${a}33;background:${a}0f}button:hover{background:${a}1f}.primary,.primary:hover{background:${g};border-color:${g}}button[aria-pressed=true]{background:#d1eddd;border-color:#438561}button:focus-visible,a.btn:focus-visible{outline-color:${b}}`};
set();addEventListener('storage',set);addEventListener('pageshow',set);document.addEventListener('visibilitychange',set)})();
STORY2(story);
/* صورة البداية: مشهد الصندوق بدل صورة المختبر */
(function(){const cv=document.createElement('canvas');cv.width=1440;cv.height=960;const im=el('cover');let n=0;
 const go=()=>{const c=cv.getContext('2d');c.setTransform(2,0,0,2,0,0);Q[0](c,{},mkH(c));im.style.objectFit='contain';im.alt=E.alt;im.src=cv.toDataURL('image/jpeg',.9);if(n++<6)setTimeout(go,n*250)};
 (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go)})();
/* حركة لطيفة: يُعاد رسم المشهد، وتتوقف إذا طلب الجهاز تقليل الحركة */
if(!still)(function loop(l){let last=0;const f=t=>{if(t-last>40&&step>0&&!document.hidden){last=t;const p=document.getElementById('pic');if(p&&p.tagName==='CANVAS')drawPic(p)}requestAnimationFrame(f)};requestAnimationFrame(f)})();
})();
