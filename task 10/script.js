// script.js - interactions & small animations
(function () {
    const toggle = document.getElementById('platformToggle');
    const menu = document.getElementById('platformMenu');

    function openMenu() {
      menu.classList.add('show');
      toggle.setAttribute('aria-expanded', 'true');
      const first = menu.querySelector('[role="menuitem"]');
      if (first) first.focus();
    }

    function closeMenu() {
      menu.classList.remove('show');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }

    function toggleMenu(e) {
      e.preventDefault();
      const isOpen = menu.classList.contains('show');
      if (isOpen) closeMenu(); else openMenu();
    }
    toggle.addEventListener('click', toggleMenu);
    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (menu.classList.contains('show')) {
        if (e.key === 'Escape') {
          closeMenu();
        } else if (e.key === 'ArrowDown' || e.key === 'Down') {
          e.preventDefault();
          const items = Array.from(menu.querySelectorAll('[role="menuitem"]'));
          if (items.length) {
            const idx = items.indexOf(document.activeElement);
            const next = items[(idx + 1) % items.length];
            next.focus();
          }
        } else if (e.key === 'ArrowUp' || e.key === 'Up') {
          e.preventDefault();
          const items = Array.from(menu.querySelectorAll('[role="menuitem"]'));
          if (items.length) {
            const idx = items.indexOf(document.activeElement);
            const prev = items[(idx - 1 + items.length) % items.length];
            prev.focus();
          }
        }
      }
    });

    
    menu.addEventListener('click', (e) => {
      const target = e.target.closest('[role="menuitem"]');
      if (target) {
            closeMenu();
      }
    });
  })();

// footer year
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();

// Smooth anchor scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href.length > 1){
      e.preventDefault();
      const el = document.querySelector(href);
      el && el.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// hero video controls (mute toggle)
const heroVideo = document.getElementById('heroVideo');
const muteBtn = document.getElementById('muteBtn');
if(muteBtn && heroVideo){
  muteBtn.addEventListener('click', ()=>{
    heroVideo.muted = !heroVideo.muted;
    muteBtn.textContent = heroVideo.muted ? '🔈' : '🔊';
  });
}

// How it works button small pulse
const howBtn = document.getElementById('howBtn');
if(howBtn){
  howBtn.addEventListener('click', ()=>{
    howBtn.animate([{transform:'scale(1)'},{transform:'scale(.98)'},{transform:'scale(1.02)'},{transform:'scale(1)'}],{duration:420, easing:'ease-out'});
  });
}

// demo strip drag-to-scroll
(function demoDrag(){
  const scroller = document.querySelector('.demo-strip__inner');
  if(!scroller) return;
  let isDown=false, startX, scrollLeft;
  scroller.addEventListener('mousedown', e=>{
    isDown=true;
    scroller.classList.add('dragging');
    startX = e.pageX - scroller.offsetLeft;
    scrollLeft = scroller.scrollLeft;
  });
  scroller.addEventListener('mouseup', ()=> { isDown=false; scroller.classList.remove('dragging'); });
  scroller.addEventListener('mouseleave', ()=> { isDown=false; scroller.classList.remove('dragging'); });
  scroller.addEventListener('mousemove', e=>{
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - scroller.offsetLeft;
    const walk = (x - startX) * 1.5;
    scroller.scrollLeft = scrollLeft - walk;
  });
  // touch
  let lastX=0;
  scroller.addEventListener('touchstart', e=> lastX = e.touches[0].pageX);
  scroller.addEventListener('touchmove', e=>{
    const x = e.touches[0].pageX;
    const delta = lastX - x;
    scroller.scrollLeft += delta;
    lastX = x;
  });
})();

// reveal on scroll
const revealEls = document.querySelectorAll('.stat-card, .dashboard, .person-card, .feature, .card, .testi');
const obs = new IntersectionObserver((entries, ob)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      ob.unobserve(entry.target);
    }
  });
},{threshold:0.12});
revealEls.forEach(e=> { e.classList.add('pre-init'); obs.observe(e); });

// animated counters for stat cards
const counters = document.querySelectorAll('.stat-num');
counters.forEach(c=>{
  const target = +c.getAttribute('data-target') || 0;
  let current = 0;
  const step = Math.max(1, Math.floor(target / 60));
  const run = ()=>{
    current += step;
    if(current >= target){
      c.textContent = (target >= 1000) ? (target/1000)+'k' : `+${target}%`;
    } else {
      c.textContent = current;
      requestAnimationFrame(run);
    }
  };
  // start when visible
  const io = new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        run();
        io.disconnect();
      }
    });
  }, {threshold:0.4});
  io.observe(c);
});

// pricing toggle monthly/yearly
const billingToggle = document.getElementById('billingToggle');
if(billingToggle){
  billingToggle.addEventListener('change', ()=>{
    const yearly = billingToggle.checked;
    document.querySelectorAll('.card .price').forEach(p=>{
      const t = p.dataset.monthly || p.textContent;
      // set dataset for pro/featured fields
      // define values mapping:
      if(p.parentElement.querySelector('.card-head').textContent.trim() === 'Starter'){
        p.textContent = yearly ? '0' : '0';
      } else if(p.parentElement.querySelector('.card-head').textContent.trim() === 'Pro'){
        p.textContent = yearly ? '490' : '49';
      } else {
        p.textContent = yearly ? 'Custom' : 'Custom';
      }
    });
    // change small label
    document.querySelectorAll('.card small').forEach(s=>{
      s && (s.textContent = yearly ? '/yr' : '/mo');
    });
  });
}

// testimonial slider arrows + auto
(function testi(){
  const wrap = document.querySelector('.testi-slider');
  if(!wrap) return;
  const left = document.querySelector('.testi-arrow.left');
  const right = document.querySelector('.testi-arrow.right');
  const step = 340;
  if(left) left.addEventListener('click', ()=> wrap.scrollBy({left:-step, behavior:'smooth'}));
  if(right) right.addEventListener('click', ()=> wrap.scrollBy({left:step, behavior:'smooth'}));
  let auto = setInterval(()=> wrap.scrollBy({left:step, behavior:'smooth'}), 6000);
  wrap.addEventListener('mouseenter', ()=> clearInterval(auto));
  wrap.addEventListener('mouseleave', ()=> auto = setInterval(()=> wrap.scrollBy({left:step, behavior:'smooth'}), 6000));
})();

// nav toggle for mobile
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav__links');
if(navToggle){
  navToggle.addEventListener('click', ()=> {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  });
}

// contact demo handlers
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', e=>{
    e.preventDefault();
    alert('Message sent (demo).');
    form.reset();
  });
}

