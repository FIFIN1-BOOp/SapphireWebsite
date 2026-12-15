// The only script on this site: it closes the phone menu when you pick a link, click outside it or press Escape.
// It stores nothing and sends nothing anywhere. Without it the menu still opens and closes with its own button.
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var menu = document.querySelector('details.menu');
    if (!menu) return;
    var summary = menu.querySelector('summary');
    document.addEventListener('click', function (e) {
      if (menu.open && (!menu.contains(e.target) || e.target.closest('a'))) menu.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) { menu.open = false; summary.focus(); }
    });
  });
})();
