import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDGc2qenlNv6mkz6snh6g6BMo7bkYvh8zs",
  authDomain: "samplearun-7cf46.firebaseapp.com",
  projectId: "samplearun-7cf46",
  storageBucket: "samplearun-7cf46.firebasestorage.app",
  messagingSenderId: "182496141703",
  appId: "1:182496141703:web:331c2389b17a0bca33f322",
  measurementId: "G-YGEBM0RJL7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;