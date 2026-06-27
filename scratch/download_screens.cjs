const https = require('https');
const fs = require('fs');
const path = require('path');

const urls = {
  home: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzE4YTE4MWNhZDk4ZTQxNDFiODQyOTRkZWZkOTIwM2JlEgsSBxCKy-a__AYYAZIBIwoKcHJvamVjdF9pZBIVQhM5Mzg0NDE3NjE3NDU4NzcwNDQ2&filename=&opi=89354086',
  write: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzZhMmJlNDZiYjNjNjQ1MDA5MDBmYmJjZDJiYjI3MTdkEgsSBxCKy-a__AYYAZIBIwoKcHJvamVjdF9pZBIVQhM5Mzg0NDE3NjE3NDU4NzcwNDQ2&filename=&opi=89354086',
  login: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2IyYmVkMWZhMmJkNzRlMzc4OGNjZmJhNzMyM2Y1YjU2EgsSBxCKy-a__AYYAZIBIwoKcHJvamVjdF9pZBIVQhM5Mzg0NDE3NjE3NDU4NzcwNDQ2&filename=&opi=89354086',
  register: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzc3YTMwYWE0ODNlYzQ2N2E4MTlmNDcwNmQyM2EyZTU2EgsSBxCKy-a__AYYAZIBIwoKcHJvamVjdF9pZBIVQhM5Mzg0NDE3NjE3NDU4NzcwNDQ2&filename=&opi=89354086'
};

const outputDir = path.join(__dirname, 'downloaded_screens');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function download(name, url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        const filePath = path.join(outputDir, `${name}.html`);
        fs.writeFileSync(filePath, data);
        console.log(`Successfully downloaded ${name} to ${filePath}`);
        resolve();
      });
    }).on('error', (err) => {
      console.error(`Error downloading ${name}:`, err);
      reject(err);
    });
  });
}

async function run() {
  for (const [name, url] of Object.entries(urls)) {
    await download(name, url);
  }
  console.log('All downloads completed!');
}

run();
