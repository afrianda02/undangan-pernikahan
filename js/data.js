// Data undangan - edit sesuai kebutuhan
window.WEDDING = {
  groom: { name: "Afrianda Bahri S.Kom", nickname: "Afrianda", details:"Putra Pertama dari",parents: "Bpk. Gusrianto & Ibu Zulhana Devianti", photo: "assets/Foto/MLJ03193-web.webp" },
  bride: { name: "Ketrin Yoan Tamara S.Tra", nickname: "Ketrin", details:"Putri Ketiga dari",parents: "Bpk. Alm. Daswar Viverianto & Ibu Almh. Anastasia Yachinta Tri Harjanti", photo: "assets/Foto/MLJ03094-web.webp" },
  date: "2027-01-17T09:00:00",
  dateLabel: "Minggu, 17 Januari 2027",
  akad: { time: "07:30 - 09:00 WIB", place: "Tuscan Dreams", address: "Jl. Cipete IV No.6A, RT.2/RW.4, Cipete Sel., Kec. Cilandak, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12410" },
  resepsi: { time: "10:30 - 14:00 WIB", place: "Tuscan Dreams", address: "Jl. Cipete IV No.6A, RT.2/RW.4, Cipete Sel., Kec. Cilandak, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12410" },
  mapsUrl: "https://maps.app.goo.gl/jzyM9dmbwHSHprhC8",
  gallery: [
    "assets/Foto/MLJ02981-web.webp",
    "assets/Foto/MLJ02995-web.webp",
    "assets/Foto/MLJ03213-web.webp",
    "assets/Foto/MLJ03241-web.webp",
    "assets/Foto/MLJ03193-web.webp",
    "assets/Foto/MLJ03305-web.webp",
    "assets/Foto/MLJ03126-web.webp",
    "assets/Foto/MLJ03094-web.webp",
  ],
  rekening: [
    { bank: "BCA", number: "5245146628", name: "Afrianda Bahri" },
    { bank: "Mandiri", number: "1670010736568", name: "Katrin Yoan Tamara" },
  ],
  music: "assets/music/Yiruma-River-Flows-in-You.mp3", // letakkan file audio di sini
  // RSVP (Google Form). Ganti dengan URL form kamu (mode embedded).
  rsvpFormUrl: "", // contoh: "https://docs.google.com/forms/d/e/XXXX/viewform?embedded=true"
  // (Opsional) SheetDB API URL untuk menampilkan ucapan dari Google Sheet. Kosongkan jika tidak dipakai.
  rsvpApiUrl: "",
  // (Opsional) path gambar QRIS
  qrisImage: "",
};

// Ambil nama tamu dari query param ?to=
function getGuestName() {
  const params = new URLSearchParams(window.location.search);
  const to = params.get("to");
  return to ? decodeURIComponent(to.replace(/\+/g, " ")) : "Tamu Undangan";
}
window.getGuestName = getGuestName;

// Nama sebelum pemisah "&" atau kata "dan" (untuk prefill form RSVP)
function getGuestFirstName() {
  const params = new URLSearchParams(window.location.search);
  const to = params.get("to");
  if (!to) return "";
  return decodeURIComponent(to.replace(/\+/g, " "))
    .split(/&|\bdan\b/i)[0]
    .trim();
}
window.getGuestFirstName = getGuestFirstName;
