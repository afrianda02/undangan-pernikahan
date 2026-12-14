function Event() {
  const D = window.WEDDING;
  const [now, setNow] = React.useState(new Date());
  React.useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const target = new Date(D.date);
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  const Item = ({label, val}) => (
    <div className="bg-white rounded-lg shadow p-3 w-20 border border-pink-200">
      <div className="text-2xl font-bold">{val}</div>
      <div className="text-xs text-stone-500">{label}</div>
    </div>
  );

  return (
    <React.Fragment>
      {/* Slide countdown */}
      <div id="acara" className="snap-section reveal py-16 px-6 relative overflow-hidden">
        <Watermark />
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h2 className="font-serif text-3xl mb-6 text-pink-700">Acara</h2>
          <div className="flex justify-center gap-3 mb-2">
            <Item label="Hari" val={days} />
            <Item label="Jam" val={hours} />
            <Item label="Menit" val={mins} />
            <Item label="Detik" val={secs} />
          </div>
          <p className="text-stone-500 mt-4">{D.dateLabel}</p>
        </div>
      </div>
      {/* Slide event: Akad + Resepsi */}
      <div className="snap-section reveal py-16 px-6 relative overflow-hidden">
        <Watermark />
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="grid grid-cols-1 gap-4 md:gap-6 max-w-md mx-auto md:max-w-xl">
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-serif text-xl mb-2">Akad Nikah</h3>
              <p className="text-stone-600">{D.dateLabel}</p>
              <p className="text-stone-600">{D.akad.time}</p>
              <p className="font-medium mt-2">{D.akad.place}</p>
              <p className="text-sm text-stone-500">{D.akad.address}</p>
              <a href={D.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 bg-pink-600 text-white px-4 py-2 rounded-full text-sm hover:bg-pink-700 transition">Buka Peta Lokasi</a>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-serif text-xl mb-2">Resepsi</h3>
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
