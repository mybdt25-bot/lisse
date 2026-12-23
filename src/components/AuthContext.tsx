import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { ADMIN_EMAIL, type ShadeName, VALID_SHADES } from '../data/rhodeData';
import { auth, db, googleProvider, testConnection } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  signingIn: boolean;
  authError: string | null;
  preferredShade: ShadeName | null;
  signInWithGoogle: () => Promise<User | null>;
  logOut: () => Promise<void>;
  savePreferredShade: (shade: ShadeName) => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [preferredShade, setPreferredShade] = useState<ShadeName | null>(null);

  useEffect(() => {
    void testConnection();
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setIsAdmin(false);
        setPreferredShade(null);
        setAuthReady(true);
        return;
      }

      const emailAdmin =
        Boolean(nextUser.emailVerified) && nextUser.email === ADMIN_EMAIL;

      let recordAdmin = false;
      try {
        const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
        recordAdmin = adminSnap.exists();
      } catch {
        recordAdmin = false;
      }
      setIsAdmin(emailAdmin || recordAdmin);

      if (nextUser.emailVerified) {
        try {
          const profilePath = `users/${nextUser.uid}/profile/info`;
          const profileSnap = await getDoc(doc(db, profilePath));
          if (profileSnap.exists()) {
            const data = profileSnap.data();
            if (
              typeof data.preferredShade === 'string' &&
              VALID_SHADES.includes(data.preferredShade as ShadeName)
            ) {
              setPreferredShade(data.preferredShade as ShadeName);
            }
          }
        } catch (err) {
          console.error('Could not load user profile:', err);
        }
      }

      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<User | null> => {
    setSigningIn(true);
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error: unknown) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code: string }).code)
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return null;
      }
      setAuthError('Sign-in could not be completed. Please try again.');
      return null;
    } finally {
      setSigningIn(false);
    }
  }, []);

  const logOut = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const savePreferredShade = useCallback(
    async (shade: ShadeName) => {
      if (shade === preferredShade) return;
      setPreferredShade(shade);
      const current = auth.currentUser;
      if (!current || !current.emailVerified) return;
      const profilePath = `users/${current.uid}/profile/info`;
      try {
        const displayName = (current.displayName || '').slice(0, 100);
        await setDoc(
          doc(db, profilePath),
          {
            ownerId: current.uid,
            displayName,
            preferredShade: shade,
            updatedAt: serverTimestamp(),
          },
          { merge: false }
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, profilePath);
      }
    },
    [preferredShade]
  );

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      authReady,
      isAdmin,
      signingIn,
      authError,
      preferredShade,
      signInWithGoogle,
      logOut,
      savePreferredShade,
      clearAuthError,
    }),
    [
      user,
      authReady,
      isAdmin,
      signingIn,
      authError,
      preferredShade,
      signInWithGoogle,
      logOut,
      savePreferredShade,
      clearAuthError,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
