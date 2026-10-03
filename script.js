(function(){
  try{
    var el = document.querySelector('.gallery-swiper');
    if(el && typeof Swiper !== 'undefined'){
      new Swiper(el, {
        slidesPerView: 1.15, spaceBetween: 14, grabCursor: true, rtl: true,
        keyboard: { enabled: true },
        navigation: { nextEl: '.sw-next', prevEl: '.sw-prev' },
        pagination: { el: '.swiper-pagination', clickable: true },
        breakpoints: { 640: { slidesPerView: 2, spaceBetween: 16 }, 1024: { slidesPerView: 3, spaceBetween: 18 } }
      });
    } else if(el){
      el.classList.add('no-swiper');
    }
  }catch(e){ var g=document.querySelector('.gallery-swiper'); if(g) g.classList.add('no-swiper'); }

  // ----- Lightbox -----
  var lb = document.getElementById('lb');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var lbCount = document.getElementById('lbCount');
  var list = [], idx = 0;
  function show(i){
    if(!list.length) return;
    idx = (i + list.length) % list.length;
    var im = list[idx];
    lbImg.src = im.currentSrc || im.src;
    lbImg.alt = im.alt || '';
    lbCap.textContent = im.getAttribute('data-cap') || im.alt || '';
    lbCount.textContent = (idx + 1) + ' / ' + list.length;
  }
  function open(img){
    var g = img.getAttribute('data-lb');
    list = Array.prototype.slice.call(document.querySelectorAll('img[data-lb="' + g + '"]'));
    show(list.indexOf(img));
    lb.classList.add('open'); document.body.classList.add('lb-lock');
  }
  function close(){ lb.classList.remove('open'); document.body.classList.remove('lb-lock'); }
  document.addEventListener('click', function(e){
    var t = e.target;
    if(t && t.tagName === 'IMG' && t.hasAttribute('data-lb')){ open(t); }
  });
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', function(e){ e.stopPropagation(); show(idx - 1); });
  document.getElementById('lbNext').addEventListener('click', function(e){ e.stopPropagation(); show(idx + 1); });
  lb.addEventListener('click', function(e){ if(e.target === lb) close(); });
  document.addEventListener('keydown', function(e){
    if(!lb.classList.contains('open')) return;
    if(e.key === 'Escape') close();
    if(e.key === 'ArrowRight') show(idx - 1);
    if(e.key === 'ArrowLeft') show(idx + 1);
  });
  var sx = 0;
  lb.addEventListener('touchstart', function(e){ sx = e.touches[0].clientX; }, {passive:true});
  lb.addEventListener('touchend', function(e){
    var dx = e.changedTouches[0].clientX - sx;
    if(Math.abs(dx) > 50){ show(dx > 0 ? idx - 1 : idx + 1); }
  }, {passive:true});
})();

(function(){
  try{
    var els = document.querySelectorAll('.reveal, .reveal-stagger');
    if(!('IntersectionObserver' in window) || !els.length){
      els.forEach(function(el){ el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function(el){ io.observe(el); });
  }catch(e){
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(function(el){ el.classList.add('is-visible'); });
  }
})();

(function(){
  try{
    var nav = document.getElementById('siteNav');
    var btn = document.getElementById('backToTop');
    function onScroll(){
      var y = window.scrollY || document.documentElement.scrollTop;
      if(nav){ nav.classList.toggle('scrolled', y > 20); }
      if(btn){ btn.classList.toggle('show', y > 420); }
    }
    window.addEventListener('scroll', onScroll, { passive:true });
    onScroll();
    if(btn){
      btn.addEventListener('click', function(){
        window.scrollTo({ top:0, behavior:'smooth' });
      });
    }
  }catch(e){}
})();

