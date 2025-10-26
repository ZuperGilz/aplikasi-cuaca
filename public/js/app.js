// app.js — versi modern (kompatibel dengan desain baru)
window.addEventListener('DOMContentLoaded', () => {
  const weatherForm = document.querySelector('form');
  const search = document.querySelector('input');
  const pesanSatu = document.querySelector('#pesan-1');
  const pesanDua = document.querySelector('#pesan-2');
  const weatherCard = document.querySelector('#weather-card');

  if (!weatherForm || !search) return;

  // Placeholder dinamis
  const placeholders = [
    'Cari cuaca di Padang...',
    'Coba: Jakarta',
    'Coba: Bukittinggi',
    'Masukkan nama kota...'
  ];
  let index = 0;
  setInterval(() => {
    search.placeholder = placeholders[index];
    index = (index + 1) % placeholders.length;
  }, 3000);

  // Event listener pencarian cuaca
  weatherForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const location = search.value.trim();
    if (!location) {
      pesanSatu.textContent = 'Silakan masukkan nama kota terlebih dahulu.';
      pesanDua.textContent = '';
      if (weatherCard) weatherCard.innerHTML = `<div class="card-empty">Silakan isi nama kota.</div>`;
      return;
    }

    pesanSatu.textContent = '🔎 Sedang mencari lokasi...';
    pesanDua.textContent = '';
    if (weatherCard) {
      weatherCard.classList.remove('is-empty');
      weatherCard.innerHTML = `<div class="card-empty">⏳ Memuat data cuaca untuk ${location}...</div>`;
    }

    try {
      const response = await fetch(`/infoCuaca?address=${encodeURIComponent(location)}`);
      const data = await response.json();

      if (data.error) {
        pesanSatu.textContent = data.error;
        pesanDua.textContent = '';
        if (weatherCard) {
          weatherCard.innerHTML = `<div class="card-empty">⚠️ ${data.error}</div>`;
        }
        return;
      }

      // Update pesan lama agar tetap kompatibel
      pesanSatu.textContent = `Lokasi: ${data.lokasi}`;
      pesanDua.textContent = `Cuaca: ${data.prediksiCuaca}`;

      // Buat tampilan kartu cuaca modern
      if (weatherCard) {
        const suhu = data.suhu || data.temperature || '—';
        const kondisi = data.prediksiCuaca || data.kondisi || 'Tidak diketahui';
        const angin = data.angin || data.wind || '—';
        const kelembapan = data.kelembapan || data.humidity || '—';
        const icon = pilihIconCuaca(kondisi);

        weatherCard.classList.remove('is-empty');
        weatherCard.innerHTML = `
          <div class="weather-head">
            <div class="loc">📍 ${data.lokasi}</div>
            <div class="time">${new Date().toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' })}</div>
          </div>

          <div class="weather-main">
            <div class="temp">${suhu}°C</div>
            <div class="cond">${icon} ${kondisi}</div>
          </div>

          <div class="weather-grid">
            <div class="stat">💧 Kelembapan: <b>${kelembapan}%</b></div>
            <div class="stat">🌬️ Angin: <b>${angin} km/j</b></div>
          </div>
        `;
      }

    } catch (error) {
      console.error(error);
      pesanSatu.textContent = '❌ Terjadi kesalahan jaringan.';
      pesanDua.textContent = '';
      if (weatherCard) {
        weatherCard.innerHTML = `<div class="card-empty">🚫 Gagal mengambil data. Periksa koneksi Anda.</div>`;
      }
    }
  });

  // Fungsi tambahan untuk memilih ikon cuaca otomatis
  function pilihIconCuaca(deskripsi = '') {
    const teks = deskripsi.toLowerCase();
    if (teks.includes('cerah')) return '☀️';
    if (teks.includes('awan')) return '☁️';
    if (teks.includes('hujan')) return '🌧️';
    if (teks.includes('badai')) return '⛈️';
    if (teks.includes('kabut')) return '🌫️';
    if (teks.includes('salju')) return '❄️';
    return '🌤️';
  }
});
