# Kedai Kopi Senja – Menu Sesuai Cuaca

Aplikasi web statis yang menampilkan **3 rekomendasi menu** berdasarkan cuaca saat ini.
Menu yang dipakai adalah **data dummy** di `src/menu.js`.

## Menjalankan lokal
Tanpa build dan tanpa dependensi. Cukup layani folder ini:

```bash
python3 -m http.server 8000
```

lalu buka http://localhost:8000. (Membuka `index.html` langsung juga bisa, tetapi geolokasi butuh `localhost`/HTTPS.)

## Tes
```bash
node test/recommend.test.js
```

## Cara kerja
- `src/cuaca.js` mengambil suhu dan kode cuaca WMO dari Open-Meteo (tanpa API key) untuk kota pilihan atau lokasi pengguna.
- `src/recommend.js` memetakan cuaca ke profil (cerah, terik, berawan, gerimis, hujan, badai, berkabut, dingin), memberi skor tiap menu dari `tags`, lalu memilih 3 teratas dengan kategori yang berbeda.
- Jika cuaca otomatis gagal, pengguna bisa memilih cuaca manual.

## Mengganti menu
Edit `src/menu.js`. Tiap item punya `tags` (mis. `hangat`, `dingin`, `segar`, `nyaman`, `mengenyangkan`) yang menentukan kecocokan dengan cuaca. Bobot per cuaca ada di `PROFIL` pada `src/recommend.js`.

Belum ada deployment.
