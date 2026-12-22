import { useEffect, useState } from 'react'
import { useAuth } from './useAuth.js'
import { subscribeToRecentlyViewed, saveRecentlyViewed } from '../services/recent.js'
import { addToRecent } from '../features.js'

export function useRecentlyViewed() {
  const { user } = useAuth()
  const [recentlyViewed, setRecentlyViewed] = useState([])
  const [pending, setPending] = useState(false) // Week 11: still queued on this phone?

  useEffect(() => {
    if (!user) return

    const unsubscribe = subscribeToRecentlyViewed(
      user.uid,
      (items, isPending) => {
        setRecentlyViewed(items)
        setPending(isPending)
      },
      (err) => console.error('Recently viewed listener error:', err)
    )

    return unsubscribe
  }, [user])

  // Week 11: don't await. Offline, the promise only resolves after reconnecting,
  // but the local cache (and our list) updates immediately.
  function addRecentItem(item, vendorId, vendorName) {
    if (!user) return
    const updated = addToRecent(recentlyViewed, item, vendorId, vendorName)
    saveRecentlyViewed(user.uid, updated)
      .catch((err) => console.error('Failed to save recently viewed:', err))
  }

  function clearRecent() {
    if (!user) return
    saveRecentlyViewed(user.uid, [])
      .catch((err) => console.error('Failed to clear recently viewed:', err))
  }

  return { recentlyViewed, addRecentItem, clearRecent, pending }
}