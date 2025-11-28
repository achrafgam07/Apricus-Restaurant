#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Starting asset optimization...');

// Create optimized directories
const optimizedDir = path.join(__dirname, '../src/assets/optimized');
const webpDir = path.join(__dirname, '../src/assets/webp');

if (!fs.existsSync(optimizedDir)) {
  fs.mkdirSync(optimizedDir, { recursive: true });
}
if (!fs.existsSync(webpDir)) {
  fs.mkdirSync(webpDir, { recursive: true });
}

// Function to check if command exists
function commandExists(command) {
  try {
    execSync(`which ${command}`, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

// Optimize images
async function optimizeImages() {
  console.log('📸 Optimizing images...');
  
  const assetsDir = path.join(__dirname, '../src/assets');
  const imageFiles = fs.readdirSync(assetsDir)
    .filter(file => /\.(jpeg|jpg|png)$/i.test(file))
    .filter(file => !file.includes('logo')); // Skip logos for now

  console.log(`Found ${imageFiles.length} images to optimize`);

  for (const file of imageFiles) {
    const inputPath = path.join(assetsDir, file);
    const outputPath = path.join(optimizedDir, file);
    const webpPath = path.join(webpDir, file.replace(/\.(jpeg|jpg|png)$/i, '.webp'));

    try {
      // Optimize JPEG/PNG
      if (commandExists('imagemin')) {
        execSync(`imagemin "${inputPath}" --out-dir="${optimizedDir}" --plugin=mozjpeg --plugin.pngquant`, { stdio: 'inherit' });
      } else {
        console.log('⚠️  imagemin not found, copying original files');
        fs.copyFileSync(inputPath, outputPath);
      }

      // Convert to WebP
      if (commandExists('cwebp')) {
        execSync(`cwebp -q 85 "${inputPath}" -o "${webpPath}"`, { stdio: 'inherit' });
        console.log(`✅ Optimized: ${file}`);
      } else {
        console.log('⚠️  cwebp not found, skipping WebP conversion');
      }

    } catch (error) {
      console.error(`❌ Error optimizing ${file}:`, error.message);
    }
  }
}

// Optimize videos
async function optimizeVideos() {
  console.log('🎥 Optimizing videos...');
  
  const assetsDir = path.join(__dirname, '../src/assets');
  const videoFiles = fs.readdirSync(assetsDir)
    .filter(file => /\.mp4$/i.test(file));

  if (videoFiles.length === 0) {
    console.log('No MP4 videos found');
    return;
  }

  if (!commandExists('ffmpeg')) {
    console.log('⚠️  FFmpeg not found, skipping video optimization');
    console.log('📝 Install FFmpeg to optimize videos: https://ffmpeg.org/download.html');
    return;
  }

  for (const file of videoFiles) {
    const inputPath = path.join(assetsDir, file);
    const outputPath = path.join(assetsDir, file.replace('.mp4', '.webm'));
    
    try {
      // Convert to WebM (60-80% smaller)
      execSync(`ffmpeg -i "${inputPath}" -c:v libvpx-vp9 -crf 30 -b:v 0 -b:a 128k -c:a libopus "${outputPath}" -y`, { stdio: 'inherit' });
      console.log(`✅ Converted: ${file} → ${file.replace('.mp4', '.webm')}`);
    } catch (error) {
      console.error(`❌ Error converting ${file}:`, error.message);
    }
  }
}

// Generate optimization report
function generateReport() {
  const originalDir = path.join(__dirname, '../src/assets');
  const optimizedDir = path.join(__dirname, '../src/assets/optimized');
  
  let originalSize = 0;
  let optimizedSize = 0;
  
  // Calculate original size
  const originalFiles = fs.readdirSync(originalDir)
    .filter(file => /\.(jpeg|jpg|png|mp4)$/i.test(file));
  
  originalFiles.forEach(file => {
    const stats = fs.statSync(path.join(originalDir, file));
    originalSize += stats.size;
  });
  
  // Calculate optimized size
  if (fs.existsSync(optimizedDir)) {
    const optimizedFiles = fs.readdirSync(optimizedDir);
    optimizedFiles.forEach(file => {
      const stats = fs.statSync(path.join(optimizedDir, file));
      optimizedSize += stats.size;
    });
  }
  
  const savings = originalSize - optimizedSize;
  const percentage = ((savings / originalSize) * 100).toFixed(1);
  
  console.log('\n📊 Optimization Report:');
  console.log(`Original size: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Optimized size: ${(optimizedSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Savings: ${(savings / 1024 / 1024).toFixed(2)} MB (${percentage}%)`);
}

// Main execution
async function main() {
  try {
    await optimizeImages();
    await optimizeVideos();
    generateReport();
    console.log('\n🎉 Asset optimization complete!');
    console.log('📝 Next steps:');
    console.log('1. Update component imports to use optimized images');
    console.log('2. Implement WebP with JPEG fallback');
    console.log('3. Use WebM videos with MP4 fallback');
    console.log('4. Run "npm run build" to create optimized dist');
  } catch (error) {
    console.error('❌ Optimization failed:', error);
    process.exit(1);
  }
}

main();
