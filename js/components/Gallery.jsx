function Gallery({ started }) {
  const D = window.WEDDING;
  const photos = D.gallery || [];
  const [idx, setIdx] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (!started || paused || photos.length === 0) return;
    const t = setInterval(() => setIdx(i => (i + 1) % photos.length), 5000);
    return () => clearInterval(t);
  }, [started, paused, photos.length]);

  return (
    <section
      id="galeri"
      className="relative w-full h-screen overflow-hidden bg-black"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="absolute inset-0 flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {photos.map((g, i) => (
          <div key={i} className="min-w-full h-screen relative">
            <img
              src={g}
              alt={"foto " + (i + 1)}
              className="w-full h-full object-cover transition-opacity duration-700"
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
    </section>
  );
}