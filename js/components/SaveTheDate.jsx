function SaveTheDate() {
  const D = window.WEDDING;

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

  return (
    <div className="snap-section reveal py-16 px-6 relative overflow-hidden">
      <Watermark />
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <p className="uppercase tracking-[0.4em] text-pink-600 text-sm mb-4">Save the Date</p>
        <h2 className="font-script text-5xl md:text-6xl text-pink-700 mb-4">{D.groom.nickname} & {D.bride.nickname}</h2>
        <p className="text-xl text-stone-600 mb-8">{D.dateLabel}</p>
        <button onClick={ics} className="btn-primary px-6 py-3 rounded-full text-sm">Simpan ke Kalender (.ics)</button>
      </div>
    </div>
  );
}