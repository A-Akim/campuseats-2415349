import { Link } from 'react-router'
import { useRecentlyViewed } from '../hooks/useRecentlyViewed.js'
import RecentlyViewed from '../components/RecentlyViewed.jsx'


export default function RecentPage() {
  const { recentlyViewed, clearRecent, pending } = useRecentlyViewed()
  return (
    <section>
      <h2 className="section-title">Recently viewed</h2>
      {recentlyViewed.length === 0 ? (
        <p className="muted">
          Nothing viewed yet. <Link to="/">Browse the vendors</Link>
        </p>
      ) : (
        <RecentlyViewed items={recentlyViewed} onClear={clearRecent} pending={pending} />      )}
    </section>
  )
}