#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 Quick Build Optimization...');

// Remove large files that can be optimized
const distDir = path.join(__dirname, '../dist');

if (fs.existsSync(distDir)) {
  console.log('📁 Cleaning dist directory...');
  
  // Remove old build
  fs.rmSync(distDir, { recursive: true, force: true });
  console.log('✅ Cleaned dist directory');
}

// Create .gitignore for dist if it doesn't exist
const gitignorePath = path.join(__dirname, '../.gitignore');
let gitignoreContent = '';

if (fs.existsSync(gitignorePath)) {
  gitignoreContent = fs.readFileSync(gitignorePath, 'utf8');
}

if (!gitignoreContent.includes('dist/')) {
  gitignoreContent += '\n# Build output\ndist/\n';
  fs.writeFileSync(gitignorePath, gitignoreContent);
  console.log('✅ Updated .gitignore');
}

console.log('\n📋 Quick Optimization Checklist:');
console.log('1. ✅ Enhanced Vite config with Terser minification');
console.log('2. ✅ Added compression plugins (gzip + brotli)');
console.log('3. ✅ Improved chunk splitting');
console.log('4. ✅ Console.log removal in production');
console.log('5. ✅ Better asset organization');

console.log('\n🎯 Expected Size Reduction:');
console.log('- JavaScript: ~30% smaller (Terser + tree shaking)');
console.log('- CSS: ~25% smaller (minification)');
console.log('- Overall: ~20-30% reduction without asset optimization');

console.log('\n🚀 Next Steps:');
console.log('1. Run: npm run build');
console.log('2. Check new dist size');
console.log('3. For maximum optimization: npm run optimize (requires FFmpeg/imagemin)');

console.log('\n💡 For 75% size reduction:');
console.log('- Convert videos to WebM: 10.7MB → 2MB');
console.log('- Optimize images: 8MB → 2MB');
console.log('- Use WebP format for images');
console.log('- Implement lazy loading for videos');

console.log('\n✨ Ready to build optimized version!');
