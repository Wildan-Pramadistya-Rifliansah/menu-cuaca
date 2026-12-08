(function () {
  const R = window.Rekomendasi, $ = (id) => document.getElementById(id);
  const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
  let kunciAktif = null;

  function tampilkan(kunci, info) {
    kunciAktif = kunci;
    const p = R.PROFIL[kunci];
    $("cuaca-ikon").textContent = p.ikon;
    $("cuaca-label").textContent = p.label;
    $("cuaca-info").textContent = info || "Mode manual";
    $("alasan").textContent = p.alasan;
    const daftar = $("rekomendasi");
    daftar.innerHTML = "";
    R.rekomendasi(window.MENU, kunci, 3).forEach((m, i) => {
      const li = document.createElement("li");
      li.className = "kartu";
      li.innerHTML = '<span class="no">' + (i + 1) + '</span><span class="emoji" aria-hidden="true">' + m.emoji + '</span>' +
        '<div class="isi"><h3></h3><p class="desk"></p><p class="meta"><span class="kat"></span><strong></strong></p></div>';
      li.querySelector("h3").textContent = m.nama;
      li.querySelector(".desk").textContent = m.deskripsi;
      li.querySelector(".kat").textContent = m.kategori;
      li.querySelector("strong").textContent = rupiah(m.harga);
      daftar.appendChild(li);
    });
    document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.k === kunci)));
  }

  function status(teks, galat) {
    const el = $("status"); el.textContent = teks; el.classList.toggle("galat", !!galat);
  }

  async function muatDari(lat, lon, namaLokasi) {
    status("Mengambil cuaca " + namaLokasi + "…");
    try {
      const c = await window.Cuaca.ambilCuaca(lat, lon);
      const kunci = R.tentukanProfil(c.kode, c.suhu);
      tampilkan(kunci, namaLokasi + " · " + Math.round(c.suhu) + "°C");
      status("");
    } catch (e) {
      status("Cuaca otomatis tidak tersedia. Pilih cuaca secara manual di bawah.", true);
    }
  }

  function init() {
    const sel = $("kota");
    Object.keys(window.Cuaca.KOTA).forEach((k) => {
      const o = document.createElement("option"); o.value = k; o.textContent = window.Cuaca.KOTA[k].nama; sel.appendChild(o);
    });
    const chips = $("chips");
    Object.keys(R.PROFIL).forEach((k) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.dataset.k = k;
      b.textContent = R.PROFIL[k].ikon + " " + R.PROFIL[k].label;
      b.addEventListener("click", () => { status(""); tampilkan(k); });
      chips.appendChild(b);
    });
    sel.addEventListener("change", () => { const k = window.Cuaca.KOTA[sel.value]; muatDari(k.lat, k.lon, k.nama); });
    $("lokasi").addEventListener("click", () => {
      if (!navigator.geolocation) return status("Peramban tidak mendukung lokasi.", true);
      status("Meminta izin lokasi…");
      navigator.geolocation.getCurrentPosition(
        (pos) => muatDari(pos.coords.latitude, pos.coords.longitude, "Lokasi Anda"),
        () => status("Izin lokasi ditolak. Pilih kota atau cuaca manual.", true)
      );
    });
    tampilkan("berawan", "Pilih kota atau cuaca");
    const k = window.Cuaca.KOTA.jakarta; sel.value = "jakarta";
    muatDari(k.lat, k.lon, k.nama);
  }
  document.addEventListener("DOMContentLoaded", init);
})();
