(function(){
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches, fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  var star='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z"/></svg>';
  function spark(p,c){if(!p)return;var s=document.createElement('span');s.className='spark '+c;s.innerHTML=star;p.appendChild(s)}
  var hero=document.querySelector('.hero');
  ['a','b','c'].forEach(function(c){spark(hero,c)});
  ['d','e'].forEach(function(c){spark(document.querySelector('.portrait'),c)});
  spark(document.querySelector('.clips'),'f');
  function reset(s){s.innerHTML=s.dataset.html;s.classList.remove('live')}
  document.addEventListener('click',function(e){
    var g=e.target.closest('.go');if(!g)return;
    document.querySelectorAll('.screen.live').forEach(reset);
    var s=g.parentNode;s.dataset.html=s.innerHTML;
    function mount(el){s.innerHTML='';s.appendChild(el);s.classList.add('live')}
    function yt(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+s.dataset.id+'?autoplay=1&playsinline=1&rel=0&modestbranding=1';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=s.dataset.title;mount(f)}
    var src=s.dataset.file+'.mp4';
    fetch(src,{method:'HEAD'}).then(function(r){if(!r.ok)throw 0;var v=document.createElement('video');v.src=src;v.controls=true;v.autoplay=true;v.playsInline=true;v.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';mount(v)}).catch(yt);
  });
  var box=document.createElement('div');box.className='lightbox';box.hidden=true;
  box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Thumbnail viewer');
  box.innerHTML='<button class="lb-close" type="button" aria-label="Close">\u00d7</button><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(box);
  var lbImg=box.querySelector('img'),lbCap=box.querySelector('figcaption'),lastBtn;
  function openLb(t){var i=t.querySelector('img');lbImg.src=i.currentSrc||i.src;lbImg.alt=i.alt;lbCap.textContent=t.querySelector('span').textContent;lastBtn=t;box.hidden=false;document.documentElement.classList.add('lb-open');box.querySelector('.lb-close').focus()}
  function closeLb(){box.hidden=true;document.documentElement.classList.remove('lb-open');lbImg.removeAttribute('src');if(lastBtn)lastBtn.focus()}
  document.addEventListener('click',function(e){var t=e.target.closest('.thumb');if(t){if(e.metaKey||e.ctrlKey||e.shiftKey||e.button){return}e.preventDefault();openLb(t);return}if(!box.hidden&&!e.target.closest('img'))closeLb()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden)closeLb()});
  document.querySelectorAll('.svc').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)document.querySelectorAll('.svc[open]').forEach(function(x){if(x!==d)x.removeAttribute('open')})})});

  // work filter tabs. Cards marked data-only stay out of "All"
  var tabs=document.querySelector('.filters');
  if(tabs){
    var note=document.querySelector('.filter-note');
    var items=document.querySelectorAll('#work [data-cat]'), groups=document.querySelectorAll('#work .cat');
    function filter(f){
      document.querySelectorAll('#work .screen.live').forEach(reset); // stop anything playing
      tabs.querySelectorAll('button').forEach(function(b){
        var on=b.dataset.filter===f;
        b.setAttribute('aria-pressed',on);
        if(on)note.textContent=b.dataset.note||'';
      });
      items.forEach(function(el){
        el.hidden=f==='all'?el.hasAttribute('data-only'):el.dataset.cat.split(' ').indexOf(f)<0;
      });
      groups.forEach(function(g){g.hidden=!g.querySelector('[data-cat]:not([hidden])')});
    }
    tabs.hidden=false;
    tabs.addEventListener('click',function(e){var b=e.target.closest('button');if(b)filter(b.dataset.filter)});
    filter('all');
  }

  // before/after slider: drag anywhere on it, or use arrow keys via the hidden range input
  document.querySelectorAll('.ba-slider').forEach(function(s){
    var input=s.querySelector('input'), dragging=false, touched=false;
    function set(p){p=Math.max(0,Math.min(100,p));s.style.setProperty('--pos',p+'%');input.value=p}
    function fromX(x){var r=s.getBoundingClientRect();set((x-r.left)/r.width*100)}
    s.addEventListener('pointerdown',function(e){
      dragging=touched=true;s.classList.add('dragging');s.setPointerCapture(e.pointerId);
      if(e.pointerType==='mouse')fromX(e.clientX); // on touch, wait for a drag so a scroll doesn't jump it
    });
    s.addEventListener('pointermove',function(e){if(dragging)fromX(e.clientX)});
    ['pointerup','pointercancel'].forEach(function(t){s.addEventListener(t,function(){dragging=false;s.classList.remove('dragging')})});
    input.addEventListener('input',function(){touched=true;set(+input.value)});
    if(rm)return;
    // a quick nudge the first time it's seen, so people know it moves
    var seen=new IntersectionObserver(function(es){
      if(!es[0].isIntersecting)return;
      seen.disconnect();
      var keys=[50,32,68,50], dur=1800, t0=null;
      setTimeout(function(){requestAnimationFrame(function step(t){
        if(touched)return;
        if(t0===null)t0=t;
        var p=Math.min((t-t0)/dur,1), seg=Math.min(Math.floor(p*3),2), local=p*3-seg, e=local<.5?2*local*local:1-Math.pow(-2*local+2,2)/2;
        set(keys[seg]+(keys[seg+1]-keys[seg])*e);
        if(p<1)requestAnimationFrame(step);
      })},400);
    },{threshold:.6});
    seen.observe(s);
  });
  if(rm)return;
  var h=document.querySelector('.hero h1');
  h.innerHTML=h.textContent.split(' ').map(function(w,i){return '<span class="w"><span style="--i:'+i+'">'+w+'</span></span>'}).join(' ');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.classList.remove('rv','in')},1100)}})},{threshold:.15});
  // everything below the hero fades up as it scrolls into view
  var revealList=[
    'main h2','main .sub','.about .eyebrow','.role','.kicker','.about .wrap>div>p:not(.statement)',
    '.cat>h3','.cat>p','.ba-caption','.cmp .phones','.ba-slider','.ba-hint','.filters','.phones.four .phone','.wide',
    '.tile','.site','.svc','.express','.gets li','.value .btn','.stats li','.toolset .tools','.statement',
    '.portrait img','.steps li','.logos li','.proof-label','.contact .copy>*','footer .sign>*'
  ].join(',');
  document.querySelectorAll(revealList).forEach(function(el,i){el.classList.add('rv');el.style.setProperty('--d',(i%3)*90+'ms');io.observe(el)});

  // count the stats up from zero the first time they're seen, e.g. 0 → 100+
  var counter=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;
    var el=e.target, end=+el.dataset.end, suffix=el.dataset.suffix, start=null, dur=1600;
    counter.unobserve(el);
    function tick(t){
      if(start===null)start=t;
      var p=Math.min((t-start)/dur,1), eased=1-Math.pow(1-p,3);
      el.textContent=Math.round(end*eased)+suffix;
      if(p<1)requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })},{threshold:.6});
  document.querySelectorAll('.stats strong').forEach(function(el){
    var m=el.textContent.match(/^(\d+)(.*)$/);
    if(!m)return;
    el.dataset.end=m[1];el.dataset.suffix=m[2];
    el.style.minWidth=el.offsetWidth+'px'; // stop the layout jumping as digits change
    el.setAttribute('aria-label',el.textContent); // screen readers get the final number
    el.textContent='0'+m[2];
    counter.observe(el);
  });
  if(!fine)return;
  addEventListener('pointermove',function(e){
    var x=e.clientX,y=e.clientY,t=e.target;
    var hr=hero.getBoundingClientRect();hero.style.setProperty('--hx',(x-hr.left)+'px');hero.style.setProperty('--hy',(y-hr.top)+'px');
    var b=t.closest('.btn');if(b){var br=b.getBoundingClientRect();b.style.transform='translate('+((x-br.left-br.width/2)*.2)+'px,'+((y-br.top-br.height/2)*.3)+'px)'}
  });
  addEventListener('pointerout',function(e){var b=e.target.closest&&e.target.closest('.btn');if(b)b.style.transform=''});
})();
