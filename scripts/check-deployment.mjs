#!/usr/bin/env node

/**
 * Deployment Check Script for Interview Scheduler Pro
 * Verifies that all necessary files exist for successful deployment
 */

import { existsSync, statSync } from 'fs';
import { join } from 'path';

const requiredFiles = [
  'dist/index.html',
  'dist/_redirects',
  'netlify.toml',
  'dist/assets',
  'dist/logo.svg',
  'dist/manifest.json'
];

const requiredEnvVars = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_GOOGLE_CLIENT_ID',
  'VITE_EMAILJS_SERVICE_ID'
];

console.log('🔍 Checking deployment readiness...\n');

// Check required files
console.log('📁 Checking required files:');
let filesOk = true;
for (const file of requiredFiles) {
  if (existsSync(file)) {
    const stats = statSync(file);
    const type = stats.isDirectory() ? '📂' : '📄';
    console.log(`  ✅ ${type} ${file}`);
  } else {
    console.log(`  ❌ Missing: ${file}`);
    filesOk = false;
  }
}

// Check environment variables
console.log('\n🔐 Checking environment variables:');
let envOk = true;
for (const envVar of requiredEnvVars) {
  if (process.env[envVar]) {
    console.log(`  ✅ ${envVar}: Set`);
  } else {
    console.log(`  ⚠️  ${envVar}: Not set (configure in Netlify dashboard)`);
  }
}

// Check build output size
if (existsSync('dist')) {
  const distStats = statSync('dist');
  console.log(`\n📊 Build output ready in 'dist' directory`);
}

console.log('\n' + '='.repeat(50));
if (filesOk) {
  console.log('🎉 Deployment files are ready!');
  console.log('📤 You can now deploy to Netlify:');
  console.log('   • GitHub integration (recommended)');
  console.log('   • netlify deploy --prod --dir=dist');
  console.log('   • Drag & drop dist folder to Netlify');
} else {
  console.log('❌ Some files are missing. Run "npm run build" first.');
}

console.log('\n💡 Don\'t forget to set environment variables in Netlify dashboard!');
