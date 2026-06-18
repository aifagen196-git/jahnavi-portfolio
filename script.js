document.getElementById('yr').textContent = new Date().getFullYear();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const nav = document.getElementById('nav');
  const totop = document.getElementById('totop');
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 30);
    totop.classList.toggle('show', y > 600);
  });
  totop.addEventListener('click', ()=>window.scrollTo({top:0,behavior:reduce?'auto':'smooth'}));

  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');
  function setMenu(open){
    navLinks.classList.toggle('open', open);
    menuBtn.classList.toggle('open', open);
    navOverlay.classList.toggle('show', open);
    nav.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  menuBtn.addEventListener('click', ()=> setMenu(!navLinks.classList.contains('open')) );
  navOverlay.addEventListener('click', ()=> setMenu(false) );
  navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=> setMenu(false) ));

  const counted = new WeakSet();
  function runCount(el){
    if(counted.has(el)) return; counted.add(el);
    const target = parseFloat(el.dataset.count);
    const pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if(reduce){ el.textContent = pre + target + suf; return; }
    const dur = 1300, start = performance.now();
    function step(now){
      const p = Math.min((now-start)/dur, 1);
      const eased = 1 - Math.pow(1-p, 3);
      el.textContent = pre + Math.round(target*eased) + suf;
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(runCount);
      if(e.target.matches('[data-count]')) runCount(e.target);
      e.target.querySelectorAll('[data-level]').forEach(b=>{ b.style.width = b.dataset.level + '%'; });
      io.unobserve(e.target);
    });
  },{threshold:.16, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal,[data-count]').forEach(el=>io.observe(el));
  document.querySelectorAll('.core').forEach(el=>io.observe(el));

  // typed role
  const roles = ['Network Engineer.', 'routing & switching specialist.', 'cloud networking engineer.', 'security & automation pro.'];
  const typedEl = document.getElementById('typed');
  if(reduce){ typedEl.textContent = roles[0]; }
  else {
    let pi=0, ci=0, deleting=false;
    (function tick(){
      const w = roles[pi];
      typedEl.textContent = w.slice(0, ci);
      if(!deleting){
        if(ci < w.length){ ci++; setTimeout(tick, 65); }
        else { deleting=true; setTimeout(tick, 1500); }
      } else {
        if(ci > 0){ ci--; setTimeout(tick, 34); }
        else { deleting=false; pi=(pi+1)%roles.length; setTimeout(tick, 340); }
      }
    })();
  }
