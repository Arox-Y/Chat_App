import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyD6O0BV0ARXdn4saZ_XlbBEjyL6LkCI4lg",
  authDomain: "chat-app-32225.firebaseapp.com",
  projectId: "chat-app-32225",
  storageBucket: "chat-app-32225.firebasestorage.app",
  messagingSenderId: "893807616298",
  appId: "1:893807616298:web:3ecacced2d65e934ec7e53"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
