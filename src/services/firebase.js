import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const rawConfig = typeof __firebase_config !== 'undefined'
  ? __firebase_config
  : import.meta.env.VITE_FIREBASE_CONFIG || '{}';

let firebaseConfig = {};
try {
  firebaseConfig = JSON.parse(rawConfig);
} catch (err) {
  console.error('Failed to parse Firebase config', err);
  firebaseConfig = {};
}

if (!firebaseConfig || Object.keys(firebaseConfig).length === 0) {
  throw new Error('Firebase config missing. Provide __firebase_config or VITE_FIREBASE_CONFIG.');
}

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const appId = typeof __app_id !== 'undefined'
  ? __app_id
  : (import.meta.env.VITE_APP_ID || 'default-app-id');
