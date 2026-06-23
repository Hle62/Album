// generate-photos.js
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'public/images');

// ファイル一覧を読み込む
const files = fs.readdirSync(imagesDir)
  .filter(file => {
    const ext = path.extname(file).toLowerCase();
    return ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.webm'].includes(ext);
  })
  .sort();

// photos配列を生成
const photos = files.map((file, index) => ({
  id: index + 1,
  src: `/images/${file}`,
  alt: `Photo ${index + 1}`,
}));

// photos.jsを生成
const photoCode = `export const photos = ${JSON.stringify(photos, null, 2)};`;

fs.writeFileSync(path.join(__dirname, 'app/photos.js'), photoCode);

console.log(`✅ ${photos.length} 枚の写真リストを生成しました！`);