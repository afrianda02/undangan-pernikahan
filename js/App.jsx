function App() {
  const D = window.WEDDING;
  const [started, setStarted] = React.useState(false);
  const [playing, setPlaying] = React.useState(false);
  const audioRef = React.useRef(null);
  const sections = ["hero","couple","event","location","gallery","rsvp","gift","footer"];
  const [active, setActive] = React.useState(0);
  const containerRef = React.useRef(null);

  // Parallax halus untuk foto mempelai (mengikuti scroll container)
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight / 2;

      // Scrub animasi masuk foto mempelai mengikuti posisi slide di layar
      container.querySelectorAll(".couple-photo-enter").forEach((card) => {
        const section = card.closest(".snap-section") || card;
        const r = section.getBoundingClientRect();
        const distance = Math.abs((r.top + r.height / 2) - mid);
        const range = Math.max(1, window.innerHeight * 0.55);
        const raw = 1 - Math.min(1, distance / range);
        const ease = 1 - Math.pow(1 - raw, 3);
        const dir = card.classList.contains("couple-enter-left") ? -1 : 1;
        card.style.transform = "translateX(" + (dir * (1 - ease) * 72).toFixed(1) + "px)";
        card.style.opacity = (0.12 + ease * 0.88).toFixed(3);
        card.querySelectorAll(".enter-item").forEach((item, i) => {
          const local = Math.max(0, Math.min(1, ease * 1.5 - i * 0.22));
          item.style.opacity = local.toFixed(3);
          item.style.transform = "translateY(" + ((1 - local) * 14).toFixed(1) + "px)";
        });
      });

      container.querySelectorAll(".parallax-photo").forEach((img) => {
        const r = img.getBoundingClientRect();
        const offset = (r.top + r.height / 2 - mid) * -0.06;
        img.style.transform = "translateY(" + Math.max(-14, Math.min(14, offset)).toFixed(1) + "px) scale(1.08)";
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    container.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); container.removeEventListener("scroll", onScroll); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const els = container.querySelectorAll(".snap-section");
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          const idx = Array.from(els).indexOf(e.target);
          if (idx >= 0) setActive(idx);
        }
      });
    }, { threshold: 0.35 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (started && audioRef.current && D.music) {
      audioRef.current.play().catch(() => {});
    }
  }, [started]);

  // Kunci scroll sampai "Buka Undangan" diklik
  React.useEffect(() => {
    document.body.style.overflow = started ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [started]);

  const scrollTo = (i) => {
    const container = containerRef.current;
    const els = container.querySelectorAll(".snap-section");
    els[i]?.scrollIntoView({ behavior: "smooth" });
  };

  const handleStart = () => {
    setStarted(true);
    setTimeout(() => scrollTo(1), 0);
  };

  const toggleMusic = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) { a.play().then(() => setPlaying(true)).catch(() => {}); }
    else { a.pause(); setPlaying(false); }
  };

  return (
    <div ref={containerRef} className={"snap-container" + (started ? "" : " locked")}>
      <PetalsCanvas />
      {D.music && <audio ref={audioRef} src={D.music} loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />}
      {started && D.music && (
        <button
          onClick={toggleMusic}
          className={"disc-player " + (playing ? "playing" : "")}
          aria-label={playing ? "Jeda musik" : "Putar musik"}
          title={playing ? "Jeda musik" : "Putar musik"}
        >
          <span className="disc-label">{playing ? "❚❚" : "♪"}</span>
        </button>
      )}
      {/* dots-nav dihapus: slide cukup discroll */}
      <div className="snap-section reveal"><Hero onStart={handleStart} /></div>
      <Couple />
      <SaveTheDate />
      <Event />
      <div className="snap-section reveal"><Gallery started={started} /></div>
      <div className="snap-section reveal"><RSVP /></div>
      <div className="snap-section reveal"><Gift /></div>
      <div className="snap-section reveal"><Footer /></div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);