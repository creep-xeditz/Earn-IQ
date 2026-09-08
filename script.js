(function(){
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  var root = document.documentElement;
  var btn = document.getElementById('themeToggle');

  function getSaved(){
    try { return localStorage.getItem('earniq-theme'); } catch(e){ return null; }
  }
  function save(theme){
    try { localStorage.setItem('earniq-theme', theme); } catch(e){ /* storage unavailable, ignore */ }
  }

  function apply(theme){
    root.setAttribute('data-theme', theme);
    btn.innerHTML = theme === 'dark' ? MOON : SUN;
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    var meta = document.querySelector('meta[name="theme-color"]');
    if(meta) meta.setAttribute('content', theme === 'dark' ? '#0B0F1A' : '#F5F6FB');
  }

  apply(getSaved() || 'dark');
  btn.addEventListener('click', function(){
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    save(next);
  });
})();

(function(){
  var sections = document.querySelectorAll('section');
  if(!('IntersectionObserver' in window)){
    sections.forEach(function(s){ s.classList.add('in-view'); });
    return;
  }
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  sections.forEach(function(s){ obs.observe(s); });
})();
(function(){
  var navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(function(link){
    link.addEventListener('click', function(e){
      var id = link.getAttribute('href').slice(1);
      var target = document.getElementById(id);
      if(target){
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', '#' + id);
      }
    });
  });
})();
(function(){
  var HAMBURGER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
  var CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';
  var menuBtn = document.getElementById('menuToggle');
  var navPrimary = document.getElementById('navPrimary');
  menuBtn.innerHTML = HAMBURGER;

  function closeMenu(){
    navPrimary.classList.remove('open');
    menuBtn.innerHTML = HAMBURGER;
    menuBtn.setAttribute('aria-expanded', 'false');
  }
  function toggleMenu(){
    var isOpen = navPrimary.classList.toggle('open');
    menuBtn.innerHTML = isOpen ? CLOSE : HAMBURGER;
    menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }
  menuBtn.addEventListener('click', toggleMenu);
  navPrimary.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', closeMenu);
  });
  window.addEventListener('resize', function(){
    if(window.innerWidth > 760) closeMenu();
  });
})();
(function(){
  var modal = document.getElementById('supportModal');
  if(!modal) return;
  var closeBtn = document.getElementById('supportModalClose');
  var openers = document.querySelectorAll('[data-open-support-modal]');
  var lastFocused = null;

  function openModal(e){
    if(e) e.preventDefault();
    lastFocused = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function closeModal(){
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if(lastFocused) lastFocused.focus();
  }

  openers.forEach(function(btn){
    btn.addEventListener('click', openModal);
  });
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e){
    if(e.target === modal) closeModal();
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
})();
