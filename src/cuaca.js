// Mengambil cuaca terkini dari Open-Meteo (gratis, tanpa API key).
(function (root) {
  const KOTA = {
    jakarta: { nama: "Jakarta", lat: -6.2, lon: 106.8 },
    bandung: { nama: "Bandung", lat: -6.91, lon: 107.61 },
    yogyakarta: { nama: "Yogyakarta", lat: -7.8, lon: 110.36 },
    surabaya: { nama: "Surabaya", lat: -7.25, lon: 112.75 },
    medan: { nama: "Medan", lat: 3.59, lon: 98.67 },
    makassar: { nama: "Makassar", lat: -5.15, lon: 119.43 }
  };

  async function ambilCuaca(lat, lon) {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon +
      "&current=temperature_2m,weather_code&timezone=auto";
    const res = await fetch(url);
    if (!res.ok) throw new Error("Gagal mengambil cuaca (" + res.status + ")");
    const data = await res.json();
    if (!data.current) throw new Error("Respons cuaca tidak valid");
    return { suhu: data.current.temperature_2m, kode: data.current.weather_code };
  }

  root.Cuaca = { KOTA, ambilCuaca };
})(typeof window !== "undefined" ? window : globalThis);
