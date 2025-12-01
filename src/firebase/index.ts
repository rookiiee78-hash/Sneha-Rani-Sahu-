
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

export * from './provider';
export * from './auth/use-user';


let app: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

// Initialize Firebase
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

auth = getAuth(app);
firestore = getFirestore(app);

export function initializeFirebase() {
  return { app, auth, firestore };
}

// Helper for getting Firebase services
export function getFirebase() {
  return {
    app: initializeFirebase().app,
    auth: initializeFirebase().auth,
    firestore: initializeFirebase().firestore,
  };
}
