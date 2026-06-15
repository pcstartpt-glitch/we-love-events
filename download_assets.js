const fs = require('fs');
const path = require('path');
const https = require('https');

const assetsDir = path.join(__dirname, 'assets');
const imagesDir = path.join(assetsDir, 'images');
const videosDir = path.join(assetsDir, 'videos');

// Create directories if they do not exist
[assetsDir, imagesDir, videosDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
});

const downloads = [
  { url: 'https://webredox.net/demo/wp/ewed/videos/video.mp4', dest: path.join(videosDir, 'video.mp4') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/4.jpg', dest: path.join(imagesDir, 'poster.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/themes/ewed/includes/img/logo.png', dest: path.join(imagesDir, 'logo.png') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/themes/ewed/includes/img/logo-dark.png', dest: path.join(imagesDir, 'logo-dark.png') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/about7.jpg', dest: path.join(imagesDir, 'about7.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/1-1.jpg', dest: path.join(imagesDir, 'service1.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/2.jpg', dest: path.join(imagesDir, 'service2.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/3-1.jpg', dest: path.join(imagesDir, 'service3.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/4-1.jpg', dest: path.join(imagesDir, 'service4.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/01.jpg', dest: path.join(imagesDir, 'portfolio1.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/02.jpg', dest: path.join(imagesDir, 'portfolio2.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/03.jpg', dest: path.join(imagesDir, 'portfolio3.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/04.jpg', dest: path.join(imagesDir, 'portfolio4.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/05.jpg', dest: path.join(imagesDir, 'portfolio5.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/06.jpg', dest: path.join(imagesDir, 'portfolio6.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/8-1.jpg', dest: path.join(imagesDir, 'gallery1.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/11-1.jpg', dest: path.join(imagesDir, 'gallery2.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/6-2.jpg', dest: path.join(imagesDir, 'gallery3.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/7-1.jpg', dest: path.join(imagesDir, 'gallery4.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/9-1.jpg', dest: path.join(imagesDir, 'gallery5.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/10-1.jpg', dest: path.join(imagesDir, 'gallery6.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/1-4.jpg', dest: path.join(imagesDir, 'pricing1.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/2-3.jpg', dest: path.join(imagesDir, 'pricing2.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/faqs.jpg', dest: path.join(imagesDir, 'faqs.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/1-5.jpg', dest: path.join(imagesDir, 'blog1.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/2-4.jpg', dest: path.join(imagesDir, 'blog2.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/3-4.jpg', dest: path.join(imagesDir, 'blog3.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/4-4.jpg', dest: path.join(imagesDir, 'blog4.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/5-4.jpg', dest: path.join(imagesDir, 'blog5.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/6-3.jpg', dest: path.join(imagesDir, 'blog6.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/insta1.jpg', dest: path.join(imagesDir, 'insta1.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/insta2.jpg', dest: path.join(imagesDir, 'insta2.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/insta3.jpg', dest: path.join(imagesDir, 'insta3.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/insta4.jpg', dest: path.join(imagesDir, 'insta4.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/insta5.jpg', dest: path.join(imagesDir, 'insta5.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/insta6.jpg', dest: path.join(imagesDir, 'insta6.jpg') },
  { url: 'https://webredox.net/demo/wp/ewed/wp-content/uploads/2025/06/icon.png', dest: path.join(imagesDir, 'icon.png') }
];

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
      console.log(`Already exists, skipping: ${path.basename(dest)}`);
      resolve();
      return;
    }

    console.log(`Downloading: ${url} -> ${path.basename(dest)}`);
    const file = fs.createWriteStream(dest);
    
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    }, (response) => {
      if (response.statusCode !== 200) {
        file.close();
        fs.unlink(dest, () => {});
        reject(new Error(`Failed to download: Status Code ${response.statusCode} for ${url}`));
        return;
      }
      
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        console.log(`Completed: ${path.basename(dest)}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      console.error(`Error downloading ${url}:`, err.message);
      reject(err);
    });
  });
}

async function run() {
  console.log("Starting downloads...");
  for (const item of downloads) {
    try {
      await downloadFile(item.url, item.dest);
    } catch (e) {
      console.error(`Failed to download ${item.url}:`, e.message);
      try {
        console.log(`Retrying download of: ${item.url}`);
        await downloadFile(item.url, item.dest);
      } catch (retryErr) {
        console.error(`Retry failed for ${item.url}:`, retryErr.message);
      }
    }
  }
  console.log("Downloads finished!");
}

run();
