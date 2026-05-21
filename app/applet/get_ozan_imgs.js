const https = require('https');
https.get('https://ozan.com/', (res) => {
  let data = '';
  res.on('data', (d) => { data += d; });
  res.on('end', () => {
    const regex = /<img[^>]+src="([^">]+)"/g;
    let match;
    while ((match = regex.exec(data)) !== null) {
      console.log(match[1]);
    }
  });
});
