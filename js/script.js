(function(){
  var WA = "201000000000"; // ← رقم واتساب العيادة (غيّره من هنا أو من لوحة التحكم)
  var CFG = null; try{CFG=JSON.parse(localStorage.getItem('aura_cfg'))}catch(e){}
  if(CFG && CFG.wa) WA = CFG.wa;
  if(CFG){
    var a1=document.getElementById('i-addr'), a2=document.getElementById('i-hours'), a3=document.getElementById('i-phone');
    var a4=document.getElementById('i-addr2'), a5=document.getElementById('i-hours2');
    if(CFG.addr&&a1) a1.textContent=CFG.addr;
    if(CFG.hours&&a2) a2.textContent=CFG.hours;
    if(CFG.addr&&a4) a4.textContent=CFG.addr;
    if(CFG.hours&&a5) a5.textContent=CFG.hours;
    if(CFG.phone&&a3) a3.textContent=CFG.phone+' · واتساب '+WA;
    document.querySelectorAll('a[href^="tel:"]').forEach(function(a){a.href='tel:'+CFG.phone;a.textContent=CFG.phone;});
  }
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function(a){a.href='https://wa.me/'+WA;});

  // ---- content editable from the admin panel (texts, images, doctors)
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  if(CFG){
    if(CFG.txt){Object.keys(CFG.txt).forEach(function(k){
      var el=document.getElementById(k); if(el&&CFG.txt[k]) el.textContent=CFG.txt[k];
    });}
    if(CFG.img){Object.keys(CFG.img).forEach(function(k){
      var el=document.getElementById(k), v=CFG.img[k]; if(!el||!v) return;
      if(el.tagName==='VIDEO') el.setAttribute('poster',v); else el.src=v;
    });}
  }
  // ---- services + offers (from the admin panel)
  var ICONS={
    tooth:'<path d="M12 3c-2.5-1.4-6-1-7 .9-1 2 .1 4.2.5 6.3.4 2 .3 6 1.8 6 1.1 0 .8-3.2 1.8-3.9.9-.6 1.9-.6 2.8 0 1 .7.7 3.9 1.8 3.9 1.5 0 1.4-4 1.8-6 .4-2.1 1.5-4.3.5-6.3-1-1.9-4.5-2.3-7-.9z"/><path d="M9 8.5h6"/>',
    laser:'<path d="M12 3v3M12 18v3M4.2 7.5l2.6 1.5M17.2 15l2.6 1.5M4.2 16.5l2.6-1.5M17.2 9l2.6-1.5"/><circle cx="12" cy="12" r="3.6"/>',
    implant:'<path d="M8 21V10l4-6 4 6v11"/><path d="M8 14h8"/><path d="M6 21h12"/>',
    star:'<path d="M12 3l2.4 5.1 5.6.7-4.1 3.9 1 5.5-4.9-2.7-4.9 2.7 1-5.5L4 8.8l5.6-.7z"/>',
    root:'<path d="M12 4c-3 0-5 2-5 5 0 4 2 11 5 11s5-7 5-11c0-3-2-5-5-5z"/><path d="M12 4v16"/>',
    kids:'<circle cx="9" cy="9" r="3.2"/><path d="M4 20c0-3 2.2-5 5-5s5 2 5 5"/><path d="M16 8h5M18.5 5.5v5"/>'
  };
  var SVC=null, OFFS=null;
  try{SVC=JSON.parse(localStorage.getItem('aura_services'))}catch(e){}
  try{OFFS=JSON.parse(localStorage.getItem('aura_offers'))}catch(e){}
  if(SVC&&SVC.length){
    var sg=document.getElementById('servGrid');
    if(sg) sg.innerHTML=SVC.map(function(x){
      var ic=ICONS[x.ico]||ICONS.tooth;
      return '<article class="card reveal tilt"><div class="ico"><svg viewBox="0 0 24 24">'+ic+'</svg></div>'+
        '<h3>'+esc(x.n)+'</h3><p>'+esc(x.d||'')+'</p>'+
        '<div class="price"><span>يبدأ من</span><b>'+esc(x.p)+' ج</b></div></article>';
    }).join('');
  }
  if(OFFS&&OFFS.length){
    var og=document.getElementById('offersGrid');
    if(og) og.innerHTML=OFFS.map(function(x){
      return '<article class="offer reveal"><h3>'+esc(x.t)+'</h3><p>'+esc(x.d||'')+'</p>'+
        '<div style="display:flex;align-items:baseline;gap:12px;margin-top:14px"><span class="old">'+esc(x.o||'')+' ج</span><span class="new">'+esc(x.p||'')+'</span></div>'+
        '<div class="clock" data-end="'+(+x.end||3)+'"><div><b>--</b><span>يوم</span></div><div><b>--</b><span>ساعة</span></div><div><b>--</b><span>دقيقة</span></div><div><b>--</b><span>ثانية</span></div></div></article>';
    }).join('');
  }
  if(CFG){
    if(CFG.doctors&&CFG.doctors.length){
      var dg=document.getElementById('docsGrid');
      if(dg) dg.innerHTML=CFG.doctors.map(function(d){
        return '<article class="doc reveal"><img src="'+esc(d.img)+'" alt="'+esc(d.name)+' — '+esc(d.spec)+'">'+
          '<div class="ov"><h4>'+esc(d.name)+'</h4><span>'+esc(d.spec)+'</span><div class="bio">'+esc(d.bio)+'</div></div></article>';
      }).join('');
    }
  }

  // splash
  setTimeout(function(){document.getElementById('splash').classList.add('gone');},2100);

  // header + progress + cursor
  var hdr=document.getElementById('hdr'), prog=document.getElementById('prog');
  function updHdr(){
    var y=scrollY, h=document.body.scrollHeight-innerHeight;
    hdr.classList.toggle('stuck', y>40);
    prog.style.width=(h>0?(y/h*100):0)+'%';
  }
  addEventListener('scroll',updHdr,{passive:true}); updHdr();
  var cur=document.getElementById('cursor');
  if(matchMedia('(pointer:fine)').matches){
    addEventListener('mousemove',function(e){cur.style.opacity=1;cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';});
    addEventListener('mouseleave',function(){cur.style.opacity=0;});
  }

  // reveal
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%3*70)+'ms';io.observe(el);});

  // counters
  var co=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting) return; co.unobserve(e.target);
    var el=e.target, to=+el.dataset.count, st=performance.now();
    (function tick(t){var p=Math.min((t-st)/1400,1); el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString('en-US'); if(p<1) requestAnimationFrame(tick);})(st);
  });},{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(function(el){co.observe(el);});

  // before / after sliders
  var dragEl=null;
  function setPos(card,div,before,clientX){
    var r=card.getBoundingClientRect();
    var p=Math.max(4,Math.min(96,(clientX-r.left)/r.width*100));
    div.style.left=p+'%';
    before.style.clipPath='polygon(0 0,'+p+'% 0,'+p+'% 100%,0 100%)';
  }
  document.querySelectorAll('.simcard').forEach(function(card){
    var div=card.querySelector('.divider'), before=card.querySelector('.before');
    if(!div||!before) return;
    var af=card.querySelector('.after'); if(af&&af.getAttribute('src')) before.src=af.getAttribute('src');
    function start(e){
      dragEl={card:card,div:div,before:before};
      document.body.style.userSelect='none';
      setPos(card,div,before,(e.touches?e.touches[0]:e).clientX);
    }
    card.addEventListener('mousedown',start);
    card.addEventListener('touchstart',start,{passive:true});
  });
  addEventListener('mousemove',function(e){if(dragEl){e.preventDefault();setPos(dragEl.card,dragEl.div,dragEl.before,e.clientX);}});
  addEventListener('touchmove',function(e){if(dragEl){setPos(dragEl.card,dragEl.div,dragEl.before,e.touches[0].clientX);}},{passive:true});
  addEventListener('mouseup',function(){dragEl=null;document.body.style.userSelect='';});
  addEventListener('touchend',function(){dragEl=null;document.body.style.userSelect='';});

  // 3D tilt
  document.querySelectorAll('.tilt').forEach(function(c){
    c.addEventListener('mousemove',function(e){
      var r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      c.style.transform='translateY(-6px) rotateX('+(-y*7)+'deg) rotateY('+(x*7)+'deg)';
    });
    c.addEventListener('mouseleave',function(){c.style.transform='';});
  });

  // countdown offers
  document.querySelectorAll('.clock').forEach(function(cl){
    var end=new Date(); end.setDate(end.getDate()+(+cl.dataset.end)); end.setHours(23,59,59,0);
    var cells=cl.querySelectorAll('b');
    function tick(){
      var d=Math.max(0,end-new Date()), s=Math.floor(d/1000);
      var v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
      v.forEach(function(n,i){cells[i].textContent=String(n).padStart(2,'0');});
    }
    tick(); setInterval(tick,1000);
  });

  // gallery lightbox
  var lb=document.getElementById('lb'), lbimg=lb.querySelector('img');
  document.querySelectorAll('.gal figure img').forEach(function(im){
    im.parentElement.addEventListener('click',function(){lbimg.src=im.src; lb.classList.add('on');});
  });
  lb.addEventListener('click',function(){lb.classList.remove('on');});

  // about video play
  var av=document.querySelector('.vidbox video'), pb=document.querySelector('.vidbox .play');
  pb.addEventListener('click',function(){
    av.muted=false; av.play(); pb.style.display='none';
    av.addEventListener('ended',function(){pb.style.display='grid';});
  });

  // booking
  var f=document.getElementById('bookform');
  var dt=document.getElementById('dt'); var today=new Date();
  var iso=today.toISOString().slice(0,10); dt.min=iso;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var nm=document.getElementById('nm'), ph=document.getElementById('ph');
    var e1=document.getElementById('e-nm'), e2=document.getElementById('e-ph'), e3=document.getElementById('e-dt');
    var ok=true; e1.textContent='';e2.textContent='';e3.textContent='';
    if(nm.value.trim().length<3){e1.textContent='اكتب اسمك بالكامل';ok=false;}
    if(!/^01[0-9]{9}$/.test(ph.value.trim())){e2.textContent='رقم الموبايل لازم يكون 11 رقم ويبدأ بـ 01';ok=false;}
    if(!dt.value){e3.textContent='اختار التاريخ';ok=false;}
    else{
      var d=new Date(dt.value+'T12:00:00');
      if(d.getDay()===5){e3.textContent='الجمعة إجازة، اختار يوم تاني';ok=false;}
    }
    if(!ok) return;
    var msg='حجز جديد من موقع أورا كلينك%0Aالاسم: '+encodeURIComponent(nm.value.trim())
      +'%0Aالموبايل: '+encodeURIComponent(ph.value.trim())
      +'%0Aالخدمة: '+encodeURIComponent(document.getElementById('sv').value)
      +'%0Aالتاريخ: '+encodeURIComponent(dt.value)
      +'%0Aالوقت: '+encodeURIComponent(document.getElementById('tm').value)
      +'%0Aملاحظات: '+encodeURIComponent(document.getElementById('nt').value||'-');
    try{
      var all=JSON.parse(localStorage.getItem('aura_bookings')||'[]');
      all.push({name:nm.value.trim(),phone:ph.value.trim(),service:document.getElementById('sv').value,date:dt.value,time:document.getElementById('tm').value,note:document.getElementById('nt').value,at:new Date().toISOString(),status:'new'});
      localStorage.setItem('aura_bookings',JSON.stringify(all));
    }catch(err){}
    document.getElementById('okmsg').classList.add('on');
    window.open('https://wa.me/'+WA+'?text='+msg,'_blank');
  });
})();
