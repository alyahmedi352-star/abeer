/* واجهة الهاتف: شريط سفلي، شبكة الأقسام، وتثبيت المنصة على الهاتف. لا تقرأ من قاعدة البيانات ولا تغيّر نظام الحفظ */
(function(){
  var mq=matchMedia('(max-width:760px)'), $=function(s){return document.querySelector(s)};
  var alone=function(){return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true};
  var ls=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
  var ua=navigator.userAgent, IOS=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var INAPP=/FBAN|FBAV|Instagram|Snapchat|Line\/|TikTok|musical_ly|; wv\)/i.test(ua), URL0='https://alyahmedi352-star.github.io/abeer/';
  var IC={home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',les:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M10 8l5 2.500-5 2.500zM8 21h8"/>',hw:'<path d="M9 11l3 3 8-9M20 12v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h8"/>',bag:'<path d="M5 8h14l1 12H4zM9 8V6a3 3 0 0 1 6 0v2"/>',all:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'};
  var svg=function(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>'};
  var links=function(){return [].slice.call(document.querySelectorAll('.sidenav .sn-list a.sn'))};
  var route=function(){return location.hash.replace(/^#/,'')||'home'};
  function nav(){
    var n=$('#mbNav'), L=links(), show=mq.matches&&L.length>1; document.body.classList.toggle('mb-on',show);
    if(!show){ if(n) n.remove(); return }
    var has=function(h){return L.some(function(a){return a.getAttribute('href')===h})};
    var g=['#g1','#g3'].filter(has), les=g.length===1?g[0]:'#lessons', r='#'+route();
    var it=[['#home','home','الرئيسية'],[les,'les','الدروس'],['#homework','hw','الواجبات'],['#bag','bag','إنجازاتي']].filter(function(x){return x[0]==='#home'||has(x[0])});
    var h=it.map(function(x){return '<a href="'+x[0]+'"'+(r===x[0]?' class="on" aria-current="page"':'')+'>'+svg(x[1])+'<span>'+x[2]+'</span></a>'}).join('')+'<button type="button" id="mbAll">'+svg('all')+'<span>الأقسام</span></button>';
    if(!n){ n=document.createElement('nav'); n.id='mbNav'; n.setAttribute('aria-label','التنقل السريع'); document.body.appendChild(n) }
    if(n._h!==h){ n._h=h; n.innerHTML=h; n.style.gridTemplateColumns='repeat('+(it.length+1)+',1fr)'; $('#mbAll').onclick=function(){var b=$('.sn-burger'); if(b) b.click()} }
  }
  function grid(){
    var v=$('#view'), home=route()==='home', L=links(), show=mq.matches&&home&&v&&v.querySelector('.tiles')&&L.length>1, g=$('#mbGrid');
    document.body.classList.toggle('mb-home',!!show);
    if(!show){ if(g) g.remove(); var o=$('#mbIns'); if(o) o.remove(); return }
    var h='<h2>أقسام المنصة</h2><div class="g">'+L.filter(function(a){return a.getAttribute('href')!=='#home'}).map(function(a){
      var c=a.querySelector('.sc'), n=c&&c.textContent.trim(), i=a.querySelector('.si').cloneNode(true), b=i.querySelector('b'); if(b) b.remove();
      return '<a href="'+a.getAttribute('href')+'">'+i.outerHTML+'<span>'+a.querySelector('.st').innerHTML+'</span>'+(n&&!/^[0٠]$/.test(n)?'<small class="n">'+n+'</small>':'')+'</a>'}).join('')+'</div>';
    if(!g||g.parentNode!==v){ if(g) g.remove(); g=document.createElement('section'); g.id='mbGrid'; v.insertBefore(g,v.firstChild) }
    if(g._h!==h){ g._h=h; g.innerHTML=h }
    var s=$('#mbIns'), off=alone()||(+ls('abeer.insX')||0)>Date.now();
    if(off){ if(s) s.remove() } else if(!s||s.parentNode!==v){ if(s) s.remove(); s=document.createElement('div'); s.id='mbIns';
      s.innerHTML='<img src="app-192.png" alt=""><b>نزّل المنصة على هاتفك</b><button type="button" class="go">تنزيل</button><button type="button" class="x" aria-label="إخفاء">✕</button>';
      s.querySelector('.go').onclick=install; s.querySelector('.x').onclick=function(){ ls('abeer.insX',String(Date.now()+7*864e5)); s.remove() }; v.insertBefore(s,g.nextSibling) }
  }
  /* نافذة التثبيت: تظهر خطوات جهاز الزائر وحده */
  function prompt0(){ try{ return deferredPrompt }catch(e){ return null } }
  function sheet(){
    var d=document.createElement('dialog'); d.id='mbSh'; d.setAttribute('aria-label','تنزيل المنصة على الهاتف');
    var step=function(n,t){return '<li><i>'+n+'</i><span>'+t+'</span></li>'}, k=function(t){return '<b class="k">'+t+'</b>'}, body, p=prompt0();
    if(alone()) body='<p>المنصة مثبّتة على جهازك وتعمل الآن كتطبيق ✓</p>';
    else if(INAPP) body='<ol>'+step(1,'أنت داخل تطبيق آخر. انسخ الرابط بالزر أدناه.')+step(2,'افتح '+k(IOS?'Safari':'Chrome')+' والصق الرابط.')+step(3,'اضغط زر '+k('تنزيل')+' من جديد.')+'</ol><button class="a" data-a="copy">نسخ رابط المنصة</button>';
    else if(IOS) body='<ol>'+step(1,'اضغط زر المشاركة '+k('<svg viewBox="0 0 24 24"><path d="M12 3v12M8 6.500L12 3l4 3.500M7 10H5v11h14V10h-2"/></svg>')+' في المتصفح. قد تجده داخل زر النقاط الثلاث.')+step(2,'مرّر القائمة واختر '+k('إضافة إلى الشاشة الرئيسية'))+step(3,'اضغط '+k('إضافة')+' فتظهر أيقونة المنصة بين تطبيقاتك.')+'</ol>';
    else if(p) body='<p>تظهر أيقونة المنصة بين تطبيقاتك، وتفتحها بلمسة واحدة.</p><button class="a" data-a="go">تنزيل الآن</button>';
    else body='<ol>'+step(1,'افتح المنصة في متصفح '+k('Chrome')+' واضغط قائمة النقاط الثلاث '+k('⋮'))+step(2,'اختر '+k('تثبيت التطبيق')+' أو '+k('إضافة إلى الشاشة الرئيسية'))+step(3,'اضغط '+k('تثبيت')+' فتظهر أيقونة المنصة بين تطبيقاتك.')+'</ol>';
    d.innerHTML='<style>#mbSh{border:0;border-radius:24px;padding:22px 20px;width:min(430px,calc(100vw - 28px));background:#fff;color:#2C1A5C;font:700 1.05rem/1.7 Tajawal,Cairo,Tahoma,sans-serif;direction:rtl;text-align:center}#mbSh::backdrop{background:rgba(20,10,45,.6)}#mbSh img{width:92px;height:92px;border-radius:22px;display:block;margin:0 auto 8px}#mbSh h2{font-size:1.4rem;margin:0 0 6px;color:#4A2C8F}#mbSh p{margin:6px 0 14px}#mbSh ol{list-style:none;margin:12px 0 14px;padding:0;text-align:start;display:grid;gap:10px}#mbSh li{display:flex;gap:10px;align-items:flex-start;background:#F5EFF7;border-radius:14px;padding:10px 12px}#mbSh li i{font-style:normal;flex:none;width:30px;height:30px;border-radius:50%;background:#4A2C8F;color:#fff;display:grid;place-items:center}#mbSh .k{background:#fff;border:1px solid #CDBBE4;border-radius:8px;padding:0 8px;display:inline-block;line-height:1.7}#mbSh .k svg{width:20px;height:20px;vertical-align:-4px;fill:none;stroke:#1674D1;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}#mbSh button{font:inherit;font-weight:900;width:100%;min-height:50px;border:0;border-radius:14px;cursor:pointer}#mbSh .a{background:#FFD166;color:#2A1C05;margin-bottom:8px}#mbSh .c{background:#EDE4F6;color:#4A2C8F}</style><img src="app-192.png" alt=""><h2>عالمي الرقمي على هاتفك</h2>'+body+'<button class="c" data-a="x">إغلاق</button>';
    document.body.appendChild(d); d.addEventListener('close',function(){d.remove()});
    d.addEventListener('click',function(e){ var b=e.target.closest('[data-a]'); if(!b){ if(e.target===d) d.close(); return } var a=b.dataset.a;
      if(a==='x') d.close(); if(a==='go'){ d.close(); ask() }
      if(a==='copy') (navigator.clipboard?navigator.clipboard.writeText(URL0):Promise.reject()).then(function(){b.textContent='تم النسخ ✓'}).catch(function(){b.textContent=URL0}) });
    d.showModal(); }
  function ask(){ var p=prompt0(); if(!p) return sheet(); p.prompt(); try{ deferredPrompt=null }catch(e){} }
  function install(){ prompt0()?ask():sheet() }
  var ib=$('#install'); if(ib){ var old=ib.onclick; ib.onclick=function(e){ return mq.matches||IOS?install():old.call(this,e) }; if(alone()) ib.hidden=true, ib.style.display='none' }
  addEventListener('appinstalled',function(){ ls('abeer.insX',String(Date.now()+3650*864e5)); grid() });
  /* رابط التثبيت المباشر: index.html?install */
  if(/[?&]install\b/.test(location.search)&&!alone()) setTimeout(function(){ if(!$('#mbSh')) sheet() },1600);
  /* متابعة تغيّر الصفحة */
  var t; function up(){ clearTimeout(t); t=setTimeout(function(){ nav(); grid() },40) }
  new MutationObserver(up).observe($('#view'),{childList:true});
  new MutationObserver(function(m){ if(m.some(function(x){return !(x.target.closest&&x.target.closest('#mbNav,#mbGrid,#mbIns'))})) up() }).observe(document.body,{childList:true});
  document.addEventListener('focusin',function(e){ document.body.classList.toggle('mb-typing',/^(INPUT|TEXTAREA)$/.test(e.target.tagName)&&!/button|checkbox|radio|range/.test(e.target.type)) });
  document.addEventListener('focusout',function(){ document.body.classList.remove('mb-typing') });
  addEventListener('hashchange',up); (mq.addEventListener?mq.addEventListener('change',up):mq.addListener(up)); up();
  var sn=setInterval(function(){ var x=$('.sidenav'); if(x){ clearInterval(sn); new MutationObserver(up).observe(x,{childList:true,subtree:true}); up() } },400);
})();
