function SaveTheDate() {
  const D = window.WEDDING;
  const [now, setNow] = React.useState(new Date());
  React.useEffect(() => {
    const targetMs = new Date(D.date).getTime();
    if (Date.now() >= targetMs) return;
    const t = setInterval(() => {
      if (document.hidden) return;
      setNow(new Date());
      if (Date.now() >= targetMs) clearInterval(t);
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, new Date(D.date) - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  const Item = ({label, val}) => (
    <div className="bg-white rounded-lg shadow p-2 md:p-3 border border-pink-200 text-center">
      <div className="text-xl md:text-2xl font-bold tabular-nums">{val}</div>
      <div className="text-xs text-stone-500">{label}</div>
    </div>
  );

  const ics = () => {
    const name = D.groom.nickname + " & " + D.bride.nickname;
    const address = D.akad?.address || "";
    const place = D.akad?.place || "";
    const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const fmt = (iso, endHour, endMin) => {
      const d = new Date(iso);
      const pad = (n) => String(n).padStart(2, "0");
      const start = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "T" + pad(d.getHours()) + pad(d.getMinutes()) + "00";
      const end = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "T" + pad(endHour) + pad(endMin) + "00";
      return { start, end };
    };
    const { start } = fmt(D.date, 0, 0);
    const endDate = new Date(D.date);
    const pad = (n) => String(n).padStart(2, "0");
    const end = endDate.getFullYear() + pad(endDate.getMonth() + 1) + pad(endDate.getDate()) + "T140000";
    const body = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Undangan Pernikahan//ID",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:" + stamp + "@undangan",
      "DTSTAMP:" + stamp,
      "DTSTART:" + start,
      "DTEND:" + end,
      "SUMMARY:Pernikahan " + name,
      "LOCATION:" + (place + " " + address).trim(),
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([body], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "save-the-date-" + name.replace(/[^\w]+/g, "-") + ".ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const googleCalUrl = () => {
    const d = new Date(D.date);
    const pad = (n) => String(n).padStart(2, "0");
    const day = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
    const start = day + "T" + pad(d.getHours()) + pad(d.getMinutes()) + "00";
    const end = day + "T140000";
    const enc = encodeURIComponent;
    const text = "Pernikahan " + D.groom.nickname + " & " + D.bride.nickname;
    const location = ((D.akad?.place || "") + " " + (D.akad?.address || "")).trim();
    const details = "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara berkenan hadir.";
    const qs = "action=TEMPLATE"
      + "&text=" + enc(text)
      + "&dates=" + start + "/" + end
      + "&ctz=Asia/Jakarta"
      + "&location=" + enc(location)
      + "&details=" + enc(details);
    return "https://calendar.google.com/calendar/render?" + qs;
  };

  const handleSave = () => {
    const ua = navigator.userAgent;
    const isIOS = /iPhone|iPad|iPod/i.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (isIOS) {
      ics(); // Safari iOS -> "Tambah ke Kalender"
    } else {
      window.open(googleCalUrl(), "_blank"); // Android/desktop -> Google Calendar
    }
  };

  return (
    <div className="snap-section reveal py-16 px-6 relative overflow-hidden">
      <Watermark />
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <p className="uppercase tracking-[0.4em] text-pink-600 text-sm mb-4">Counting the Days</p>
        <h2 className="font-script text-5xl md:text-6xl text-pink-700 mb-3">{D.groom.nickname} & {D.bride.nickname}</h2>
        <PatternDivider className="mb-4" />
        <p className="text-xl text-stone-600 mb-6">{D.dateLabel}</p>
        <div className="grid grid-cols-4 gap-2 w-full max-w-xs mx-auto">
          <Item label="Hari" val={days} />
          <Item label="Jam" val={hours} />
          <Item label="Menit" val={mins} />
          <Item label="Detik" val={secs} />
        </div>
        <button onClick={handleSave} className="btn-primary px-6 py-3 rounded-full text-sm mt-6">
          Simpan ke Kalender
        </button>
      </div>
    </div>
  );
}