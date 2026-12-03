import 'dotenv/config'; 
import { initializeApp } from "firebase/app"; 
import { getFirestore } from 'firebase/firestore'; 


const requiredEnvVars = [
    'FIREBASE_API_KEY',
    'FIREBASE_AUTH_DOMAIN',
    'FIREBASE_PROJECT_ID',
    'FIREBASE_STORAGE_BUCKET',
    'FIREBASE_APP_ID'
];
const missingEnvVars = requiredEnvVars.filter((key) => !process.env[key]?.trim());

if (missingEnvVars.length > 0) {
    throw new Error(`Missing Firebase environment variables: ${missingEnvVars.join(', ')}. Check the .env file format.`);
}

const firebaseConfig = { 
    apiKey: process.env.FIREBASE_API_KEY, 
    authDomain: process.env.FIREBASE_AUTH_DOMAIN, 
    projectId: process.env.FIREBASE_PROJECT_ID, 
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET, 
    messagingSenderId: "26924924899", 
    appId: process.env.FIREBASE_APP_ID 
}; 
 
  // Initialize Firebase 
const app = initializeApp(firebaseConfig); 
console.log('Firebase app initialized with config:', firebaseConfig);
 
  // Initialize Firestore 
const db = getFirestore(app); 
 
export { db }; 