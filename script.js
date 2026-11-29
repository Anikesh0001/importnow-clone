// ImportNow replica — interactions & scroll-driven shipping journey
(function () {
  var doc = document;

  // ----- mobile menu -----
  var burger = doc.getElementById('burger');
  var links = doc.getElementById('links');
  if (burger) burger.addEventListener('click', function () { links.classList.toggle('open'); });
  if (links) links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { links.classList.remove('open'); });
  });

  // ----- reveal on scroll (staggered per section) -----
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        var sibs = Array.prototype.slice.call(e.target.parentNode.querySelectorAll('.reveal'));
        var i = sibs.indexOf(e.target);
        e.target.style.transitionDelay = (Math.max(0, i % 6) * 0.07) + 's';
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  doc.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  // ----- nav state + scroll progress + active link -----
  var nav = doc.getElementById('nav');
  var progress = doc.getElementById('scrollProgress');
  var secs = Array.prototype.slice.call(doc.querySelectorAll('section[id]'));
  var navLinks = {};
  doc.querySelectorAll('.links a').forEach(function (a) { navLinks[a.getAttribute('href')] = a; });

  // ----- pinned shipping journey -----
  var journey = doc.getElementById('how');
  var ship = doc.getElementById('ship');
  var portChina = doc.getElementById('portChina');
  var portIndia = doc.getElementById('portIndia');
  var stepCard = doc.getElementById('stepCard');
  var stepNum = doc.getElementById('stepNum');
  var stepTitle = doc.getElementById('stepTitle');
  var stepBody = doc.getElementById('stepBody');
  var voyageFill = doc.getElementById('voyageFill');
  var voyageShip = doc.getElementById('voyageShip');
  var dayCount = doc.getElementById('dayCount');

  var STEPS = [
    ['Source the right factory', 'Tell us the product. We shortlist verified manufacturers and get you real prices, not middleman quotes.'],
    ['Inspect & approve samples', 'Our team visits the factory and inspects samples. You approve over video call.'],
    ['Quality check & loading', 'Every carton is checked and counted. Then the cranes load your container onto the ship.'],
    ['Ocean freight', 'Your container sails from Shanghai to India, and we track it the whole way.'],
    ['Customs clearance', 'Duties, GST and paperwork are handled at the Indian port, so the container is released fast.'],
    ['Delivered to your door', 'The container is unloaded and trucked to your shop, warehouse, villa or site.']
  ];
  var MAXDAY = 35;
  var curStep = -1;

  function setStep(i) {
    if (i === curStep) return;
    curStep = i;
    stepCard.classList.add('swap');
    setTimeout(function () {
      stepNum.textContent = i + 1;
      stepTitle.textContent = STEPS[i][0];
      stepBody.textContent = STEPS[i][1];
      stepCard.classList.remove('swap');
    }, 180);
  }

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  function updateJourney() {
    if (!journey) return;
    var rect = journey.getBoundingClientRect();
    var total = journey.offsetHeight - window.innerHeight;
    // p = 0 when the sticky part starts pinning, 1 when it releases
    var p = clamp(-rect.top / total, 0, 1);

    // ship travels left -> right across the viewport
    var vw = window.innerWidth;
    var travel = vw - (ship ? ship.offsetWidth : 230) - vw * 0.08;
    if (ship) ship.style.transform = 'translateX(' + (vw * 0.04 + p * travel) + 'px)';

    // subtle camera parallax on the ports
    if (portChina) portChina.style.transform = 'translateX(' + (-p * 120) + 'px)';
    if (portIndia) portIndia.style.transform = 'translateX(' + (p * 60) + 'px)';

    // progress track + day counter
    if (voyageFill) voyageFill.style.width = (p * 100) + '%';
    if (voyageShip) voyageShip.style.left = (p * 100) + '%';
    if (dayCount) dayCount.textContent = 'Day ' + Math.round(p * MAXDAY);

    // step card
    setStep(clamp(Math.floor(p * STEPS.length), 0, STEPS.length - 1));
  }

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    // nav shadow
    if (nav) nav.classList.toggle('scrolled', y > 10);
    // progress bar
    if (progress) {
      var h = doc.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
    // active link
    var cur = '';
    var mid = y + 120;
    secs.forEach(function (s) { if (s.offsetTop <= mid) cur = '#' + s.id; });
    for (var k in navLinks) navLinks[k].classList.toggle('active', k === cur);
    // journey
    updateJourney();
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(function () { onScroll(); ticking = false; }); ticking = true; }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // ----- quote form -> WhatsApp -----
  var form = doc.getElementById('quoteForm');
  var note = doc.getElementById('formNote');
  var WA = '919989724320';
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var d = new FormData(form);
    var msg = 'Hi ImportNow, I would like a free sourcing quote.%0A'
      + '%0AName: ' + encodeURIComponent(d.get('name') || '')
      + '%0ACity: ' + encodeURIComponent(d.get('city') || '')
      + '%0AProduct: ' + encodeURIComponent(d.get('product') || '')
      + '%0AQuantity: ' + encodeURIComponent(d.get('qty') || '')
      + '%0ABudget: ' + encodeURIComponent(d.get('budget') || '')
      + '%0ADetails: ' + encodeURIComponent(d.get('details') || '');
    if (note) note.textContent = 'Opening WhatsApp to send your request…';
    setTimeout(function () { window.open('https://wa.me/' + WA + '?text=' + msg, '_blank'); }, 400);
    form.reset();
  });
})();
