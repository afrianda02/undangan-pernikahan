function Gallery({ started }) {
  const D = window.WEDDING;
  const photos = D.gallery || [];
  const [idx, setIdx] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const startX = React.useRef(null);
  const startY = React.useRef(null);

  React.useEffect(() => {
    if (!started || paused || photos.length === 0) return;
    const t = setInterval(() => setIdx(i => (i + 1) % photos.length), 5000);
    return () => clearInterval(t);
  }, [started, paused, photos.length]);

  const next = () => setIdx(i => (i + 1) % photos.length);
  const prev = () => setIdx(i => (i - 1 + photos.length) % photos.length);

  const onTouchStart = (e) => {
    setPaused(true);
    startX.current = e.touches[0].clientX;
    startY.current = e.touches[0].clientY;
  };
  const onTouchEnd = (e) => {
    if (startX.current == null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    const dy = startY.current == null ? 0 : e.changedTouches[0].clientY - startY.current;
    // Hanya geser foto bila gerakan dominan horizontal; vertikal = scroll halaman
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { if (dx < 0) next(); else prev(); }
    startX.current = null;
    startY.current = null;
    setPaused(false);
  };

  return (
    <section
      id="galeri"
      className="relative w-full h-[100dvh] overflow-hidden bg-black"
      style={{ touchAction: "pan-x pan-y" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => { startX.current = null; startY.current = null; setPaused(false); }}
    >
      <div
        className="absolute inset-0 flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {photos.map((g, i) => (
          <div key={i} className="min-w-full h-[100dvh] relative">
            <img
              src={g}
              alt={"foto " + (i + 1)}
              loading="lazy"
              decoding="async"
              className={"soft-photo w-full h-full object-cover transition-opacity duration-700" + (i === idx ? " kenburns-active" : "")}
              style={{ opacity: i === idx ? 1 : 0.6 }}
            />
          </div>
        ))}
      </div>
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-10">
        {photos.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={"w-2.5 h-2.5 rounded-full transition-all " + (i === idx ? "bg-pink-500 h-6" : "bg-white/60")}
            aria-label={"foto " + (i + 1)}
          ></button>
        ))}
      </div>
      <div className="absolute top-6 left-0 right-0 text-center font-script text-5xl md:text-7xl text-pink-700 z-10 drop-shadow">Our Gallery</div>
      {/* <p className="absolute top-24 md:top-32 left-0 right-0 px-6 text-center italic text-white/90 text-sm md:text-base z-10 drop-shadow">
        Setiap kisah cinta itu indah, tetapi kisah kami adalah favorit saya.
      </p> */}
    </section>
  );
}