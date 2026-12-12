import { Link, useParams } from 'react-router'
import { useMemo, useCallback } from 'react'
import { useVendor } from '../hooks/useVendor.js'
import { useCart } from '../hooks/useCart.js'
import { useRecentlyViewed } from '../hooks/useRecentlyViewed.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function VendorPage() {
  const { id } = useParams()
  const { vendor, menu, loading, error } = useVendor(id)
  const { addToCart } = useCart()
  const { addRecentItem } = useRecentlyViewed()

  // Hooks must stay above the early returns below.
  const items = useMemo(
    () => (menu ?? []).map((item) => ({ ...item, vendorName: vendor?.name, vendorOwnerUid: vendor?.ownerUid ?? null })),
    [menu, vendor]
  )

  const handleAdd = useCallback((item) => {
    addToCart(item)
    addRecentItem(item, vendor.id, vendor.name)
  }, [addToCart, addRecentItem, vendor])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
  if (!vendor) return <p>Vendor not found. <Link to="/">Back to vendors</Link></p>

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <MenuList items={items} onAdd={handleAdd} />
    </section>
  )
}

export default VendorPage