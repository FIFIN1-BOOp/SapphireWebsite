// Navigation menu only: the phone slide-in menu and closing the SOCIALS dropdown.
// No tracking, no storage, no network requests.
(function () {
  var root = document.documentElement;
  root.classList.add('js'); // lets the CSS switch to the slide-in menu on phones

  document.addEventListener('DOMContentLoaded', function () {
    var nav = document.querySelector('.nav');
    var button = document.querySelector('.menu-toggle');
    var panel = document.getElementById('nav-menu');
    var backdrop = document.querySelector('.nav-backdrop');
    if (!nav || !button || !panel) return;

    function setOpen(open) {
      nav.classList.toggle('open', open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-open', open);
      if (open) {
        var first = panel.querySelector('a, summary');
        if (first) first.focus();
      }
    }

    function closeDropdowns(except) {
      document.querySelectorAll('.dropdown[open]').forEach(function (d) { if (d !== except) d.removeAttribute('open'); });
    }

    button.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    if (backdrop) backdrop.addEventListener('click', function () { setOpen(false); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });

    document.addEventListener('click', function (e) { closeDropdowns(e.target.closest('.dropdown')); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      closeDropdowns(null);
      if (nav.classList.contains('open')) { setOpen(false); button.focus(); }
    });
    window.matchMedia('(min-width: 961px)').addEventListener('change', function (e) { if (e.matches) setOpen(false); });
  });
})();
