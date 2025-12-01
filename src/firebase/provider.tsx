
"use client";

import { createContext, useContext } from "react";
import type { FirebaseApp } from "firebase/app";
import type { Auth } from "firebase/auth";
import type { Firestore } from "firebase/firestore";

// Define the context shape
interface FirebaseContextValue {
  getFirebase: () => {
    app: FirebaseApp;
    auth: Auth;
    firestore: Firestore;
  };
}

// Create the context
const FirebaseContext = createContext<FirebaseContextValue | null>(null);

// Custom hook to use the Firebase context
export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error("useFirebase must be used within a FirebaseProvider");
  }
  return context;
};

export const useFirebaseApp = () => useFirebase().getFirebase().app;
export const useAuth = () => useFirebase().getFirebase().auth;
export const useFirestore = () => useFirebase().getFirebase().firestore;

// Provider component
export function FirebaseProvider({
  children,
  app,
  auth,
  firestore,
  value,
}: {
  children: React.ReactNode;
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
  value: FirebaseContextValue;
}) {
  return (
    <FirebaseContext.Provider value={value}>
      {children}
    </FirebaseContext.Provider>
  );
}
