import https from 'https';

https.get('https://ozan.com/', (res) => {
  let data = '';
  res.on('data', (c) => data += c);
  res.on('end', () => {
    const headings = data.match(/<h[1-3][^>]*>(.*?)<\/h[1-3]>/g)?.map(h => h.replace(/<[^>]+>/g, '').trim()).filter(Boolean);
    const paragraphs = data.match(/<p[^>]*>(.*?)<\/p>/g)?.map(p => p.replace(/<[^>]+>/g, '').trim()).filter(Boolean);
    console.log("HEADINGS:\n", headings?.join('\n'));
    console.log("PARAGRAPHS:\n", paragraphs?.slice(0, 10).join('\n'));
  });
});
