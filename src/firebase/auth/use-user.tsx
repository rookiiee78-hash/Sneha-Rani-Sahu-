'use client';

import { useEffect, useState } from 'react';
import { getAuth, onAuthStateChanged, onIdTokenChanged, User } from 'firebase/auth';

const setCookie = (name: string, value: string, days: number) => {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days*24*60*60*1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "")  + expires + "; path=/";
}

const eraseCookie = (name: string) => {   
    document.cookie = name+'=; Max-Age=-99999999;';  
}

export const useUser = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onIdTokenChanged(auth, async (user) => {
      setUser(user);
      setLoading(false);
      if (user) {
        const token = await user.getIdToken();
        setCookie('firebaseIdToken', token, 1);
      } else {
        eraseCookie('firebaseIdToken');
      }
    });

    return () => unsubscribe();
  }, []);

  return { user, loading };
};
