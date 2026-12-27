// Muñeco de nieve AL WORK: se arrastra con mouse o dedo y salta al soltarlo
(function () {
  const estilo = document.createElement('style');
  estilo.textContent =
    '#muneco-aw{position:fixed;bottom:0;left:24px;width:110px;z-index:1500;' +
    'cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}' +
    '#muneco-aw svg{display:block;width:100%;height:auto;pointer-events:none}' +
    '#muneco-aw.salta{animation:salto-aw .8s ease}' +
    '@keyframes salto-aw{0%,100%{transform:none}30%{transform:translateY(-24px) rotate(-8deg)}' +
    '60%{transform:translateY(0) rotate(7deg)}80%{transform:translateY(-8px)}}' +
    '@media (max-width:768px){#muneco-aw{width:72px;left:8px}}';
  document.head.appendChild(estilo);

  const m = document.createElement('div');
  m.id = 'muneco-aw';
  m.setAttribute('aria-hidden', 'true');
  m.innerHTML =
    '<svg viewBox="0 0 120 150">' +
    '<ellipse cx="60" cy="144" rx="46" ry="6" fill="#cfe3f5"/>' +
    // brazos
    '<path d="M36 84L10 68M18 73L14 62M84 84L110 68M102 73L106 62" stroke="#7a4a24" stroke-width="4" stroke-linecap="round" fill="none"/>' +
    // cuerpo y cabeza
    '<g fill="#fff" stroke="#b9d0e6" stroke-width="2">' +
    '<circle cx="60" cy="112" r="32"/><circle cx="60" cy="78" r="23"/><circle cx="60" cy="46" r="19"/></g>' +
    // gorro dorado y azul de AL WORK
    '<path d="M40 34Q42 6 66 8Q80 12 80 34Z" fill="#1a1a2e"/>' +
    '<rect x="38" y="29" width="44" height="9" rx="4" fill="#f5c518"/>' +
    '<circle cx="66" cy="9" r="7" fill="#f5c518"/>' +
    // cara
    '<circle cx="53" cy="44" r="2.8" fill="#222"/><circle cx="68" cy="44" r="2.8" fill="#222"/>' +
    '<path d="M60 49L78 53L60 56Z" fill="#f08a24"/>' +
    '<path d="M51 57Q60 63 69 57" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    // bufanda y botones
    '<path d="M42 61Q60 72 78 61L79 69Q60 80 41 69Z" fill="#f5c518"/>' +
    '<rect x="68" y="69" width="10" height="24" rx="3" fill="#f5c518"/>' +
    '<g fill="#1a1a2e"><circle cx="58" cy="86" r="3"/><circle cx="58" cy="104" r="3"/><circle cx="58" cy="118" r="3"/></g>' +
    '</svg>';
  document.body.appendChild(m);

  let arrastra = false, desfase = 0;

  m.addEventListener('pointerdown', function (e) {
    arrastra = true;
    desfase = e.clientX - m.offsetLeft;
    m.classList.remove('salta');
    m.setPointerCapture(e.pointerId);
    e.preventDefault();
  });

  m.addEventListener('pointermove', function (e) {
    if (!arrastra) return;
    const maximo = document.documentElement.clientWidth - m.offsetWidth;
    m.style.left = Math.max(0, Math.min(e.clientX - desfase, maximo)) + 'px';
  });

  function soltar() {
    if (!arrastra) return;
    arrastra = false;
    m.classList.add('salta');
  }
  m.addEventListener('pointerup', soltar);
  m.addEventListener('pointercancel', soltar);
})();
