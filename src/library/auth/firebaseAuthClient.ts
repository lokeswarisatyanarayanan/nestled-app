import {
  createUserWithEmailAndPassword,
  deleteUser,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from '@react-native-firebase/auth';

import type { AuthClient, AuthUser } from './authTypes';
import { normaliseEmail } from './credentialRules';
import { isHiddenResetError, toAuthError } from './firebaseAuthErrors';

const profileListeners = new Set<() => void>();

function toAuthUser(user: User, nameOverride?: string): AuthUser {
  return {
    id: user.uid,
    email: user.email ?? '',
    name: nameOverride ?? user.displayName ?? '',
  };
}

export const firebaseAuthClient: AuthClient = {
  async signUp({ name, email, password }) {
    try {
      const credential = await createUserWithEmailAndPassword(
        getAuth(),
        normaliseEmail(email),
        password,
      );
      await updateProfile(credential.user, { displayName: name.trim() });
      [...profileListeners].forEach(listener => listener());
      return toAuthUser(credential.user, name.trim());
    } catch (error) {
      throw toAuthError(error);
    }
  },

  async signIn({ email, password }) {
    try {
      const credential = await signInWithEmailAndPassword(
        getAuth(),
        normaliseEmail(email),
        password,
      );
      return toAuthUser(credential.user);
    } catch (error) {
      throw toAuthError(error);
    }
  },

  async sendPasswordReset(email) {
    try {
      await sendPasswordResetEmail(getAuth(), normaliseEmail(email));
    } catch (error) {
      if (isHiddenResetError(error)) return;
      throw toAuthError(error);
    }
  },

  async signOut() {
    try {
      await signOut(getAuth());
    } catch (error) {
      throw toAuthError(error);
    }
  },

  currentUser() {
    const user = getAuth().currentUser;
    return user ? toAuthUser(user) : null;
  },

  async changeName(name) {
    const user = getAuth().currentUser;
    if (!user) return;
    try {
      await updateProfile(user, { displayName: name.trim() });
      [...profileListeners].forEach(listener => listener());
    } catch (error) {
      throw toAuthError(error);
    }
  },

  async deleteAccount() {
    const user = getAuth().currentUser;
    if (!user) return;
    try {
      await deleteUser(user);
    } catch (error) {
      throw toAuthError(error);
    }
  },

  subscribeToUser(onUser) {
    const emitCurrentUser = () => {
      const user = getAuth().currentUser;
      onUser(user ? toAuthUser(user) : null);
    };

    profileListeners.add(emitCurrentUser);
    const stopListening = onAuthStateChanged(getAuth(), user => {
      onUser(user ? toAuthUser(user) : null);
    });

    return () => {
      profileListeners.delete(emitCurrentUser);
      stopListening();
    };
  },
};
