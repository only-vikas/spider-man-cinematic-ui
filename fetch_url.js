const https = require('https');

https.get('https://collection.cloudinary.com/dcccyevhe/30455d79e94b57c3280ef0c9f6825fcc', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const urls = data.match(/https:\/\/res\.cloudinary\.com[^"']+/g);
    console.log(urls);
  });
}).on("error", (err) => {
  console.log("Error: " + err.message);
});
