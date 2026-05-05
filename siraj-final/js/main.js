/* ================================================
   SIRAJ PORTFOLIO — main.js
   ================================================ */

/* ── Particles ── */
(function () {
  var c = document.getElementById('fc');
  if (!c) return;
  var ctx = c.getContext('2d');

  function resize() { c.width = window.innerWidth; c.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  var pts = [];
  function mk() {
    return {
      x: Math.random() * c.width,
      y: c.height + Math.random() * 200,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -(Math.random() * 1.6 + 0.4),
      sz: Math.random() * 3 + 1,
      al: Math.random() * 0.7 + 0.2,
      col: Math.random() > 0.5 ? '#c0392b' : '#8b0000'
    };
  }
  for (var i = 0; i < 80; i++) {
    var p = mk();
    p.y = Math.random() * c.height;
    pts.push(p);
  }
  function loop() {
    ctx.clearRect(0, 0, c.width, c.height);
    pts.forEach(function (p) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.sz, 0, Math.PI * 2);
      ctx.fillStyle = p.col;
      ctx.globalAlpha = p.al * 0.45;
      ctx.fill();
      p.x += p.vx; p.y += p.vy; p.al -= 0.0018;
      if (p.y < -20 || p.al <= 0) {
        var n = mk(); p.x = n.x; p.y = n.y; p.vx = n.vx;
        p.vy = n.vy; p.sz = n.sz; p.al = n.al; p.col = n.col;
      }
    });
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ── Smooth scroll ── */
function goTo(id) {
  var el = document.getElementById(id);
  if (!el) return;
  var navH = 70;
  var top = el.getBoundingClientRect().top + window.pageYOffset - navH;
  window.scrollTo({ top: top, behavior: 'smooth' });
}

/* ── Hero buttons ── */
document.getElementById('btnProjects').addEventListener('click', function () { goTo('projects'); });
document.getElementById('btnContact').addEventListener('click', function () { goTo('contact'); });
/* Touch fallback for hero buttons */
document.getElementById('btnProjects').addEventListener('touchend', function (e) { e.preventDefault(); goTo('projects'); });
document.getElementById('btnContact').addEventListener('touchend', function (e) { e.preventDefault(); goTo('contact'); });

/* ── Nav link smooth scroll ── */
document.querySelectorAll('.nav-links a').forEach(function (a) {
  a.addEventListener('click', function (e) {
    var href = this.getAttribute('href');
    if (href && href.charAt(0) === '#') {
      e.preventDefault();
      goTo(href.slice(1));
      closeNav();
    }
  });
});

/* ── Hamburger ── */
var hbg = document.getElementById('hbg');
var nl  = document.getElementById('nl');
var nvo = document.getElementById('nvo');

function openNav() {
  hbg.classList.add('open');
  nl.classList.add('open');
  nvo.style.display = 'block';
  setTimeout(function () { nvo.classList.add('show'); }, 10);
  document.body.style.overflow = 'hidden';
}
function closeNav() {
  hbg.classList.remove('open');
  nl.classList.remove('open');
  nvo.classList.remove('show');
  setTimeout(function () { nvo.style.display = ''; }, 300);
  document.body.style.overflow = '';
}
hbg.addEventListener('click', function () {
  hbg.classList.contains('open') ? closeNav() : openNav();
});
nvo.addEventListener('click', closeNav);
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

/* ── Active nav on scroll ── */
var sections = document.querySelectorAll('section[id]');
var navAs    = document.querySelectorAll('.nav-links a');
sections.forEach(function (sec) {
  new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navAs.forEach(function (a) { a.classList.remove('active'); });
        var active = document.querySelector('.nav-links a[href="#' + sec.id + '"]');
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' }).observe(sec);
});

/* ── Scroll reveal ── */
var reveals = document.querySelectorAll('.reveal');
var ro = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      ro.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(function (el) { ro.observe(el); });

/* ── Back to top ── */
var btt = document.getElementById('btt');
window.addEventListener('scroll', function () {
  btt.classList.toggle('show', window.pageYOffset > 400);
}, { passive: true });
btt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

/* ── Navbar shadow on scroll ── */
var navbar = document.getElementById('navbar');
window.addEventListener('scroll', function () {
  navbar.style.boxShadow = window.pageYOffset > 20 ? '0 2px 30px rgba(139,0,0,0.15)' : 'none';
}, { passive: true });

/* ── Project cards — card click + independent GitHub/Live buttons ── */
document.querySelectorAll('a.proj-card').forEach(function (card) {

  /* Helper: open URL or show alert if still placeholder */
  function openUrl(url) {
    if (!url || url.indexOf('YOUR-PROJECT') !== -1 || url.indexOf('YOUR-USERNAME') !== -1) {
      alert('Apna URL lagao!\nindex.html mein is card ka data-live ya data-github update karo.');
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }

  /* GitHub button — works on both click and touchend */
  var ghBtn = card.querySelector('.proj-gh');
  ['click', 'touchend'].forEach(function(evt) {
    ghBtn.addEventListener(evt, function (e) {
      e.preventDefault();
      e.stopPropagation();
      openUrl(card.getAttribute('data-github'));
    }, { passive: false });
  });

  /* Live button — works on both click and touchend */
  var lvBtn = card.querySelector('.proj-lv');
  ['click', 'touchend'].forEach(function(evt) {
    lvBtn.addEventListener(evt, function (e) {
      e.preventDefault();
      e.stopPropagation();
      openUrl(card.getAttribute('data-live'));
    }, { passive: false });
  });

  /* Full card click — only fires if NOT tapping a button */
  card.addEventListener('click', function (e) {
    if (e.target.classList.contains('proj-gh') || e.target.classList.contains('proj-lv')) return;
    openUrl(card.getAttribute('data-live'));
  });
});

/* ── Contact form (AJAX via FormSubmit) ── */
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var form   = this;
  var btn    = document.getElementById('submitBtn');
  var ok     = document.getElementById('fmOk');
  var err    = document.getElementById('fmErr');
  ok.style.display = 'none';
  err.style.display = 'none';
  btn.textContent = 'Sending...';
  btn.disabled = true;

  fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: { Accept: 'application/json' }
  })
  .then(function (res) {
    if (res.ok) { form.reset(); ok.style.display = 'block'; }
    else { err.style.display = 'block'; }
  })
  .catch(function () { err.style.display = 'block'; })
  .finally(function () { btn.textContent = 'Send Message'; btn.disabled = false; });
});
