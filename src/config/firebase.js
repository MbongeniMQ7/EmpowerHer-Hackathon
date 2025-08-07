import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAOILjFNAuwxtaHSaspwMbrhi70Jn9hE8o",
  authDomain: "nakoneng-387f3.firebaseapp.com",
  projectId: "nakoneng-387f3",
  storageBucket: "nakoneng-387f3.firebasestorage.app",
  messagingSenderId: "287127652565",
  appId: "1:287127652565:web:6dc9a8c03de246c385fa5c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Storage
export const storage = getStorage(app);

export default app;
