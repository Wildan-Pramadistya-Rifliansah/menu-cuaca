const assert = require("assert");
const { MENU } = require("../src/menu.js");
const R = require("../src/recommend.js");

// Pemetaan kode WMO
assert.strictEqual(R.kodeKeProfil(0), "cerah");
assert.strictEqual(R.kodeKeProfil(3), "berawan");
assert.strictEqual(R.kodeKeProfil(45), "kabut");
assert.strictEqual(R.kodeKeProfil(53), "gerimis");
assert.strictEqual(R.kodeKeProfil(63), "hujan");
assert.strictEqual(R.kodeKeProfil(81), "hujan");
assert.strictEqual(R.kodeKeProfil(95), "badai");
// Suhu menimpa kondisi kering saja
assert.strictEqual(R.tentukanProfil(0, 34), "panas");
assert.strictEqual(R.tentukanProfil(3, 18), "dingin");
assert.strictEqual(R.tentukanProfil(63, 34), "hujan");

// Semua profil menghasilkan tepat 3 menu unik
for (const k of Object.keys(R.PROFIL)) {
  const r = R.rekomendasi(MENU, k, 3);
  assert.strictEqual(r.length, 3, k);
  assert.strictEqual(new Set(r.map((m) => m.id)).size, 3, k);
}
// Arah rekomendasi masuk akal: panas -> dingin, hujan -> hangat
const jumlahTag = (r, t) => r.filter((m) => m.tags.includes(t)).length;
assert.ok(jumlahTag(R.rekomendasi(MENU, "panas"), "dingin") >= 2);
assert.ok(jumlahTag(R.rekomendasi(MENU, "hujan"), "hangat") >= 2);
console.log("Semua tes lolos");
