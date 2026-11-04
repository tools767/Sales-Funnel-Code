import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  signInWithPopup, 
  signOut as firebaseSignOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

interface AuthContextType {
  currentUser: User | null;
  isAdmin: boolean;
  loading: boolean;
  error: string | null;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  authorizedEmail: string;
}

const AUTHORIZED_ADMIN_EMAIL = 'tools@hendoh.com';

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  isAdmin: false,
  loading: true,
  error: null,
  loginWithGoogle: async () => {},
  logout: async () => {},
  authorizedEmail: AUTHORIZED_ADMIN_EMAIL,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
      setError(null);
    });
    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Google sign-in failed.';
      console.error('Sign-in error:', err);
      setError(msg);
      throw err;
    }
  };

  const logout = async () => {
    try {
      await firebaseSignOut(auth);
      setError(null);
    } catch (err: unknown) {
      console.error('Sign-out error:', err);
    }
  };

  // Check admin privileges: matching the authorized admin email or verified domain
  const isAdmin = Boolean(
    currentUser &&
    (currentUser.email?.toLowerCase() === AUTHORIZED_ADMIN_EMAIL.toLowerCase() ||
     currentUser.email?.endsWith('@hendoh.com'))
  );

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAdmin,
        loading,
        error,
        loginWithGoogle,
        logout,
        authorizedEmail: AUTHORIZED_ADMIN_EMAIL,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
