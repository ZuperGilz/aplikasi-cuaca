const request = require('postman-request');

const forecast = (latitude, longitude, callback) => {
  const url = 'http://api.weatherstack.com/current?access_key=e2419709f064ad9d19f80a17ae7f935d&query=' +
    encodeURIComponent(latitude) + ',' + encodeURIComponent(longitude) + '&units=m';

  request({ url: url, json: true }, (error, response) => {
    if (error) {
      callback('Tidak dapat terkoneksi ke layanan', undefined);
    } else if (response.body.error) {
      callback('Tidak dapat menemukan lokasi', undefined);
    } else {
      const data = response.body.current;
      const lokasi = response.body.location;

      // Kirim objek data yang lengkap
      callback(undefined, {
        lokasi: `${lokasi.name}, ${lokasi.region}, ${lokasi.country}`,
        suhu: data.temperature,
        kelembapan: data.humidity,
        angin: data.wind_speed,
        uv_index: data.uv_index,
        visibility: data.visibility,
        prediksiCuaca: data.weather_descriptions[0],
        icon: data.weather_icons ? data.weather_icons[0] : null
      });
    }
  });
};

module.exports = forecast;
