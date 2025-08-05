// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Check if we have valid Firebase credentials (not demo ones)
const hasValidFirebaseConfig = () => {
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
  const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
  
  // Don't initialize Firebase if using demo/placeholder values
  if (!apiKey || !projectId || 
      apiKey.includes('demo') || apiKey === "AIzaSyDKJ6N1K1b1c1d1e1f1g1h1i1j1k1l1m1n1" ||
      projectId.includes('demo') || projectId === "interview-scheduler-demo" ||
      apiKey.startsWith('demo-') || projectId.startsWith('demo-')) {
    return false;
  }
  
  return true;
};

let app: any = null;
let auth: any = null;
let db: any = null;

if (hasValidFirebaseConfig()) {
  try {
    // Your Firebase configuration
    const firebaseConfig = {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID
    };

    // Initialize Firebase
    app = initializeApp(firebaseConfig);
    
    // Initialize Firebase Authentication and get a reference to the service
    auth = getAuth(app);
    
    // Initialize Cloud Firestore and get a reference to the service
    db = getFirestore(app);
    
    console.log('✅ Firebase initialized successfully');
  } catch (error) {
    console.error('❌ Firebase initialization error:', error);
    // Create fallback objects to prevent app crashes
    auth = null;
    db = null;
  }
} else {
  console.log('🔧 Firebase not configured - using demo mode. Add valid Firebase credentials to .env to enable authentication.');
}

export { auth, db };
export default app;
