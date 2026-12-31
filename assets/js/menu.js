// Sluit het uitklapmenu op kleine schermen na een klik op een link binnen dezelfde pagina.
(function () {
  var menu = document.getElementById('menu');
  if (!menu || !menu.hidePopover) return;
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a') && menu.matches(':popover-open')) menu.hidePopover();
  });
})();
