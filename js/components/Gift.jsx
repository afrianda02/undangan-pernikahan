function Gift() {
  const D = window.WEDDING;
  const rekening = D.rekening || [];
  const [copied, setCopied] = React.useState(null);

  const copy = (text, key) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(key);
        setTimeout(() => setCopied(null), 1500);
      });
    }
  };

  return (
    <section id="gift" className="py-16 px-6 relative overflow-hidden">
      <Watermark />
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="font-script text-5xl md:text-7xl mb-6 text-pink-700">Wedding Gift</h2>
        <p className="text-stone-600 mb-8">
          Doa restu Anda merupakan karunia yang sangat berarti. Jika berkenan memberikan tanda kasih, anda dapat mengirimkan kado secara cashless:
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {rekening.map((r, i) => (
            <div key={i} className="bg-pink-50 rounded-xl p-6 shadow border border-pink-100">
              <h3 className="font-serif text-xl mb-2">{r.bank}</h3>
              <p className="text-2xl font-bold tracking-wider mb-1">{r.number}</p>
              <p className="text-sm text-stone-500 mb-4">a.n. {r.name}</p>
              <button
                onClick={() => copy(r.number, i)}
                className="bg-pink-600 text-white px-4 py-2 rounded-full text-sm hover:bg-pink-700 transition"
              >
                {copied === i ? "Tersalin!" : "Salin Nomor Rekening"}
              </button>
            </div>
          ))}
        </div>

        {D.qrisImage && (
          <div className="bg-pink-50 rounded-xl p-6 shadow border border-pink-100 inline-block">
            <h3 className="font-serif text-xl mb-4">QRIS</h3>
            <img src={D.qrisImage} alt="QRIS" className="w-48 h-48 mx-auto object-contain" />
            <p className="text-sm text-stone-500 mt-3">Scan dengan aplikasi pembayaran</p>
          </div>
        )}
      </div>
    </section>
  );
}