import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  User,
  UserCredential,
} from 'firebase/auth'
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore'
import { auth, db } from '@config/firebase.config'
import { LoginCredentials, RegisterData, AuthResponse } from 'src/types/auth.types'

/**
 * Firebase Authentication Service
 */

export const loginWithFirebase = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  try {
    const userCredential: UserCredential = await signInWithEmailAndPassword(
      auth,
      credentials.email,
      credentials.password
    )

    const user = userCredential.user
    const token = await user.getIdToken()

    // Get user data from Firestore
    const userDoc = await getDoc(doc(db, 'users', user.uid))
    const userData = userDoc.data()

    return {
      user: {
        id: user.uid,
        email: user.email!,
        firstName: userData?.firstName || '',
        lastName: userData?.lastName || '',
        phone: userData?.phone,
        avatar: user.photoURL || undefined,
        role: userData?.role || 'customer',
        createdAt: user.metadata.creationTime!,
        updatedAt: user.metadata.lastSignInTime!,
      },
      token,
      refreshToken: user.refreshToken,
    }
  } catch (error: any) {
    console.error('Firebase login error:', error)
    throw new Error(error.message || 'Login failed')
  }
}

export const registerWithFirebase = async (data: RegisterData): Promise<AuthResponse> => {
  try {
    const userCredential: UserCredential = await createUserWithEmailAndPassword(
      auth,
      data.email,
      data.password
    )

    const user = userCredential.user

    // Update profile
    await updateProfile(user, {
      displayName: `${data.firstName} ${data.lastName}`,
    })

    // Store user data in Firestore
    await setDoc(doc(db, 'users', user.uid), {
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      role: 'customer',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })

    const token = await user.getIdToken()

    return {
      user: {
        id: user.uid,
        email: user.email!,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        role: 'customer',
        createdAt: user.metadata.creationTime!,
        updatedAt: user.metadata.lastSignInTime!,
      },
      token,
      refreshToken: user.refreshToken,
    }
  } catch (error: any) {
    console.error('Firebase registration error:', error)
    throw new Error(error.message || 'Registration failed')
  }
}

export const logoutFromFirebase = async (): Promise<void> => {
  try {
    await signOut(auth)
    localStorage.removeItem('token')
  } catch (error: any) {
    console.error('Firebase logout error:', error)
    throw new Error(error.message || 'Logout failed')
  }
}

export const resetPasswordWithFirebase = async (email: string): Promise<void> => {
  try {
    await sendPasswordResetEmail(auth, email)
  } catch (error: any) {
    console.error('Firebase password reset error:', error)
    throw new Error(error.message || 'Password reset failed')
  }
}

export const getCurrentUser = (): User | null => {
  return auth.currentUser
}

export const getUserToken = async (): Promise<string | null> => {
  const user = getCurrentUser()
  if (user) {
    return await user.getIdToken()
  }
  return null
}

export const updateUserProfile = async (updates: {
  displayName?: string
  photoURL?: string
}): Promise<void> => {
  const user = getCurrentUser()
  if (!user) throw new Error('No user logged in')

  await updateProfile(user, updates)
  
  // Update Firestore
  await updateDoc(doc(db, 'users', user.uid), {
    ...updates,
    updatedAt: new Date().toISOString(),
  })
}
