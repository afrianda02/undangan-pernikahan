function RSVP() {
  const D = window.WEDDING;
  const formUrl = D.rsvpFormUrl || "";
  const apiUrl = D.rsvpApiUrl || "";
  const [ucapan, setUcapan] = React.useState([]);
  const [loading, setLoading] = React.useState(!!apiUrl);

  React.useEffect(() => {
    if (!apiUrl) return;
    fetch(apiUrl)
      .then((r) => r.json())
      .then((data) => {
        // SheetDB mengembalikan array object; sesuaikan field name dengan header sheet
        setUcapan(Array.isArray(data) ? data : []);
      })
      .catch(() => setUcapan([]))
      .finally(() => setLoading(false));
  }, [apiUrl]);

  return (
    <section id="rsvp" className="py-16 px-6 relative overflow-hidden">
      <Watermark />
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-3xl mb-6 text-pink-700">RSVP & Ucapan</h2>
        <p className="text-stone-600 mb-6">
          Mohon konfirmasi kehadiran Anda melalui form berikut.
        </p>

        {formUrl ? (
          <div className="rounded-xl overflow-hidden shadow border border-pink-100 bg-white mb-10">
            <iframe
              src={formUrl}
              width="100%"
              height="700"
              frameBorder="0"
              marginHeight="0"
              marginWidth="0"
              title="Form RSVP"
            >
              Memuat…
            </iframe>
          </div>
        ) : (
          <p className="text-stone-500 italic mb-10">
            (Link Google Form belum diatur di js/data.js)
          </p>
        )}

        <h3 className="font-serif text-2xl mb-4 text-pink-700">Ucapan & Doa</h3>
        {loading ? (
          <p className="text-stone-500">Memuat ucapan…</p>
        ) : ucapan.length === 0 ? (
          <p className="text-stone-500 italic">Belum ada ucapan.</p>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto text-left">
            {ucapan.map((u, i) => (
              <div key={i} className="bg-white rounded-lg p-4 shadow border border-pink-100">
                <p className="font-medium text-pink-700">{u.nama || u.name || "Tamu"}</p>
                <p className="text-stone-600 text-sm mt-1">{u.ucapan || u.message || ""}</p>
                {u.tanggal && <p className="text-xs text-stone-400 mt-2">{u.tanggal}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}