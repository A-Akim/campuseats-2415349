import { Link } from 'react-router'

export default function RecentlyViewed({ items, onClear, pending }) {
  if (!items || items.length === 0) return null

  return (
    <div className="card" style={{ marginTop: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>Recently Viewed</h3>
        <button type="button" className="link danger" onClick={onClear}>
          Clear
        </button>
      </div>
      {pending && (
        <p className="pending-note">Waiting to sync: saved on this phone, it will update when you are online.</p>
      )}
      <ul className="recent-list">
        {items.map((item) => (
          <li key={item.id} className="recent-row">
            {/* Week 10: photo links are cached by the menu-images rule (CacheFirst) */}
            {item.photoUrl
              ? <img className="recent-thumb" src={item.photoUrl} alt="" loading="lazy" />
              : <span className="recent-thumb recent-letter" aria-hidden="true">{item.name.charAt(0)}</span>}
            <div>
              <Link to={`/vendor/${item.vendorId}`}>{item.name}</Link>
              <br />
              <small style={{ color: '#666' }}>{item.vendorName} · RM {item.price.toFixed(2)}</small>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}