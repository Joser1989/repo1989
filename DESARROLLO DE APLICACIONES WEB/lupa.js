// Lupa para imágenes con class="lupa" (también las cargadas con fetch)
(function () {
  const ZOOM = 2;    // cuánto aumenta
  const TAM = 180;   // diámetro de la lupa en píxeles

  const lente = document.createElement('div');
  lente.style.cssText =
    'position:fixed;display:none;overflow:hidden;border-radius:50%;' +
    'border:3px solid #f5c518;box-shadow:0 4px 15px rgba(0,0,0,0.4);' +
    'background:#fff;pointer-events:none;z-index:10000;' +
    'width:' + TAM + 'px;height:' + TAM + 'px';
  const copia = new Image();
  copia.alt = '';
  lente.appendChild(copia);
  document.body.appendChild(lente);

  function ocultar() { lente.style.display = 'none'; }

  document.addEventListener('mousemove', function (e) {
    const img = e.target.closest('img.lupa');
    if (!img) return ocultar();

    const caja = img.getBoundingClientRect();
    const estilo = getComputedStyle(img);
    const x = e.clientX - caja.left;
    const y = e.clientY - caja.top;
    img.style.cursor = 'crosshair';

    if (copia.src !== img.src) copia.src = img.src;
    copia.style.cssText =
      'display:block;max-width:none;box-sizing:border-box;transform-origin:0 0;' +
      'width:' + caja.width + 'px;height:' + caja.height + 'px;' +
      'object-fit:' + estilo.objectFit + ';padding:' + estilo.padding + ';' +
      'transform:translate(' + (TAM / 2 - 3 - x * ZOOM) + 'px,' +
      (TAM / 2 - 3 - y * ZOOM) + 'px) scale(' + ZOOM + ')';

    lente.style.left = (e.clientX - TAM / 2) + 'px';
    lente.style.top = (e.clientY - TAM / 2) + 'px';
    lente.style.display = 'block';
  });

  document.addEventListener('mouseleave', ocultar);
  window.addEventListener('scroll', ocultar);
})();
