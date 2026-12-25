function PetalsCanvas() {
  const ref = React.useRef(null);

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !canvas.getContext) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, raf = 0, running = true;
    const petals = [];

    const count = () => window.innerWidth < 768
      ? Math.min(18, Math.max(10, Math.floor(window.innerWidth / 60)))
      : Math.min(30, Math.max(14, Math.floor(window.innerWidth / 45)));
    const spawn = (initial) => {
      const leaf = Math.random() < 0.5;
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -20,
        s: leaf ? 7 + Math.random() * 7 : 5 + Math.random() * 8,
        speed: leaf ? 0.25 + Math.random() * 0.5 : 0.35 + Math.random() * 0.75,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.015,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * (leaf ? 0.045 : 0.02),
        alpha: leaf ? 0.2 + Math.random() * 0.35 : 0.25 + Math.random() * 0.45,
        leaf,
        color: leaf
          ? (Math.random() > 0.5 ? "#8fb083" : "#a8c69f")
          : (Math.random() > 0.35 ? "#f9a8c9" : "#ffffff")
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.75);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      petals.length = 0;
      for (let i = 0; i < count(); i++) petals.push(spawn(true));
    };

    const draw = (now) => {
      // Angin bergelombang + hembusan singkat tiap ±12 detik
      const t = now || 0;
      const gustPhase = t % 12000;
      const gust = gustPhase < 1800 ? Math.sin((gustPhase / 1800) * Math.PI) * 1.5 : 0;
      const wind = Math.sin(t * 0.00035) * 0.55 + gust;

      ctx.clearRect(0, 0, w, h);

      // Jejak angin tipis yang muncul hanya saat hembusan lewat
      if (gust > 0.25) {
        ctx.save();
        ctx.strokeStyle = "rgba(255,255,255," + (gust * 0.32).toFixed(3) + ")";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        for (let i = 0; i < 5; i++) {
          const yBase = h * (0.14 + i * 0.18);
          const startX = ((t * 0.28 + i * 270) % (w + 320)) - 160;
          const len = 150 + i * 35;
          const bend = Math.sin(t * 0.004 + i * 1.7) * 22;
          ctx.beginPath();
          ctx.moveTo(startX, yBase);
          ctx.quadraticCurveTo(startX + len * 0.5, yBase - bend, startX + len, yBase - bend * 0.3);
          ctx.stroke();
        }
        ctx.restore();
      }

      for (const p of petals) {
        p.y += p.speed;
        p.sway += p.swaySpeed;
        p.rot += p.rotSpeed * (1 + Math.abs(wind));
        p.x += wind * (p.leaf ? 1.35 : 0.55);
        if (p.x > w + 30) p.x = -30;
        if (p.x < -30) p.x = w + 30;
        const x = p.x + Math.sin(p.sway) * (p.leaf ? 10 : 18);
        if (p.y > h + 24) Object.assign(p, spawn(false));

        ctx.save();
        ctx.translate(x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        if (p.leaf) {
          ctx.moveTo(0, -p.s);
          ctx.quadraticCurveTo(p.s * 0.85, 0, 0, p.s);
          ctx.quadraticCurveTo(-p.s * 0.85, 0, 0, -p.s);
        } else {
          ctx.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
      }
      if (running) raf = requestAnimationFrame(draw);
    };

    const onVis = () => {
      if (document.hidden) { running = false; cancelAnimationFrame(raf); }
      else if (!running) { running = true; raf = requestAnimationFrame(draw); }
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="petals-canvas" aria-hidden="true" />;
}
