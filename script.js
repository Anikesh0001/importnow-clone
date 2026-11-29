// ImportNow replica — interactions
(function () {
  // mobile menu
  var burger = document.getElementById('burger');
  var links = document.getElementById('links');
  if (burger) burger.addEventListener('click', function () { links.classList.toggle('open'); });
  links && links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { links.classList.remove('open'); });
  });

  // reveal on scroll
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  // nav shadow on scroll
  var nav = document.querySelector('.nav');
  addEventListener('scroll', function () {
    nav.style.boxShadow = scrollY > 10 ? '0 6px 24px rgba(0,0,0,.06)' : 'none';
  });

  // quote form -> WhatsApp (same intent as the reference's "get a free quote")
  var form = document.getElementById('quoteForm');
  var note = document.getElementById('formNote');
  var WA = '910000000000'; // replace with the real business number
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var d = new FormData(form);
    var msg = 'Hi ImportNow, I would like a free sourcing quote.%0A'
      + '%0AName: ' + encodeURIComponent(d.get('name') || '')
      + '%0APhone: ' + encodeURIComponent(d.get('phone') || '')
      + '%0AProduct: ' + encodeURIComponent(d.get('product') || '')
      + '%0AQuantity: ' + encodeURIComponent(d.get('qty') || '');
    note.textContent = 'Thanks! Opening WhatsApp to send your request…';
    setTimeout(function () { window.open('https://wa.me/' + WA + '?text=' + msg, '_blank'); }, 500);
    form.reset();
  });

  // active nav link on scroll
  var secs = [].slice.call(document.querySelectorAll('section[id]'));
  var navLinks = {};
  document.querySelectorAll('.links a').forEach(function (a) { navLinks[a.getAttribute('href')] = a; });
  addEventListener('scroll', function () {
    var y = scrollY + 90, cur = '';
    secs.forEach(function (s) { if (s.offsetTop <= y) cur = '#' + s.id; });
    for (var k in navLinks) navLinks[k].style.color = (k === cur) ? '#0a0a0a' : '';
  });
})();
