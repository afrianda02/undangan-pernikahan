function Event() {
  const D = window.WEDDING;

  return (
    <React.Fragment>
      {/* Slide Wedding Event: Akad + Resepsi */}
      <div id="acara" className="snap-section reveal py-16 px-6 relative overflow-hidden">
        <Watermark />
        <PatternFrame />
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h2 className="font-script text-5xl md:text-7xl mb-2 text-pink-700">Wedding Event</h2>
          <PatternDivider className="mb-3" />
          <p className="text-stone-600 mb-1">Yang akan dilaksanakan pada:</p>
          <h2 className="font-script text-3xl md:text-4xl mb-2 text-pink-700">Akad Nikah</h2>
          <div className="grid grid-cols-1 gap-4 md:gap-6 max-w-md mx-auto md:max-w-xl">
            <div className="event-arch-card px-6 pb-6">
              <p className="text-stone-600">{D.dateLabel}</p>
              <p className="text-stone-600">{D.akad.time}</p>
              <p className="font-medium mt-2">{D.akad.place}</p>
              <p className="text-sm text-stone-500">{D.akad.address}</p>
              <a href={D.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 bg-pink-600 text-white px-4 py-2 rounded-full text-sm hover:bg-pink-700 transition">Buka Peta Lokasi</a>
            </div>
            <h2 className="font-script text-3xl md:text-4xl mb-2 text-pink-700">Resepsi</h2>
            <div className="event-arch-card px-6 pb-6">
              <p className="text-stone-600">{D.dateLabel}</p>
              <p className="text-stone-600">{D.resepsi.time}</p>
              <p className="font-medium mt-2">{D.resepsi.place}</p>
              <p className="text-sm text-stone-500">{D.resepsi.address}</p>
              <a href={D.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 bg-pink-600 text-white px-4 py-2 rounded-full text-sm hover:bg-pink-700 transition">Buka Peta Lokasi</a>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}
