#!/usr/bin/env node

/**
 * Firebase Setup Script
 * 
 * This script helps configure Firebase for the Interview Scheduler app.
 * It provides options to:
 * 1. Generate a new Firebase project configuration
 * 2. Test existing Firebase configuration
 * 3. Switch between demo and production modes
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const envPath = path.join(__dirname, '..', '.env');

console.log('🔥 Firebase Configuration Setup for Interview Scheduler\n');

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function setupFirebase() {
  console.log('Choose an option:');
  console.log('1. Configure Firebase with new credentials');
  console.log('2. Test existing Firebase configuration');
  console.log('3. Switch to demo mode');
  console.log('4. Exit\n');

  const choice = await question('Enter your choice (1-4): ');

  switch (choice) {
    case '1':
      await configureFirebase();
      break;
    case '2':
      await testFirebaseConfig();
      break;
    case '3':
      await switchToDemoMode();
      break;
    case '4':
      console.log('👋 Goodbye!');
      rl.close();
      return;
    default:
      console.log('❌ Invalid choice. Please try again.\n');
      await setupFirebase();
  }

  rl.close();
}

async function configureFirebase() {
  console.log('\n🔧 Firebase Configuration Setup');
  console.log('Please provide your Firebase project credentials:\n');

  const apiKey = await question('Firebase API Key: ');
  const authDomain = await question('Auth Domain (project.firebaseapp.com): ');
  const projectId = await question('Project ID: ');
  const storageBucket = await question('Storage Bucket (project.appspot.com): ');
  const messagingSenderId = await question('Messaging Sender ID: ');
  const appId = await question('App ID: ');

  const envContent = `# Firebase Configuration - Production
VITE_FIREBASE_API_KEY=${apiKey}
VITE_FIREBASE_AUTH_DOMAIN=${authDomain}
VITE_FIREBASE_PROJECT_ID=${projectId}
VITE_FIREBASE_STORAGE_BUCKET=${storageBucket}
VITE_FIREBASE_MESSAGING_SENDER_ID=${messagingSenderId}
VITE_FIREBASE_APP_ID=${appId}

# EmailJS Configuration - Replace with your actual credentials
VITE_EMAILJS_SERVICE_ID=service_c1rq18t
VITE_EMAILJS_TEMPLATE_ID=template_34ve4ro
VITE_EMAILJS_PUBLIC_KEY=MTRXLJAQcdTTQfAv6

# Google OAuth Configuration - Replace with your actual Client ID
# VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
`;

  fs.writeFileSync(envPath, envContent);
  console.log('\n✅ Firebase configuration saved to .env file');
  console.log('🔄 Please restart your development server for changes to take effect');
}

async function testFirebaseConfig() {
  console.log('\n🧪 Testing Firebase Configuration...');

  if (!fs.existsSync(envPath)) {
    console.log('❌ No .env file found. Please configure Firebase first.');
    return;
  }

  const envContent = fs.readFileSync(envPath, 'utf8');
  const apiKeyMatch = envContent.match(/VITE_FIREBASE_API_KEY=(.+)/);
  const projectIdMatch = envContent.match(/VITE_FIREBASE_PROJECT_ID=(.+)/);

  if (!apiKeyMatch || !projectIdMatch) {
    console.log('❌ Firebase configuration not found in .env file');
    return;
  }

  const apiKey = apiKeyMatch[1];
  const projectId = projectIdMatch[1];

  if (apiKey.includes('demo') || projectId.includes('demo')) {
    console.log('🔧 Currently in demo mode');
    console.log('   - Authentication: Demo users only');
    console.log('   - Database: Local mock data');
    console.log('   - Email: Console logging only');
  } else {
    console.log('🔥 Firebase configuration detected');
    console.log(`   - Project ID: ${projectId}`);
    console.log(`   - API Key: ${apiKey.substring(0, 8)}...`);
    console.log('   - Status: Production mode');
  }
}

async function switchToDemoMode() {
  const envContent = `# Firebase Configuration - Demo Mode
# Uncomment and replace with real values for production
# VITE_FIREBASE_API_KEY=your_api_key_here
# VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
# VITE_FIREBASE_PROJECT_ID=your_project_id
# VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
# VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
# VITE_FIREBASE_APP_ID=your_app_id

# Demo Firebase Configuration (for testing)
VITE_FIREBASE_API_KEY=demo-api-key-replace-with-real
VITE_FIREBASE_AUTH_DOMAIN=demo-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=demo-interview-scheduler
VITE_FIREBASE_STORAGE_BUCKET=demo-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456

# EmailJS Configuration - Replace with your actual credentials
VITE_EMAILJS_SERVICE_ID=service_c1rq18t
VITE_EMAILJS_TEMPLATE_ID=template_34ve4ro
VITE_EMAILJS_PUBLIC_KEY=MTRXLJAQcdTTQfAv6

# Google OAuth Configuration - Replace with your actual Client ID
# VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
`;

  fs.writeFileSync(envPath, envContent);
  console.log('\n✅ Switched to demo mode');
  console.log('🔧 The app will now run with mock data and demo authentication');
  console.log('🔄 Please restart your development server for changes to take effect');
}

// Handle script execution
if (require.main === module) {
  setupFirebase().catch(console.error);
}

module.exports = {
  setupFirebase,
  configureFirebase,
  testFirebaseConfig,
  switchToDemoMode
};
