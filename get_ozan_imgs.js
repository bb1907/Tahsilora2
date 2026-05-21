fetch('https://ozan.com/').then(r => r.text()).then(t => {
  const imgs = t.match(/<img[^>]+src=['"]([^'"]+)['"]/ig);
  console.log(imgs ? imgs.join('\n') : "no imgs");
});
