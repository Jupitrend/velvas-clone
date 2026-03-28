import { createWriteStream, mkdirSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, '../public');

const assets = [
  // Logo
  { url: 'https://velvas.com/wp-content/uploads/2019/12/logo.svg', dest: 'images/logo.svg' },

  // Favicon
  { url: 'https://velvas.com/wp-content/uploads/2020/01/favicon.png', dest: 'seo/favicon.png' },

  // Hero slider images
  { url: 'https://velvas.com/wp-content/uploads/2023/12/cilt-bakimi.png', dest: 'images/slider/cilt-bakimi.png' },
  { url: 'https://velvas.com/wp-content/uploads/2023/12/kas-pudralama.jpg', dest: 'images/slider/kas-pudralama.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2023/12/laser.jpg', dest: 'images/slider/laser.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2019/10/2-1.jpg', dest: 'images/slider/protez-tirnak-kalici-oje.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2020/01/jel.jpg', dest: 'images/slider/jel.jpg' },

  // Services section images
  { url: 'https://velvas.com/wp-content/uploads/2023/12/velvas-protez-tirnak-1024x768.jpg', dest: 'images/services/protez-tirnak.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2019/10/mor-simli-kalici-oje-uygulamasi.jpg', dest: 'images/services/kalici-oje.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2023/12/kas-pudralama-velvas-1024x683.jpg', dest: 'images/services/kas-pudralama.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2023/12/sac_ekimi.webp', dest: 'images/services/sac-simulasyonu.webp' },
  { url: 'https://velvas.com/wp-content/uploads/2023/12/dogal-ipek-kirpik-1024x1024.jpg', dest: 'images/services/ipek-kirpik.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2023/12/gebze-protez-tirnak-modelleri-1024x576.jpg', dest: 'images/services/gebze-protez-tirnak.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2024/01/lazer-epilasyon-kadin-1024x1024.jpg', dest: 'images/services/lazer-epilasyon.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2024/01/microblading-2024-1-1024x1024.jpg', dest: 'images/services/microblading.jpg' },

  // Customer avatars
  { url: 'https://velvas.com/wp-content/themes/delta12/images/customer.svg', dest: 'images/avatars/customer.svg' },
  { url: 'https://velvas.com/wp-content/themes/delta12/images/cust2.webp', dest: 'images/avatars/customer2.webp' },

  // Gallery images
  { url: 'https://velvas.com/wp-content/uploads/2020/01/protez-tirnak-jel-sistem-nail-art-susleme-1024x1024.jpg', dest: 'images/gallery/gallery-1.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2020/01/protez-jel-sistem.jpg', dest: 'images/gallery/gallery-2.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2020/02/protez-tirnak-mavi-tasli-jel-sistem-768x1024.jpg', dest: 'images/gallery/gallery-3.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2020/01/jel-protez-tirnak-tasarimi-simli-875x1024.jpg', dest: 'images/gallery/gallery-4.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2020/01/protez-tirnak-nail-art-yesil-oje-1024x978.jpg', dest: 'images/gallery/gallery-5.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2020/01/80489790_599630344200845_2995983100898215571_n-820x1024.jpg', dest: 'images/gallery/gallery-6.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2020/01/80865258_155460059127428_492616862623229822_n-1024x1024.jpg', dest: 'images/gallery/gallery-7.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2020/01/jel-tirnak-susleme-1024x1024.jpg', dest: 'images/gallery/gallery-8.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2020/01/vewlvasl%C4%B1-1024x1024.jpg', dest: 'images/gallery/gallery-9.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2020/01/mor-renk-kalici-oje.jpg', dest: 'images/gallery/gallery-10.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2020/01/mor-simli-kalici-oje-uygulamasi.jpg', dest: 'images/gallery/gallery-11.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2020/01/protez-tirnak-kalici-oje-kahve-reng-oje-989x1024.jpg', dest: 'images/gallery/gallery-12.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2020/01/protez-tirnak-jel-sistem-1-1024x1024.jpg', dest: 'images/gallery/gallery-13.jpg' },

  // Blog images
  { url: 'https://velvas.com/wp-content/uploads/2024/06/gunes-kremi-vash-819x1024.jpg', dest: 'images/blog/gunes-koruyucu.jpg' },
  { url: 'https://velvas.com/wp-content/uploads/2024/04/cilt-serumu-velvas.png', dest: 'images/blog/cilt-serumu.png' },
  { url: 'https://velvas.com/wp-content/uploads/2024/02/igneli-epilasyon-2024.png', dest: 'images/blog/igneli-epilasyon.png' },
  { url: 'https://velvas.com/wp-content/uploads/2024/01/keratin-nedir-keratin-bakimi.jpg', dest: 'images/blog/keratin.jpg' },
];

async function downloadFile(url, destRelative) {
  const dest = join(publicDir, destRelative);
  const dir = dirname(dest);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  if (existsSync(dest)) {
    console.log(`  SKIP (exists): ${destRelative}`);
    return;
  }
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'Referer': 'https://velvas.com/'
      }
    });
    if (!response.ok) {
      console.error(`  FAIL ${response.status}: ${url}`);
      return;
    }
    const buffer = await response.arrayBuffer();
    const { writeFileSync } = await import('fs');
    writeFileSync(dest, Buffer.from(buffer));
    console.log(`  OK: ${destRelative} (${Math.round(buffer.byteLength / 1024)}KB)`);
  } catch (err) {
    console.error(`  ERROR: ${url} - ${err.message}`);
  }
}

// Download in batches of 4
async function downloadAll() {
  console.log(`Downloading ${assets.length} assets to public/...\n`);
  const batchSize = 4;
  for (let i = 0; i < assets.length; i += batchSize) {
    const batch = assets.slice(i, i + batchSize);
    await Promise.all(batch.map(a => downloadFile(a.url, a.dest)));
  }
  console.log('\nDone!');
}

downloadAll();
