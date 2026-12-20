function App() {
  const D = window.WEDDING;
  const [started, setStarted] = React.useState(false);
  const [playing, setPlaying] = React.useState(false);
  const audioRef = React.useRef(null);
  const sections = ["hero","couple","event","location","gallery","rsvp","gift","footer"];
  const [active, setActive] = React.useState(0);
  const containerRef = React.useRef(null);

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
    }, { threshold: 0.5, root: container });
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