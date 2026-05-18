import https from 'https';

https.get('https://tahsildar.com.tr/', (res) => { 
  let data = ''; 
  res.on('data', (c) => data += c); 
  res.on('end', () => {
    const imgtags = data.match(/<img[^>]+src="([^">]+)"/g);
    console.log(imgtags ? imgtags.join('\n') : "no images");
  }); 
});
