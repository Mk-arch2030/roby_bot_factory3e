(function () {
  var header = document.getElementById('top');
  var btn = header && header.querySelector('.navtoggle');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var open = header.getAttribute('data-open') === 'true';
    header.setAttribute('data-open', open ? 'false' : 'true');
    btn.setAttribute('aria-expanded', open ? 'false' : 'true');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { header.setAttribute('data-open', 'false'); btn.setAttribute('aria-expanded', 'false'); }
  });
})();
(function () {
  var tryBtn = document.getElementById('dtry');
  var stage = document.getElementById('dstage');
  var screen = document.getElementById('dscreen');
  if (!tryBtn || !stage || !screen) return;
  var boot = document.getElementById('dboot');
  var stat = document.getElementById('dstat');
  var urlPill = stage.querySelector('.durl');
  var cap = stage.querySelector('.dcap');
  var phoneLink = document.querySelector('.dphone .dshot');
  var phoneImg = document.querySelector('.dphone .dshot img');
  var phoneBar = document.querySelector('.dphone .dshot-bar');
  var phoneBtn = document.querySelector('.dphone-btn');
  var picks = [].slice.call(document.querySelectorAll('.dpick.is-on'));
  var wide = window.matchMedia('(min-width: 1001px)');
  var frame = null;

  function label(txt) {
    var s = stat && stat.querySelector('span');
    if (s) s.textContent = txt;
  }

  function setCurrent(p) {
    if (!p) return;
    var demo = p.getAttribute('data-demo');
    var name = p.getAttribute('data-name') || '';
    var shot = p.getAttribute('data-shot');
    var pshot = p.getAttribute('data-pshot');
    picks.forEach(function (x) { x.classList.toggle('is-sel', x === p); });
    if (urlPill) urlPill.textContent = demo;
    if (boot && shot) boot.style.backgroundImage = 'url("' + shot + '")';
    if (phoneLink) { phoneLink.setAttribute('href', demo); phoneLink.setAttribute('aria-label', 'افتح ديمو ' + name); }
    if (phoneImg && pshot) { phoneImg.src = pshot; phoneImg.alt = 'لقطة من ديمو ' + name + ' على الموبايل'; }
    if (phoneBar) phoneBar.innerHTML = '<i></i>DEMO · ' + name;
    if (phoneBtn) phoneBtn.setAttribute('href', demo);
    if (cap) cap.textContent = 'ديمو ' + name + ' شغّال جوه الصفحة نفسها.';
  }

  function start(e) {
    /* the big button is generic: it only takes the visitor down to the five cards */
    if (e) e.preventDefault();
    var grid = document.querySelector('.dpicks');
    if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function load(p) {
    var demo = p.getAttribute('data-demo');
    if (!demo) return;
    picks.forEach(function (x) { x.classList.toggle('is-sel', x === p); });
    if (frame) {
      if (frame.getAttribute('src') === demo) { stage.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      if (boot) { boot.classList.remove('is-gone'); boot.classList.add('is-loading'); }
      label('بيتحمّل');
      frame.src = demo;
      stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    frame = document.createElement('iframe');
    frame.src = demo;
    frame.title = 'ديمو';
    frame.loading = 'eager';
    frame.setAttribute('allow', 'clipboard-write');
    frame.addEventListener('load', function () {
      if (boot) boot.classList.add('is-gone');
      if (stat) stat.classList.add('on');
      label('شغّال');
    });
    screen.appendChild(frame);

    if (boot) {
      boot.classList.add('is-loading');
      var l = boot.querySelector('.dboot-lbl');
      var h = boot.querySelector('.dboot-hint');
      if (l) l.textContent = 'بنجهّز الشاشة…';
      if (h) h.textContent = 'الديمو بيتحمّل دلوقتي';
    }
    label('بيتحمّل');
    stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  tryBtn.addEventListener('click', start);
  picks.forEach(function (p) {
    p.addEventListener('click', function (e) {
      e.preventDefault();
      setCurrent(p);
      if (wide.matches) { load(p); return; }
      /* phones: picking a product reveals its preview and its button */
      var ph = document.querySelector('.dphone');
      if (ph) { ph.classList.remove('is-idle'); ph.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
})();

/* copy the direct demo link on the original-product cards */
(function () {
  var btns = document.querySelectorAll('.olink');
  if (!btns.length) return;
  /* long links stay readable but never push the card wide */
})();

/* keep the product grid even on phones: an odd last card fills its row */
(function () {
  var wrap = document.querySelector('.dpicks');
  if (!wrap) return;
  var cards = [].slice.call(wrap.children);
  var twoCol = window.matchMedia('(max-width: 1000px)');
  function fix() {
    cards.forEach(function (c) { c.style.gridColumn = ''; });
    if (twoCol.matches && cards.length % 2 === 1) {
      cards[cards.length - 1].style.gridColumn = '1 / -1';
    }
  }
  fix();
  if (twoCol.addEventListener) twoCol.addEventListener('change', fix);
  window.addEventListener('resize', fix);
})();
