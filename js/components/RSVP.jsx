function RSVP() {
  const D = window.WEDDING;
  const endpoint = D.rsvpEndpoint || "rsvp.php";
  const [list, setList] = React.useState([]);
  const [nama, setNama] = React.useState(() => (window.getGuestFirstName ? window.getGuestFirstName() : ""));
  const [kehadiran, setKehadiran] = React.useState("Hadir");
  const [comment, setComment] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [msg, setMsg] = React.useState("");

  const load = React.useCallback(() => {
    if (document.hidden) return; // pause polling saat tab tidak terlihat
    fetch(endpoint)
      .then((r) => r.json())
      .then((d) => { if (d && d.ok) setList(d.data || []); })
      .catch(() => {});
  }, [endpoint]);

  React.useEffect(() => {
    load();
    const t = setInterval(load, 10000); // near-realtime polling
    const onVis = () => { if (!document.hidden) load(); };
    document.addEventListener("visibilitychange", onVis);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", onVis); };
  }, [load]);

  const submit = async (e) => {
    e.preventDefault();
    if (!nama.trim()) { setMsg("Nama wajib diisi."); return; }
    setBusy(true); setMsg("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama: nama.trim(), kehadiran, comment: comment.trim() }),
      });
      const d = await res.json();
      if (!d.ok) { setMsg(d.error || "Gagal mengirim."); }
      else {
        setNama(""); setComment(""); setKehadiran("Hadir"); setMsg("Terima kasih!");
        load(); // refresh terbaru
      }
    } catch (err) {
      setMsg("Gagal mengirim. Coba lagi.");
    } finally { setBusy(false); }
  };

  const fmt = (s) => s ? new Date(s.replace(" ", "T")).toLocaleString("id-ID") : "";

  return (
    <section id="rsvp" className="py-16 px-6 relative overflow-hidden">
      <Watermark />
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="font-script text-5xl md:text-7xl mb-3 text-pink-700">Wedding Wish</h2>
        <PatternDivider className="mb-5" />
        <p className="text-stone-600 mb-6">Kirimkan doa &amp; ucapan kepada kedua mempelai.</p>

        <form onSubmit={submit} className="max-w-md mx-auto text-left space-y-3 mb-8">
          <input value={nama} onChange={(e)=>setNama(e.target.value)} maxLength={100}
            placeholder="Nama" className="w-full rounded-lg border border-pink-200 px-4 py-2" />
          <select value={kehadiran} onChange={(e)=>setKehadiran(e.target.value)}
            className="w-full rounded-lg border border-pink-200 px-4 py-2">
            <option value="Hadir">Hadir</option>  
            <option value="Tidak Hadir">Tidak Hadir</option>
          </select>
          <textarea value={comment} onChange={(e)=>setComment(e.target.value)} maxLength={1000}
            placeholder="--Ucapan--" rows={3} className="w-full rounded-lg border border-pink-200 px-4 py-2" />
          <button type="submit" disabled={busy}
            className="w-full bg-pink-600 text-white px-4 py-2 rounded-full text-sm hover:bg-pink-700 transition disabled:opacity-50">
            {busy ? "Mengirim…" : "Kirim"}
          </button>
          {msg && <p className="text-sm text-pink-700 text-center">{msg}</p>}
        </form>

        <h3 className="font-serif text-2xl mb-4 text-pink-700">Ucapan & Doa</h3>
        {list.length === 0 ? (
          <p className="text-stone-500 italic">Belum ada ucapan.</p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto text-left">
            {list.map((u) => (
              <div key={u.id} className="bg-white/80 rounded-lg p-4 shadow border border-pink-100">
                <div className="flex justify-between items-center">
                  <p className="font-medium text-pink-700">{u.nama}</p>
                  <span className={"text-xs px-2 py-0.5 rounded-full " + (u.kehadiran==="Hadir" ? "bg-green-100 text-green-700" : "bg-stone-200 text-stone-600")}>{u.kehadiran}</span>
                </div>
                {u.comment && <p className="text-stone-600 text-sm mt-1">{u.comment}</p>}
                <p className="text-xs text-stone-400 mt-2">{fmt(u.created_at)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}