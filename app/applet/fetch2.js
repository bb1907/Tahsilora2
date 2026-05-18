const https = require('https'); 
https.get('https://www.arpay.tr/', (res) => { 
  let data = ''; 
  res.on('data', (c) => data += c); 
  res.on('end', () => console.log(data.replace(/<[^>]+>/g, '\n').replace(/\s+/g, ' ').trim())); 
});
