// Data menu DUMMY Kedai Kopi Senja. Ganti dengan menu asli kapan saja.
// tags: dipakai untuk mencocokkan menu dengan cuaca (lihat src/recommend.js).
(function (root) {
  const MENU = [
    { id: 1, nama: "Kopi Senja Panas", kategori: "Kopi", harga: 22000, emoji: "☕", deskripsi: "Espresso blend khas kedai dengan sedikit gula aren, disajikan hangat.", tags: ["hangat", "kuat", "klasik"] },
    { id: 2, nama: "Es Kopi Susu Senja", kategori: "Kopi", harga: 25000, emoji: "🧋", deskripsi: "Kopi susu gula aren di atas es batu, manis dan menyegarkan.", tags: ["dingin", "manis", "segar"] },
    { id: 3, nama: "Americano Dingin", kategori: "Kopi", harga: 20000, emoji: "🧊", deskripsi: "Espresso ganda dengan air dingin dan es, ringan dan bersih.", tags: ["dingin", "ringan", "segar", "kuat"] },
    { id: 4, nama: "Latte Kayu Manis", kategori: "Kopi", harga: 28000, emoji: "🥛", deskripsi: "Latte lembut dengan taburan kayu manis, hangat dan wangi.", tags: ["hangat", "manis", "nyaman", "wangi"] },
    { id: 5, nama: "Kopi Tubruk Tradisional", kategori: "Kopi", harga: 15000, emoji: "🫖", deskripsi: "Kopi tubruk pekat, cocok ditemani obrolan panjang.", tags: ["hangat", "kuat", "klasik"] },
    { id: 6, nama: "Cold Brew Jeruk", kategori: "Kopi", harga: 30000, emoji: "🍊", deskripsi: "Cold brew 12 jam dengan irisan jeruk, asam segar.", tags: ["dingin", "segar", "ringan"] },
    { id: 7, nama: "Cokelat Panas Senja", kategori: "Non-Kopi", harga: 24000, emoji: "🍫", deskripsi: "Cokelat pekat dengan marshmallow, penghangat badan.", tags: ["hangat", "manis", "nyaman"] },
    { id: 8, nama: "Teh Tarik Jahe", kategori: "Non-Kopi", harga: 20000, emoji: "🫚", deskripsi: "Teh tarik dengan perasan jahe, hangat sampai ke dada.", tags: ["hangat", "wangi", "nyaman"] },
    { id: 9, nama: "Matcha Latte Dingin", kategori: "Non-Kopi", harga: 29000, emoji: "🍵", deskripsi: "Matcha dengan susu dingin, lembut dan sedikit pahit.", tags: ["dingin", "ringan", "segar"] },
    { id: 10, nama: "Es Teh Lemon Serai", kategori: "Non-Kopi", harga: 18000, emoji: "🍋", deskripsi: "Teh dingin dengan lemon dan serai, segar tanpa kafein berlebih.", tags: ["dingin", "segar", "ringan"] },
    { id: 11, nama: "Wedang Rempah Senja", kategori: "Non-Kopi", harga: 19000, emoji: "🌿", deskripsi: "Rebusan jahe, kayu manis, cengkih, dan gula batu.", tags: ["hangat", "wangi", "nyaman", "klasik"] },
    { id: 12, nama: "Smoothie Mangga", kategori: "Non-Kopi", harga: 27000, emoji: "🥭", deskripsi: "Mangga segar blender dengan yoghurt dan es.", tags: ["dingin", "manis", "segar"] },
    { id: 13, nama: "Roti Bakar Cokelat Keju", kategori: "Camilan", harga: 21000, emoji: "🍞", deskripsi: "Roti tebal dibakar, isi cokelat dan keju parut.", tags: ["hangat", "manis", "mengenyangkan", "nyaman"] },
    { id: 14, nama: "Pisang Goreng Madu", kategori: "Camilan", harga: 18000, emoji: "🍌", deskripsi: "Pisang goreng renyah dengan siraman madu.", tags: ["hangat", "manis", "mengenyangkan", "klasik"] },
    { id: 15, nama: "Mie Goreng Senja", kategori: "Makanan", harga: 26000, emoji: "🍜", deskripsi: "Mie goreng bumbu kecap dengan telur dan sayur.", tags: ["hangat", "mengenyangkan"] },
    { id: 16, nama: "Croissant Almond", kategori: "Camilan", harga: 23000, emoji: "🥐", deskripsi: "Croissant renyah dengan almond, pas untuk teman kopi.", tags: ["ringan", "manis", "klasik"] },
    { id: 17, nama: "Es Krim Affogato", kategori: "Camilan", harga: 28000, emoji: "🍨", deskripsi: "Es krim vanila disiram espresso panas.", tags: ["dingin", "manis", "kuat", "segar"] },
    { id: 18, nama: "Sandwich Telur Mayo", kategori: "Makanan", harga: 24000, emoji: "🥪", deskripsi: "Roti lembut dengan telur mayo dan selada.", tags: ["ringan", "mengenyangkan"] }
  ];
  if (typeof module !== "undefined" && module.exports) module.exports = { MENU };
  else root.MENU = MENU;
})(typeof window !== "undefined" ? window : globalThis);
