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
  var btn = document.getElementById('dtry');
  var grid = document.getElementById('dlinks');
  if (!btn || !grid) return;
  btn.addEventListener('click', function (e) {
    e.preventDefault();
    grid.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();
