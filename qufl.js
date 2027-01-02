/* قفل الصف والفصل للقصص وكتاب الطالب: كل طالب يفتح محتوى صفه، والفصل المفتوح فقط.
   المعلمة والمشرفون (بعد دخولهم المنصة على الجهاز نفسه) يفتحون كل شيء. النسخ المنزّلة على الجهاز لا تتأثر.
   عند تغيير موعد الفصل الثاني عدّل التاريخ في السطر التالي. */
(function () {
  var SEM_SWITCH = Date.parse('2027-01-31T00:00:00+04:00');
  if (!/^http/.test(location.protocol)) return;
  var get = function (k) { try { return localStorage.getItem(k) } catch (e) { return null } };
  if (get('abeer.st') === '1') return;
  var page = location.pathname.split('/').pop().replace(/\.html$/, ''), d = (location.search.match(/[?&]d=([\w-]+)/) || [])[1] || '', g = '', sem = 1;
  if (page === 'kitab' || page === 'kitab3d') { var m = d.match(/^(g[13])(s2)?-/); if (!m) return; g = m[1]; sem = m[2] ? 2 : 1 }
  else { if (!d && page !== 'map1' && page !== 'map2' && page !== 'madina') return; g = page === 'map2' || page === 'madina' ? get('abeer.g') || 'g1' : page === 'story3' ? 'g3' : 'g1'; sem = page === 'map2' || page === 'madina' || /^f2-/.test(d) ? 2 : 1 }
  var my = get('abeer.g'), now = Date.now() >= SEM_SWITCH ? 2 : 1, msg = '';
  if (my && my !== g) msg = 'هذا المحتوى ليس لصفك';
  else if (sem !== now) msg = sem === 2 ? 'يُفتح هذا المحتوى يوم 31 يناير 2027' : 'محتوى الفصل الدراسي الأول مغلق';
  if (!msg) return;
  try { window.stop() } catch (e) {}
  document.documentElement.innerHTML = '<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>عالمي الرقمي</title></head><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#EEF3F4;font-family:Tajawal,Tahoma,Arial,sans-serif;color:#173F55;text-align:center"><div style="background:#fff;border-radius:24px;padding:34px 26px;margin:18px;max-width:420px;box-shadow:0 12px 34px rgba(23,63,85,.14)"><div style="font-size:56px;line-height:1">🔒</div><h1 style="font-size:1.35rem;margin:14px 0 20px">' + msg + '</h1><a href="index.html" style="display:inline-block;background:#D9A64E;color:#2A1C05;font-weight:800;text-decoration:none;border-radius:14px;padding:12px 24px">العودة إلى المنصة</a></div></body>';
})();
