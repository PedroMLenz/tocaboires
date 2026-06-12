(function () {
  document.querySelectorAll('.idiomes').forEach(function (el) {
    var ativo = el.querySelector('a.ativo');
    if (!ativo) return;

    ativo.addEventListener('click', function (e) {
      e.preventDefault();
      el.classList.toggle('aberto');
    });

    document.addEventListener('click', function (e) {
      if (!el.contains(e.target)) {
        el.classList.remove('aberto');
      }
    });
  });
})();
