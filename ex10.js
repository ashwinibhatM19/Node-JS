const https = require('https');

https.get('https://example.com', res => {
  let data = '';

  res.on('data', chunk => data += chunk);

  res.on('end', () => {
    const title = data.match(/<title>(.*?)<\/title>/)[1];
    console.log("Page Title:", title);
  });
});
