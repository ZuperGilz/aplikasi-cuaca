const request = require('postman-request');

const getNews = (callback) => {
  const apiKey = 'a39ae65e6a6ab540166440edb62fc082';
  const url = `http://api.mediastack.com/v1/news?access_key=${apiKey}&limit=100&sort=published_desc`;

  request({ url, json: true, timeout: 7000 }, (error, response) => {
    if (error) {
      callback('Tidak bisa terhubung ke layanan berita.', undefined);
    } else if (response.body.error) {
      console.log('API ERROR:', response.body.error);
      callback('Terjadi kesalahan pada API Mediastack.', undefined);
    } else {
      // Ambil hanya berita yang punya gambar valid (bukan null atau string kosong)
      const data = (response.body.data || []).filter(item => item.image && item.image.trim() !== '');
      console.log(`Total berita diterima: ${response.body.data?.length || 0}`);
      console.log(`Berita dengan gambar: ${data.length}`);
      callback(undefined, data);
    }
  });
};

module.exports = getNews;
