const fs = require('fs');
const path = require('path');

const serverDir = path.join(process.cwd(), '.next', 'server');
const chunksDir = path.join(serverDir, 'chunks');

if (!fs.existsSync(chunksDir)) {
  console.log('No chunks directory found, nothing to copy.');
  process.exit(0);
}

const files = fs.readdirSync(chunksDir).filter(f => f.endsWith('.js'));

files.forEach(file => {
  const src = path.join(chunksDir, file);
  const dest = path.join(serverDir, file);
  try {
    fs.copyFileSync(src, dest);
    console.log(`Copied ${file} to server root.`);
  } catch (err) {
    console.error(`Failed to copy ${file}:`, err.message);
  }
});

console.log('Chunk copy complete.');
