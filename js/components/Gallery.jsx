function Gallery({ started }) {
  const D = window.WEDDING;
  const photos = D.gallery || [];
  const [active, setActive] = React.useState(null);

  return (
    <section id="galeri" className="py-16 px-6 relative overflow-hidden">
      <Watermark />
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <h2 className="font-serif text-3xl mb-6 text-pink-700">Galeri</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {photos.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(src)}
              className="aspect-square overflow-hidden rounded-lg shadow border border-pink-100 bg-white"
            >
              <img
                src={src}
                alt={"Foto " + (i + 1)}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <img src={active} alt="Foto besar" className="max-w-full max-h-full rounded-lg shadow-2xl" />
        </div>
      )}
    </section>
  );
}