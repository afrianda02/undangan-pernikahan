function Location() {
  const D = window.WEDDING;
  const address = D.akad?.address || "";
  const embedSrc = "https://www.google.com/maps?q=" + encodeURIComponent(address) + "&output=embed";

  return (
    <section id="lokasi" className="py-16 px-6 relative overflow-hidden">
      <Watermark />
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-3xl mb-6 text-pink-700">Lokasi</h2>
        <p className="text-stone-600 mb-2 font-medium">{D.akad?.place}</p>
        <p className="text-sm text-stone-500 mb-6">{address}</p>
        <div className="rounded-xl overflow-hidden shadow border border-pink-100 mb-6">
          <iframe
            title="Peta Lokasi"
            src={embedSrc}
            width="100%"
            height="320"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        {D.mapsUrl && (
          <a
            href={D.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-pink-600 text-white px-6 py-2 rounded-full shadow hover:bg-pink-700 transition"
          >
            Buka di Google Maps
          </a>
        )}
      </div>
    </section>
  );
}