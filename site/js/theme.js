// The only script on this site: the theme switch (Sapphire / Dead Sapphire) and closing the phone menu.
// The theme choice is kept in this browser's localStorage under "sapphire-theme". No cookies, no tracking,
// nothing is sent anywhere. Without this script the site still works in the Sapphire theme.
(function () {
  var KEY = 'sapphire-theme';
  var root = document.documentElement;
  root.classList.add('js');

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function apply(name) {
    root.setAttribute('data-theme', name === 'dead' ? 'dead' : 'sapphire');
  }
  apply(stored()); // runs in <head>, before the page is drawn, so the theme never flashes

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('.theme-toggle');
    var menu = document.querySelector('details.menu');

    // The button names the theme it switches to. On small phones only the first word shows.
    function label() {
      if (!toggle) return;
      var dead = root.getAttribute('data-theme') === 'dead';
      toggle.querySelector('.first').textContent = dead ? 'Sapphire' : 'Dead';
      toggle.querySelector('.rest').textContent = dead ? '' : ' Sapphire';
    }
    label();
    if (toggle) {
      toggle.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dead' ? 'sapphire' : 'dead';
        apply(next);
        try { localStorage.setItem(KEY, next); } catch (e) { /* private mode: the choice lasts for this page only */ }
        label();
      });
    }

    if (menu) {
      var summary = menu.querySelector('summary');
      document.addEventListener('click', function (e) {
        if (menu.open && (!menu.contains(e.target) || e.target.closest('a'))) menu.open = false;
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.open) { menu.open = false; summary.focus(); }
      });
    }
  });
})();
