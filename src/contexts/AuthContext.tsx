import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import type { User } from '../types';

interface AuthContextType {
  currentUser: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string, role: 'hr' | 'candidate') => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (updates: Partial<User>) => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const clearError = () => setError(null);

  const handleAuthError = (error: any): string => {
    console.error('Authentication error:', error);
    
    if (error?.code) {
      switch (error.code) {
        case 'auth/user-not-found':
          return 'No account found with this email address.';
        case 'auth/wrong-password':
          return 'Incorrect password. Please try again.';
        case 'auth/email-already-in-use':
          return 'An account with this email already exists.';
        case 'auth/weak-password':
          return 'Password should be at least 6 characters long.';
        case 'auth/invalid-email':
          return 'Please enter a valid email address.';
        case 'auth/network-request-failed':
          return 'Network error. Please check your connection and try again.';
        case 'auth/too-many-requests':
          return 'Too many failed attempts. Please try again later.';
        case 'auth/popup-closed-by-user':
          return 'Sign-in was cancelled.';
        case 'auth/cancelled-popup-request':
          return 'Sign-in was cancelled.';
        default:
          return error.message || 'An authentication error occurred.';
      }
    }
    
    return error?.message || 'An unexpected error occurred.';
  };

  useEffect(() => {
    if (!auth || !db) {
      console.log('🔧 Using demo authentication - Firebase not configured');
      // In demo mode, set up a default user
      const demoUser: User = {
        id: 'demo-user-hr',
        email: 'hr@demo.com',
        name: 'Demo HR User',
        role: 'hr',
        timezone: 'America/New_York',
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setCurrentUser(demoUser);
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      
      if (user) {
        try {
          // Get user data from Firestore
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            setCurrentUser({ id: user.uid, ...userDoc.data() } as User);
          } else {
            // Create user document if it doesn't exist
            const newUser: User = {
              id: user.uid,
              email: user.email || '',
              name: user.displayName || '',
              role: 'candidate',
              timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
              createdAt: new Date(),
              updatedAt: new Date(),
            };
            await setDoc(doc(db, 'users', user.uid), newUser);
            setCurrentUser(newUser);
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
          setCurrentUser(null);
        }
      } else {
        setCurrentUser(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);
      
      if (!auth) {
        // Demo mode authentication
        console.log('🔧 Demo mode sign in');
        const demoUser: User = {
          id: email.includes('hr') ? 'demo-user-hr' : 'demo-user-candidate',
          email,
          name: email.includes('hr') ? 'Demo HR User' : 'Demo Candidate',
          role: email.includes('hr') ? 'hr' : 'candidate',
          timezone: 'America/New_York',
          createdAt: new Date(),
          updatedAt: new Date()
        };
        setCurrentUser(demoUser);
        return;
      }
      
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      const errorMessage = handleAuthError(error);
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string, name: string, role: 'hr' | 'candidate') => {
    try {
      setError(null);
      setLoading(true);
      
      if (!auth || !db) {
        // Demo mode sign up
        console.log('🔧 Demo mode sign up');
        const demoUser: User = {
          id: `demo-user-${role}-${Date.now()}`,
          email,
          name,
          role,
          timezone: 'America/New_York',
          createdAt: new Date(),
          updatedAt: new Date()
        };
        setCurrentUser(demoUser);
        return;
      }
      
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      
      const newUser: User = {
        id: user.uid,
        email: user.email || '',
        name,
        role,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      await setDoc(doc(db, 'users', user.uid), newUser);
    } catch (error: any) {
      const errorMessage = handleAuthError(error);
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    try {
      setError(null);
      setLoading(true);
      
      if (!auth || !db) {
        // Demo mode Google sign in
        console.log('🔧 Demo mode Google sign in');
        const demoUser: User = {
          id: 'demo-user-google',
          email: 'demo@google.com',
          name: 'Demo Google User',
          role: 'candidate',
          timezone: 'America/New_York',
          createdAt: new Date(),
          updatedAt: new Date()
        };
        setCurrentUser(demoUser);
        return;
      }
      
      const provider = new GoogleAuthProvider();
      const { user } = await signInWithPopup(auth, provider);
      
      // Check if user already exists
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (!userDoc.exists()) {
        const newUser: User = {
          id: user.uid,
          email: user.email || '',
          name: user.displayName || '',
          role: 'candidate',
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        await setDoc(doc(db, 'users', user.uid), newUser);
      }
    } catch (error: any) {
      const errorMessage = handleAuthError(error);
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setError(null);
      
      if (!auth) {
        // Demo mode logout
        console.log('🔧 Demo mode logout');
        setCurrentUser(null);
        return;
      }
      
      await signOut(auth);
    } catch (error: any) {
      const errorMessage = handleAuthError(error);
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  const updateUserProfile = async (updates: Partial<User>) => {
    try {
      setError(null);
      
      if (!currentUser) {
        throw new Error('No user logged in');
      }
      
      if (!db) {
        // Demo mode update
        console.log('🔧 Demo mode profile update');
        const updatedUser = { ...currentUser, ...updates, updatedAt: new Date() };
        setCurrentUser(updatedUser);
        return;
      }
      
      const updatedUser = { ...currentUser, ...updates, updatedAt: new Date() };
      await updateDoc(doc(db, 'users', currentUser.id), updates);
      setCurrentUser(updatedUser);
    } catch (error: any) {
      const errorMessage = handleAuthError(error);
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  const value: AuthContextType = {
    currentUser,
    firebaseUser,
    loading,
    error,
    signIn,
    signUp,
    signInWithGoogle,
    logout,
    updateUserProfile,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
