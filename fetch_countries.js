const https = require('https');
const fs = require('fs');

const url = 'https://restcountries.com/v2/all';
console.log('Downloading countries from', url);

https.get(url, (res) => {
  const { statusCode } = res;
  if (statusCode !== 200) {
    console.error('Request Failed. Status Code:', statusCode);
    res.resume();
    process.exit(1);
  }

  let raw = '';
  res.on('data', (chunk) => { raw += chunk; });
  res.on('end', () => {
    try {
      const data = JSON.parse(raw);
      fs.writeFileSync('countries.json', JSON.stringify(data, null, 2), 'utf8');
      console.log('Saved', data.length, 'countries to countries.json');
      console.log('\nNow open your project via Live Server and reload the page.');
    } catch (e) {
      console.error('Error parsing response:', e.message);
      process.exit(1);
    }
  });
}).on('error', (e) => {
  console.error('Download error:', e.message);
  process.exit(1);
});
