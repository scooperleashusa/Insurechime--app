import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
} from 'firebase/firestore'
import { db } from '@config/firebase.config'
import { Policy } from '@types/policy.types'

/**
 * Firebase Firestore Service for Policies
 */

const COLLECTION_NAME = 'policies'

export const getPoliciesFromFirestore = async (userId: string): Promise<Policy[]> => {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    )

    const querySnapshot = await getDocs(q)
    const policies: Policy[] = []

    querySnapshot.forEach(doc => {
      const data = doc.data()
      policies.push({
        id: doc.id,
        ...data,
        startDate: data.startDate?.toDate?.()?.toISOString() || data.startDate,
        endDate: data.endDate?.toDate?.()?.toISOString() || data.endDate,
        createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
        updatedAt: data.updatedAt?.toDate?.()?.toISOString() || data.updatedAt,
      } as Policy)
    })

    return policies
  } catch (error: any) {
    console.error('Firestore get policies error:', error)
    throw new Error('Failed to fetch policies')
  }
}

export const getPolicyByIdFromFirestore = async (policyId: string): Promise<Policy> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, policyId)
    const docSnap = await getDoc(docRef)

    if (!docSnap.exists()) {
      throw new Error('Policy not found')
    }

    const data = docSnap.data()
    return {
      id: docSnap.id,
      ...data,
      startDate: data.startDate?.toDate?.()?.toISOString() || data.startDate,
      endDate: data.endDate?.toDate?.()?.toISOString() || data.endDate,
      createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
      updatedAt: data.updatedAt?.toDate?.()?.toISOString() || data.updatedAt,
    } as Policy
  } catch (error: any) {
    console.error('Firestore get policy error:', error)
    throw new Error('Failed to fetch policy')
  }
}

export const createPolicyInFirestore = async (policyData: Partial<Policy>): Promise<Policy> => {
  try {
    const docRef = doc(collection(db, COLLECTION_NAME))
    
    const newPolicy = {
      ...policyData,
      id: docRef.id,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    }

    await setDoc(docRef, newPolicy)

    return {
      ...newPolicy,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as Policy
  } catch (error: any) {
    console.error('Firestore create policy error:', error)
    throw new Error('Failed to create policy')
  }
}

export const updatePolicyInFirestore = async (
  policyId: string,
  updates: Partial<Policy>
): Promise<Policy> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, policyId)
    
    await updateDoc(docRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    })

    return await getPolicyByIdFromFirestore(policyId)
  } catch (error: any) {
    console.error('Firestore update policy error:', error)
    throw new Error('Failed to update policy')
  }
}

export const deletePolicyFromFirestore = async (policyId: string): Promise<void> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, policyId)
    await deleteDoc(docRef)
  } catch (error: any) {
    console.error('Firestore delete policy error:', error)
    throw new Error('Failed to delete policy')
  }
}
