// Efecto de nieve para AL WORK
(function () {
  // No anima si el equipo tiene desactivadas las animaciones
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const CANTIDAD = 90;        // número de copos
  const VELOCIDAD = 1;        // 0.5 = lento, 2 = rápido
  const COLOR = '255,255,255';

  const canvas = document.createElement('canvas');
  // pointer-events: none deja hacer clic en botones y enlaces
  canvas.style.cssText =
    'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function ajustar() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  ajustar();
  window.addEventListener('resize', ajustar);

  const copos = Array.from({ length: CANTIDAD }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1,
    v: Math.random() * 0.8 + 0.4,
    fase: Math.random() * Math.PI * 2
  }));

  function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const c of copos) {
      c.y += c.v * VELOCIDAD;
      c.fase += 0.01;
      c.x += Math.sin(c.fase) * 0.5;

      // Al salir por abajo, vuelve a aparecer arriba
      if (c.y > canvas.height + c.r) {
        c.y = -c.r;
        c.x = Math.random() * canvas.width;
      }

      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + COLOR + ',0.8)';
      ctx.fill();
    }
    requestAnimationFrame(animar);
  }
  animar();
})();
