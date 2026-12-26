// Copos cristalinos para AL WORK
(function () {
  const CANTIDAD = 45;    // número de copos
  const VELOCIDAD = 1;    // 0.5 = lento, 2 = rápido

  const canvas = document.createElement('canvas');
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

  function linea(x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // Dibuja un copo de 6 puntas con ramitas
  function dibujar(c) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.angulo);
    ctx.strokeStyle = 'rgba(220,235,255,' + c.opacidad + ')';
    ctx.lineWidth = Math.max(1, c.r / 9);
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      linea(0, 0, c.r, 0);
      for (const p of [0.45, 0.72]) {
        const x = c.r * p;
        const largo = c.r * (1 - p) * 0.6;
        linea(x, 0, x + largo * 0.7, largo * 0.7);
        linea(x, 0, x + largo * 0.7, -largo * 0.7);
      }
      ctx.rotate(Math.PI / 3);
    }
    ctx.restore();
  }

  const copos = Array.from({ length: CANTIDAD }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 10 + 7,
    v: Math.random() * 0.6 + 0.3,
    fase: Math.random() * Math.PI * 2,
    angulo: Math.random() * Math.PI * 2,
    giro: (Math.random() - 0.5) * 0.02,
    opacidad: Math.random() * 0.5 + 0.5
  }));

  function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const c of copos) {
      c.y += c.v * VELOCIDAD;
      c.fase += 0.01;
      c.x += Math.sin(c.fase) * 0.4;
      c.angulo += c.giro;
      if (c.y > canvas.height + c.r) {
        c.y = -c.r;
        c.x = Math.random() * canvas.width;
      }
      dibujar(c);
    }
    requestAnimationFrame(animar);
  }
  animar();
})();
