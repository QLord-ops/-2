import { collection, addDoc, getDocs, query, orderBy } from 'firebase/firestore'
import { db, hasConfig } from './firebase'
import { reviews as staticReviews } from '../data/reviews'

export { hasConfig } from './firebase'

const COLLECTION = 'reviews'

/**
 * Add a new review to Firestore. Returns { success, error }.
 */
export async function addReview({ author: name, role, rating, text }) {
  if (!hasConfig || !db) {
    return { success: false, error: 'Firebase не налаштовано' }
  }
  try {
    await addDoc(collection(db, COLLECTION), {
      author: name?.trim() || 'Гість',
      role: role?.trim() || '',
      text: text?.trim() || '',
      rating: Math.min(5, Math.max(1, Number(rating) || 5)),
      createdAt: new Date(),
    })
    return { success: true }
  } catch (err) {
    return { success: false, error: err?.message || 'Помилка збереження' }
  }
}

/**
 * Fetch all reviews from Firestore. Falls back to static data if Firebase is not configured.
 */
export async function fetchReviews() {
  if (!hasConfig || !db) {
    return staticReviews
  }
  try {
    const q = query(
      collection(db, COLLECTION),
      orderBy('createdAt', 'desc')
    )
    const snap = await getDocs(q)
    const fromDb = snap.docs.map((doc) => {
      const d = doc.data()
      return {
        id: doc.id,
        author: d.author || 'Гість',
        role: d.role || '',
        text: d.text || '',
        rating: d.rating ?? 5,
        createdAt: d.createdAt?.toDate?.()?.getTime?.() ?? 0,
      }
    })
    // Якщо Firestore порожній — показуємо статичні відгуки
    if (fromDb.length === 0) return staticReviews
    return fromDb
  } catch {
    return staticReviews
  }
}
