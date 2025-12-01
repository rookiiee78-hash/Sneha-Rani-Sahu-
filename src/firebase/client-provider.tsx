"use client";

import { initializeFirebase, FirebaseProvider, getFirebase } from "@/firebase";

// Initialize Firebase
const { app, auth, firestore } = initializeFirebase();

export function FirebaseClientProvider({ children }: { children: React.ReactNode }) {
  // Memoize the value to prevent re-renders
  const firebaseContextValue = {
    getFirebase: () => ({ app, auth, firestore }),
  };

  return (
    <FirebaseProvider
      app={app}
      auth={auth}
      firestore={firestore}
      value={firebaseContextValue}
    >
      {children}
    </FirebaseProvider>
  );
}
