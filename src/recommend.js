// Logika cuaca -> 3 rekomendasi menu. Murni (tanpa DOM) supaya mudah diuji.
(function (root) {
  // Profil cuaca: bobot tiap tag + alasan yang ditampilkan ke pelanggan.
  const PROFIL = {
    cerah:   { label: "Cerah",        ikon: "☀️", bobot: { dingin: 3, segar: 3, ringan: 1, manis: 1 }, alasan: "Cuaca cerah, saatnya yang dingin dan segar." },
    panas:   { label: "Terik",        ikon: "🥵", bobot: { dingin: 4, segar: 4, ringan: 2 }, alasan: "Udara terik, pilih yang dingin untuk melepas gerah." },
    berawan: { label: "Berawan",      ikon: "☁️", bobot: { klasik: 2, ringan: 2, manis: 1, wangi: 1, kuat: 1 }, alasan: "Langit berawan, cocok untuk yang klasik dan santai." },
    gerimis: { label: "Gerimis",      ikon: "🌦️", bobot: { hangat: 3, nyaman: 3, wangi: 2, manis: 1 }, alasan: "Gerimis tipis, ditemani yang hangat dan wangi." },
    hujan:   { label: "Hujan",        ikon: "🌧️", bobot: { hangat: 4, nyaman: 3, mengenyangkan: 2, manis: 1 }, alasan: "Sedang hujan, yang hangat dan mengenyangkan paling pas." },
    badai:   { label: "Badai petir",  ikon: "⛈️", bobot: { hangat: 4, nyaman: 4, mengenyangkan: 3 }, alasan: "Cuaca ekstrem, tetap hangat di dalam kedai." },
    kabut:   { label: "Berkabut",     ikon: "🌫️", bobot: { hangat: 3, kuat: 2, wangi: 2, nyaman: 1 }, alasan: "Berkabut dan sejuk, butuh yang hangat dan pekat." },
    dingin:  { label: "Dingin",       ikon: "🥶", bobot: { hangat: 5, nyaman: 3, manis: 1 }, alasan: "Udara dingin, hangatkan badan dulu." }
  };

  // Kode cuaca WMO (dipakai Open-Meteo) -> kunci profil dasar.
  function kodeKeProfil(kode) {
    if (kode === 0 || kode === 1) return "cerah";
    if (kode === 2 || kode === 3) return "berawan";
    if (kode === 45 || kode === 48) return "kabut";
    if (kode >= 51 && kode <= 57) return "gerimis";
    if ((kode >= 61 && kode <= 67) || (kode >= 80 && kode <= 82)) return "hujan";
    if (kode >= 71 && kode <= 77 || kode === 85 || kode === 86) return "dingin";
    if (kode >= 95 && kode <= 99) return "badai";
    return "berawan";
  }

  // Suhu bisa menimpa profil dasar pada kondisi tidak hujan.
  function tentukanProfil(kode, suhu) {
    const dasar = kodeKeProfil(kode);
    const kering = dasar === "cerah" || dasar === "berawan";
    if (kering && typeof suhu === "number") {
      if (suhu >= 32) return "panas";
      if (suhu <= 20) return "dingin";
    }
    return dasar;
  }

  function skor(item, profil) {
    return item.tags.reduce((s, t) => s + (profil.bobot[t] || 0), 0);
  }

  // Ambil 3 teratas; usahakan beda kategori (maks 1 per kategori dulu),
  // lalu isi sisanya jika kategori kurang dari 3.
  function rekomendasi(menu, kunciProfil, jumlah) {
    jumlah = jumlah || 3;
    const profil = PROFIL[kunciProfil] || PROFIL.berawan;
    const urut = menu
      .map((m) => ({ item: m, skor: skor(m, profil) }))
      .sort((a, b) => b.skor - a.skor || a.item.harga - b.item.harga || a.item.id - b.item.id);
    const hasil = [];
    const kategoriTerpakai = new Set();
    for (const r of urut) {
      if (hasil.length >= jumlah) break;
      if (r.skor > 0 && !kategoriTerpakai.has(r.item.kategori)) {
        hasil.push(r); kategoriTerpakai.add(r.item.kategori);
      }
    }
    for (const r of urut) {
      if (hasil.length >= jumlah) break;
      if (!hasil.includes(r)) hasil.push(r);
    }
    return hasil.map((r) => r.item);
  }

  const api = { PROFIL, kodeKeProfil, tentukanProfil, skor, rekomendasi };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Rekomendasi = api;
})(typeof window !== "undefined" ? window : globalThis);
