(function(){
  var D=function(k,f){try{var v=JSON.parse(localStorage.getItem(k));return v||f}catch(e){return f}};
  var S=function(k,v){localStorage.setItem(k,JSON.stringify(v))};
  var cfg=D('aura_cfg',{name:'أورا كلينك',phone:'01000000000',wa:'201000000000',addr:'عنوان تجريبي — وسط سوهاج',hours:'السبت - الخميس: ١١ ص - ٩ م · الجمعة مغلق'});
  var SVC_DEF=[{"n": "تقويم الأسنان", "p": "8,500", "d": "تقويم معدني وشفاف، بخطة رقمية بتوريك الشكل النهائي قبل ما تبدأ.", "ico": "tooth"}, {"n": "تبييض بالليزر", "p": "1,800", "d": "جلسة واحدة، تفتيح ملحوظ من غير ألم، ومناسب قبل المناسبات.", "ico": "laser"}, {"n": "زراعة الأسنان", "p": "9,000", "d": "زراعة فورية بغرسات ألماني، ومتابعة ٦ شهور بعد العملية.", "ico": "implant"}, {"n": "حشو تجميلي", "p": "450", "d": "حشو بلون السنة، بيوقف التسوس ويحافظ على شكل الضحكة.", "ico": "star"}, {"n": "علاج جذور", "p": "1,200", "d": "علاج بالمايكروسكوب في جلسة واحدة في أغلب الحالات.", "ico": "root"}, {"n": "أسنان أطفال", "p": "350", "d": "جلسات هادية بلعب وألوان، عشان الطفل ميتخوفش من الدكتور.", "ico": "kids"}];
  var OFF_DEF=[{"t": "باكدج تبييض + تنظيف", "d": "جلسة تبييض بالليزر + تنظيف وتلميع + فحص كامل.", "o": "2,400", "p": "1,650 ج", "end": 3}, {"t": "فحص وأشعة مجانًا", "d": "لأول زيارة: فحص كامل + أشعة بانوراما + خطة علاج مكتوبة.", "o": "400", "p": "مجانًا", "end": 7}];
  var svc=D('aura_services',SVC_DEF);
  var offs=D('aura_offers',OFF_DEF);
  var pw=D('aura_pw','aura2026');
  var TXT_DEF={"t-hero-1": "ضحكتك تستحق", "t-hero-2": "لمسة أورا", "t-hero-p": "تجهيزات حديثة، تعقيم بمعايير عالمية، وفريق بيعالج ببطء واهتمام. من أول فحص لحد آخر لمسة في ضحكتك.", "t-about-h": "عيادة أسنان في سوهاج بتشتغل على راحتك", "t-about-1": "أورا كلينك اتأسست على فكرة بسيطة: المريض لازم يفهم إيه بيحصل في بقه قبل ما يبدأ. عشان كده كل حالة بتبدأ بفحص وأشعة، وشرح للسعر والخطة، وإنت اللي تقرر.", "t-about-2": "غرف مستقلة، تعقيم بأجهزة أوتوكلاف، ومواعيد بتحترم وقتك — متوسط الانتظار أقل من ١٠ دقايق.", "t-smile-h": "قبل وبعد — اسحب وشوف الفرق", "t-smile-p": "اسحب الخط على أي حالة وشوف الفرق. دي محاكاة توضيحية على صور ستوك للشكل اللي بيوصله العلاج، والنتيجة الحقيقية بنحددها بعد الفحص.", "t-serv-h": "خدمات أسنان في سوهاج بأسعار واضحة", "t-serv-p": "مفيش مفاجآت في الفاتورة: السعر بيبدأ من الرقم المكتوب، وبعد الفحص بنقولك التكلفة النهائية قبل أي خطوة.", "t-doc-h": "فريق أطباء الأسنان في أورا", "t-doc-p": "كل دكتور متخصص في مجاله، والفحص الأول بيتم معاه شخصيًا مش مع مساعد.", "t-gal-h": "صور من جوه عيادة الأسنان في سوهاج", "t-off-h": "عروض بتنتهي قريب", "t-faq-h": "أسئلة بتتكرر قبل الحجز", "t-faq-p": "الكشف، التأمين، الدفع، المواعيد، والوصول — كل حاجة المريض بيسأل عنها على الواتساب، هنا في مكان واحد.", "t-loc-h": "العيادة فين وبتدفع إزاي", "t-loc-p": "العنوان هنا تجريبي للعرض، والخريطة بتشاور على وسط سوهاج. العنوان الحقيقي بيتحط مكانه قبل التشغيل.", "t-book-h": "احجز في دقيقة", "t-book-p": "اختار الخدمة والوقت اللي يناسبك، وهنبعتلك تأكيد على الواتساب. لو محتاج مكالمة سريعة، اضغط على زرار الواتساب تحت."};
  var IMG_DEF={"im-hero-poster": "https://images.pexels.com/photos/3845981/pexels-photo-3845981.jpeg?auto=compress&cs=tinysrgb&w=1600", "im-about-poster": "https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=1400", "im-gal1": "https://images.pexels.com/photos/3845981/pexels-photo-3845981.jpeg?auto=compress&cs=tinysrgb&w=1400", "im-gal2": "https://images.pexels.com/photos/6812558/pexels-photo-6812558.jpeg?auto=compress&cs=tinysrgb&w=900", "im-gal3": "https://images.pexels.com/photos/19976573/pexels-photo-19976573.jpeg?auto=compress&cs=tinysrgb&w=900", "im-gal4": "https://images.pexels.com/photos/5622041/pexels-photo-5622041.jpeg?auto=compress&cs=tinysrgb&w=1400", "im-gal5": "https://images.pexels.com/photos/3881468/pexels-photo-3881468.jpeg?auto=compress&cs=tinysrgb&w=900", "im-sim1": "https://images.pexels.com/photos/7298633/pexels-photo-7298633.jpeg?auto=compress&cs=tinysrgb&w=1200", "im-sim2": "https://images.pexels.com/photos/14862028/pexels-photo-14862028.jpeg?auto=compress&cs=tinysrgb&w=1200", "im-sim3": "https://images.pexels.com/photos/8727478/pexels-photo-8727478.jpeg?auto=compress&cs=tinysrgb&w=1200"};
  var DOC_DEF=[{"name": "د. مريم حسن", "spec": "تقويم الأسنان", "bio": "ماجستير تقويم، ٨ سنين خبرة، ومتخصصة في التقويم الشفاف للكبار.", "img": "https://images.pexels.com/photos/6749773/pexels-photo-6749773.jpeg?auto=compress&cs=tinysrgb&w=900"}, {"name": "د. كريم فؤاد", "spec": "زراعة وجراحة", "bio": "عضو الجمعية الأوروبية لزراعة الأسنان، وأكتر من ٩٠٠ غرسة.", "img": "https://images.pexels.com/photos/32205061/pexels-photo-32205061.jpeg?auto=compress&cs=tinysrgb&w=900"}, {"name": "د. سارة منير", "spec": "تجميل وتبييض", "bio": "متخصصة في ابتسامة هوليوود والتبييض بالليزر والحشو التجميلي.", "img": "https://images.pexels.com/photos/19596247/pexels-photo-19596247.jpeg?auto=compress&cs=tinysrgb&w=900"}, {"name": "د. عمر عادل", "spec": "أسنان أطفال", "bio": "بيدرس سلوك الطفل قبل سنه، وجلساته بتخلص بضحكة مش بخوف.", "img": "https://images.pexels.com/photos/19438563/pexels-photo-19438563.jpeg?auto=compress&cs=tinysrgb&w=900"}];
  var TXT_FIELDS=[{"k": "t-hero-1", "l": "السطر الأول في العنوان", "area": false, "g": "الهيدر (أول حاجة الزائر يشوفها)"}, {"k": "t-hero-2", "l": "السطر التاني (اللي بلون ذهبي)", "area": false, "g": "الهيدر (أول حاجة الزائر يشوفها)"}, {"k": "t-hero-p", "l": "الجملة اللي تحت العنوان", "area": true, "g": "الهيدر (أول حاجة الزائر يشوفها)"}, {"k": "t-about-h", "l": "عنوان القسم", "area": false, "g": "عن العيادة"}, {"k": "t-about-1", "l": "الفقرة الأولى", "area": true, "g": "عن العيادة"}, {"k": "t-about-2", "l": "الفقرة التانية", "area": true, "g": "عن العيادة"}, {"k": "t-smile-h", "l": "عنوان القسم", "area": false, "g": "قبل وبعد"}, {"k": "t-smile-p", "l": "الوصف تحت العنوان", "area": true, "g": "قبل وبعد"}, {"k": "t-serv-h", "l": "عنوان القسم", "area": false, "g": "الخدمات"}, {"k": "t-serv-p", "l": "الوصف تحت العنوان", "area": true, "g": "الخدمات"}, {"k": "t-doc-h", "l": "عنوان القسم", "area": false, "g": "الأطباء"}, {"k": "t-doc-p", "l": "الوصف تحت العنوان", "area": true, "g": "الأطباء"}, {"k": "t-gal-h", "l": "عنوان القسم", "area": false, "g": "الصور (جاليري)"}, {"k": "t-off-h", "l": "عنوان القسم", "area": false, "g": "العروض"}, {"k": "t-faq-h", "l": "عنوان القسم", "area": false, "g": "الأسئلة الشائعة"}, {"k": "t-faq-p", "l": "الوصف تحت العنوان", "area": true, "g": "الأسئلة الشائعة"}, {"k": "t-loc-h", "l": "عنوان القسم", "area": false, "g": "الموقع والدفع"}, {"k": "t-loc-p", "l": "الوصف تحت العنوان", "area": true, "g": "الموقع والدفع"}, {"k": "t-book-h", "l": "عنوان القسم", "area": false, "g": "الحجز"}, {"k": "t-book-p", "l": "الوصف تحت العنوان", "area": true, "g": "الحجز"}];
  var IMG_FIELDS=[{"k": "im-hero-poster", "l": "الهيدر — صورة الفيديو (بتظهر قبل ما الفيديو يشتغل)"}, {"k": "im-about-poster", "l": "عن العيادة — صورة الفيديو"}, {"k": "im-gal1", "l": "جاليري ١ — غرفة العلاج"}, {"k": "im-gal2", "l": "جاليري ٢ — غرفة الأشعة"}, {"k": "im-gal3", "l": "جاليري ٣ — التجهيزات"}, {"k": "im-gal4", "l": "جاليري ٤ — جلسة علاج"}, {"k": "im-gal5", "l": "جاليري ٥ — فريق العمل"}, {"k": "im-sim1", "l": "قبل/بعد ١ — تبييض بالليزر"}, {"k": "im-sim2", "l": "قبل/بعد ٢ — حشو وتركيبات تجميلية"}, {"k": "im-sim3", "l": "قبل/بعد ٣ — تنظيف وتلميع"}];
  function merge(a,b){var o={},k;for(k in a)o[k]=a[k];for(k in (b||{}))o[k]=b[k];return o}
  var ICON_LABELS=[['tooth','ضرس'],['laser','ليزر'],['implant','زراعة'],['star','نجمة'],['root','جذر'],['kids','أطفال']];
  function icoOpts(cur){cur=cur||'tooth';return ICON_LABELS.map(function(p){
    return '<option value="'+p[0]+'"'+(p[0]===cur?' selected':'')+'>'+p[1]+'</option>'}).join('')}
  function fixSvc(list){
    return (list||[]).map(function(s,i){
      return {n:s.n||'',p:s.p||'',d:s.d||'',
              ico:s.ico||((SVC_DEF[i]&&SVC_DEF[i].ico)||'tooth')};
    });
  }
  function fixOffs(list){
    return (list||[]).map(function(o,i){
      return {t:o.t||'',d:o.d||'',o:o.o||((OFF_DEF[i]&&OFF_DEF[i].o)||''),
              p:o.p||'',end:+o.end||((OFF_DEF[i]&&OFF_DEF[i].end)||3)};
    });
  }
  svc=fixSvc(svc); offs=fixOffs(offs);
  var txt=merge(TXT_DEF,cfg.txt), imgs=merge(IMG_DEF,cfg.img);
  function freshDocs(){
    var src=(cfg.doctors&&cfg.doctors.length)?cfg.doctors:DOC_DEF;
    return src.map(function(d){return {name:d.name||'',spec:d.spec||'',bio:d.bio||'',img:d.img||''}});
  }
  var docs=freshDocs();
  var $=function(s){return document.querySelector(s)};
  function toast(t){var el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(function(){el.classList.remove('on')},2200)}
  if(!localStorage.getItem('aura_bookings')){
    var t0=new Date(), iso=function(n){var d=new Date(t0); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10)};
    S('aura_bookings',[
      {name:'منى عبد الرحمن',phone:'01122334455',service:'تبييض بالليزر',date:iso(1),time:'05:00 م',note:'',status:'new'},
      {name:'أحمد سمير',phone:'01098765432',service:'فحص وأشعة',date:iso(2),time:'12:00 م',note:'',status:'confirmed'},
      {name:'ياسمين فتحي',phone:'01233445566',service:'تقويم أسنان',date:iso(3),time:'07:00 م',note:'',status:'new'}
    ]);
  }
  function bookings(){return D('aura_bookings',[])}
  function saveB(b){S('aura_bookings',b)}

  // ---- login: auto on correct password
  var pwEl=$('#pw'), err=$('#lerr');
  pwEl.addEventListener('input',function(){
    if(pwEl.value===pw){enter();}
    else if(pwEl.value.length>=pw.length){err.textContent='كلمة السر غلط، جرّب تاني';}
    else err.textContent='';
  });
  function enter(){
    $('#login').style.display='none'; $('#app').style.display='grid'; pwEl.value='';
    render();
  }
  $('#out').onclick=function(){location.reload()};

  // ---- nav
  var titles={ov:['نظرة عامة','ملخص سريع للي بيحصل في العيادة'],bk:['الحجوزات','تابع وأكّد حجوزات المرضى'],sv:['الخدمات والأسعار','عدّل اللي يظهر على الموقع'],of:['العروض','عروض بتاريخ انتهاء'],ed:['الأطباء','الاسم، التخصص، النبذة، الصورة'],tx:['نصوص الموقع','عناوين الأقسام والفقرات'],im:['الصور','لينك كل صورة على الموقع'],st:['بيانات العيادة','الاسم، الأرقام، العنوان، المواعيد'],bk2:['نسخة احتياطية','تصدير واسترجاع البيانات']};
  document.querySelectorAll('aside nav button').forEach(function(b){
    b.onclick=function(){
      document.querySelectorAll('aside nav button').forEach(function(x){x.classList.remove('on')});
      b.classList.add('on');
      document.querySelectorAll('.view').forEach(function(v){v.classList.remove('on')});
      $('#v-'+b.dataset.v).classList.add('on');
      $('#ttl').textContent=titles[b.dataset.v][0]; $('#sub').textContent=titles[b.dataset.v][1];
      render();
    };
  });

  // ---- render
  function render(){
    readSvc(); readOffs();
    var b=bookings();
    $('#k1').textContent=b.filter(function(x){return x.status==='new'||!x.status}).length;
    $('#k2').textContent=b.filter(function(x){return x.status==='confirmed'}).length;
    $('#k3').textContent=b.length;
    $('#k4').textContent=svc.length;
    $('#lastb').innerHTML=b.slice(-5).reverse().map(function(x){
      return '<tr><td>'+esc(x.name)+'</td><td>'+esc(x.service)+'</td><td>'+esc(x.date)+' '+esc(x.time||'')+'</td><td>'+pill(x.status)+'</td></tr>';
    }).join('')||'<tr><td colspan="4" style="color:var(--dim)">مفيش حجوزات لسه</td></tr>';
    $('#bktb').innerHTML=b.map(function(x,i){
      return '<tr><td>'+esc(x.name)+'</td><td>'+esc(x.phone)+'</td><td>'+esc(x.service)+'</td><td>'+esc(x.date)+'</td><td>'+esc(x.time||'')+'</td><td>'+pill(x.status)+'</td>'+
      '<td style="white-space:nowrap"><button class="btn sm ghost" data-c="'+i+'">تأكيد</button> <button class="btn sm ghost" data-d="'+i+'">حذف</button></td></tr>';
    }).join('')||'<tr><td colspan="7" style="color:var(--dim)">مفيش حجوزات لسه — جرّب تحجز من الموقع</td></tr>';
    $('#bktb').querySelectorAll('[data-c]').forEach(function(btn){btn.onclick=function(){
      var a=bookings(); a[+btn.dataset.c].status='confirmed'; saveB(a); render(); toast('تم تأكيد الحجز');};});
    $('#bktb').querySelectorAll('[data-d]').forEach(function(btn){btn.onclick=function(){
      var a=bookings(); a.splice(+btn.dataset.d,1); saveB(a); render(); toast('تم الحذف');};});
    $('#svlist').innerHTML=svc.map(function(s,i){
      return '<div class="srow"><div class="srow-top">'+
        '<div><label>اسم الخدمة</label><input data-i="'+i+'" value="'+esc(s.n)+'"></div>'+
        '<div><label>السعر (جنيه)</label><input data-p="'+i+'" value="'+esc(s.p)+'" placeholder="السعر"></div>'+
        '<div><label>الأيقونة</label><select data-ico="'+i+'">'+icoOpts(s.ico)+'</select></div></div>'+
        '<div><label>وصف قصير</label><input data-d="'+i+'" value="'+esc(s.d)+'"></div>'+
        '<button class="del btn sm" data-x="'+i+'">حذف</button></div>';
    }).join('')||'<p style="color:var(--dim);font-size:14px">مفيش خدمات — اضغط "خدمة جديدة".</p>';
    $('#oflist').innerHTML=offs.map(function(o,i){
      return '<div class="srow"><div class="srow-top">'+
        '<div><label>اسم العرض</label><input data-i="'+i+'" value="'+esc(o.t)+'"></div>'+
        '<div><label>السعر بعد الخصم</label><input data-p="'+i+'" value="'+esc(o.p)+'" placeholder="1,650 ج"></div>'+
        '<div><label>السعر قبل الخصم</label><input data-o="'+i+'" value="'+esc(o.o)+'" placeholder="2,400"></div>'+
        '<div><label>ينتهي بعد (أيام)</label><input data-end="'+i+'" type="number" min="1" value="'+esc(o.end)+'"></div></div>'+
        '<div><label>وصف العرض</label><input data-d="'+i+'" value="'+esc(o.d)+'"></div>'+
        '<button class="del btn sm" data-x="'+i+'">حذف</button></div>';
    }).join('')||'<p style="color:var(--dim);font-size:14px">مفيش عروض — اضغط "عرض جديد".</p>';
    $('#c-name').value=cfg.name; $('#c-phone').value=cfg.phone; $('#c-wa').value=cfg.wa;
    $('#c-addr').value=cfg.addr; $('#c-hours').value=cfg.hours;
    renderDocs(); renderTx(); renderImgs();
    bindDel();
  }
  function readSvc(){
    var el=$('#svlist'); if(!el||!el.querySelector('[data-i]')) return;
    el.querySelectorAll('[data-i]').forEach(function(inp){if(svc[+inp.dataset.i])svc[+inp.dataset.i].n=inp.value});
    el.querySelectorAll('[data-p]').forEach(function(inp){if(svc[+inp.dataset.p])svc[+inp.dataset.p].p=inp.value});
    el.querySelectorAll('[data-d]').forEach(function(inp){if(svc[+inp.dataset.d])svc[+inp.dataset.d].d=inp.value});
    el.querySelectorAll('[data-ico]').forEach(function(sel){if(svc[+sel.dataset.ico])svc[+sel.dataset.ico].ico=sel.value});
  }
  function readOffs(){
    var el=$('#oflist'); if(!el||!el.querySelector('[data-i]')) return;
    el.querySelectorAll('[data-i]').forEach(function(inp){if(offs[+inp.dataset.i])offs[+inp.dataset.i].t=inp.value});
    el.querySelectorAll('[data-p]').forEach(function(inp){if(offs[+inp.dataset.p])offs[+inp.dataset.p].p=inp.value});
    el.querySelectorAll('[data-o]').forEach(function(inp){if(offs[+inp.dataset.o])offs[+inp.dataset.o].o=inp.value});
    el.querySelectorAll('[data-d]').forEach(function(inp){if(offs[+inp.dataset.d])offs[+inp.dataset.d].d=inp.value});
    el.querySelectorAll('[data-end]').forEach(function(inp){if(offs[+inp.dataset.end])offs[+inp.dataset.end].end=+inp.value||3});
  }
  function renderDocs(){
    var el=$('#doclist'); if(!el) return;
    el.innerHTML=docs.map(function(d,i){
      return '<div class="drow"><img class="thumb" src="'+esc(d.img)+'" alt="">'+
        '<div class="dfields">'+
          '<div class="row2"><div><label>الاسم</label><input data-df="name" data-di="'+i+'" value="'+esc(d.name)+'"></div>'+
          '<div><label>التخصص</label><input data-df="spec" data-di="'+i+'" value="'+esc(d.spec)+'"></div></div>'+
          '<div><label>نبذة قصيرة</label><input data-df="bio" data-di="'+i+'" value="'+esc(d.bio)+'"></div>'+
          '<div><label>لينك الصورة</label><input data-df="img" data-di="'+i+'" dir="ltr" style="text-align:left" value="'+esc(d.img)+'"></div>'+
        '</div><button class="del btn sm" data-dx="'+i+'">حذف</button></div>';
    }).join('')||'<p style="color:var(--dim);font-size:14px">مفيش أطباء دلوقتي — اضغط "دكتور جديد".</p>';
    el.querySelectorAll('[data-dx]').forEach(function(b){b.onclick=function(){readDocs();docs.splice(+b.dataset.dx,1);renderDocs()}});
    el.querySelectorAll('[data-df="img"]').forEach(function(inp){inp.oninput=function(){
      var im=inp.closest('.drow').querySelector('.thumb'); if(im) im.src=inp.value;}});
  }
  function readDocs(){
    var el=$('#doclist'); if(!el) return;
    el.querySelectorAll('[data-df]').forEach(function(inp){
      var i=+inp.dataset.di; if(docs[i]) docs[i][inp.dataset.df]=inp.value;
    });
  }
  function renderTx(){
    var el=$('#txlist'); if(!el) return;
    var out='', g='';
    TXT_FIELDS.forEach(function(f){
      if(f.g!==g){ if(g) out+='</div>'; out+='<div class="txgroup"><h4>'+esc(f.g)+'</h4>'; g=f.g; }
      out+='<label>'+esc(f.l)+'</label>'+(f.area
        ?'<textarea rows="2" data-tk="'+f.k+'">'+esc(txt[f.k]||'')+'</textarea>'
        :'<input data-tk="'+f.k+'" value="'+esc(txt[f.k]||'')+'">');
    });
    if(g) out+='</div>';
    el.innerHTML=out;
  }
  function renderImgs(){
    var el=$('#imlist'); if(!el) return;
    el.innerHTML=IMG_FIELDS.map(function(f){
      return '<div class="imgrow"><img class="thumb" data-th="'+f.k+'" src="'+esc(imgs[f.k]||'')+'" alt="">'+
        '<div><label>'+esc(f.l)+'</label><input data-ik="'+f.k+'" dir="ltr" style="text-align:left" value="'+esc(imgs[f.k]||'')+'"></div></div>';
    }).join('');
    el.querySelectorAll('[data-ik]').forEach(function(inp){inp.oninput=function(){
      var th=el.querySelector('[data-th="'+inp.dataset.ik+'"]'); if(th) th.src=inp.value;}});
  }
  function bindDel(){
    $('#svlist').querySelectorAll('[data-x]').forEach(function(b){b.onclick=function(){svc.splice(+b.dataset.x,1);render()}});
    $('#oflist').querySelectorAll('[data-x]').forEach(function(b){b.onclick=function(){offs.splice(+b.dataset.x,1);render()}});
  }
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function pill(s){return s==='confirmed'?'<span class="pill">مؤكد</span>':(s==='done'?'<span class="pill d">تم</span>':'<span class="pill w">جديد</span>')}

  $('#addsv').onclick=function(){svc.push({n:'خدمة جديدة',p:'0',d:'',ico:'tooth'});render()};
  $('#savesv').onclick=function(){
    readSvc();
    S('aura_services',svc); toast('تم حفظ الخدمات — افتح الموقع تشوفها');
  };
  $('#addof').onclick=function(){offs.push({t:'عرض جديد',p:'0',o:'',d:'',end:3});render()};
  $('#saveof').onclick=function(){
    readOffs();
    S('aura_offers',offs); toast('تم حفظ العروض — افتح الموقع تشوفها');
  };
  $('#savest').onclick=function(){
    cfg.name=$('#c-name').value; cfg.phone=$('#c-phone').value; cfg.wa=$('#c-wa').value.replace(/[^0-9]/g,'');
    cfg.addr=$('#c-addr').value; cfg.hours=$('#c-hours').value;
    S('aura_cfg',cfg); toast('تم حفظ بيانات العيادة');
  };
  $('#adddoc').onclick=function(){readDocs();docs.push({name:'دكتور جديد',spec:'تخصص',bio:'',img:''});renderDocs()};
  $('#savedoc').onclick=function(){
    readDocs();
    cfg.doctors=docs.filter(function(d){return (d.name||'').trim()});
    S('aura_cfg',cfg); toast('تم حفظ الأطباء — افتح الموقع تشوفهم');
  };
  $('#savetx').onclick=function(){
    $('#txlist').querySelectorAll('[data-tk]').forEach(function(el){txt[el.dataset.tk]=el.value});
    cfg.txt=txt; S('aura_cfg',cfg); toast('تم حفظ النصوص');
  };
  $('#saveim').onclick=function(){
    $('#imlist').querySelectorAll('[data-ik]').forEach(function(el){imgs[el.dataset.ik]=el.value});
    cfg.img=imgs; S('aura_cfg',cfg); toast('تم حفظ الصور');
  };
  $('#savepw').onclick=function(){
    if($('#p-old').value!==pw){toast('كلمة السر الحالية غلط');return}
    if($('#p-new').value.length<5){toast('الجديدة قصيرة، 5 حروف على الأقل');return}
    pw=$('#p-new').value; S('aura_pw',pw); $('#p-old').value='';$('#p-new').value=''; toast('تم تغيير كلمة السر');
  };
  $('#exp').onclick=function(){
    var data={cfg:cfg,services:svc,offers:offs,bookings:bookings(),doctors:docs,texts:txt,images:imgs,at:new Date().toISOString()};
    var a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    a.download='aura-backup-'+new Date().toISOString().slice(0,10)+'.json'; a.click(); toast('تم تنزيل النسخة');
  };
  $('#imp').onchange=function(e){
    var f=e.target.files[0]; if(!f) return;
    var r=new FileReader();
    r.onload=function(){try{var d=JSON.parse(r.result);
      if(d.cfg){cfg=d.cfg;S('aura_cfg',cfg)} if(d.services){svc=d.services;S('aura_services',svc)}
      if(d.offers){offs=d.offers;S('aura_offers',offs)} if(d.bookings){S('aura_bookings',d.bookings)}
      svc=fixSvc(svc); offs=fixOffs(offs);
      txt=merge(TXT_DEF,cfg.txt); imgs=merge(IMG_DEF,cfg.img); docs=freshDocs();
      render(); toast('تم الاسترجاع');}catch(err){toast('الملف مش صالح')}};
    r.readAsText(f);
  };
  $('#reset').onclick=function(){
    if(!confirm('هتمسح الحجوزات التجريبية كلها. متأكد؟')) return;
    localStorage.removeItem('aura_bookings'); render(); toast('تم المسح');
  };
})();
