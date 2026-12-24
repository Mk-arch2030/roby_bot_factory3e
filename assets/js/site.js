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
  var pick = document.getElementById('dpick-clinic');
  var boot = document.getElementById('dboot');
  var stat = document.getElementById('dstat');
  var wide = window.matchMedia('(min-width: 1001px)');
  var started = false;

  function label(txt) {
    var s = stat && stat.querySelector('span');
    if (s) s.textContent = txt;
  }

  function start(e) {
    /* on a phone the link itself opens the demo page: no iframe there */
    if (!wide.matches) return;
    if (e) e.preventDefault();
    if (started) { stage.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    started = true;

    var f = document.createElement('iframe');
    f.src = tryBtn.getAttribute('data-demo') || 'demo/roby-clinic.html';
    f.title = 'ديمو عيادة روبي';
    f.loading = 'eager';
    f.setAttribute('allow', 'clipboard-write');
    f.addEventListener('load', function () {
      if (boot) boot.classList.add('is-gone');
      if (stat) stat.classList.add('on');
      label('شغّال');
      if (pick) pick.classList.add('is-sel');
    });
    screen.appendChild(f);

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
  if (pick) pick.addEventListener('click', start);
})();
