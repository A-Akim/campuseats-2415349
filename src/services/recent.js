import { doc, onSnapshot, setDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

// Live listener for the student's recently viewed document.
// Week 11: includeMetadataChanges runs this again when a queued write reaches the server,
// so we can tell the UI whether the list is still waiting on this phone.
export function subscribeToRecentlyViewed(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'recent', uid),
    { includeMetadataChanges: true },
    (snap) => {
      const items = snap.exists() ? (snap.data().items ?? []) : []
      onData(items, snap.metadata.hasPendingWrites)
    },
    onError
  )
}

// Write the updated array back to Firestore (offline: queued on the phone).
export function saveRecentlyViewed(uid, items) {
  return setDoc(doc(db, 'recent', uid), { items })
}