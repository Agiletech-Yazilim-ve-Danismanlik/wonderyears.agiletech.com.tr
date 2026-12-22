// Küçük iyileştirmeler; site JavaScript olmadan da tamamen çalışır.
(function () {
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  var year = document.querySelectorAll('[data-year]');
  for (var i = 0; i < year.length; i++) year[i].textContent = String(new Date().getFullYear());
  // Henüz yayında olmayan mağaza düğmeleri bir yere gitmesin.
  var stores = document.querySelectorAll('.store[aria-disabled="true"]');
  for (var j = 0; j < stores.length; j++) stores[j].addEventListener('click', function (e) { e.preventDefault(); });
})();
