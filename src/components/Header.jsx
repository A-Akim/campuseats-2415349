import { NavLink, useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { useInstallPrompt } from '../hooks/useInstallPrompt.js'

function Header() {
  const { count } = useCart()
  const { user, role, logout } = useAuth()
  const { canInstall, install } = useInstallPrompt()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <header className="header">
      <NavLink to="/" end className="logo-link">
        <h1 className="logo">CampusEats</h1>
      </NavLink>
      <nav className="nav">
        <NavLink to="/" end>Vendors</NavLink>
        <NavLink to="/orders">My Orders</NavLink>
        {user && <NavLink to="/recent">Recent</NavLink>}
        <NavLink to="/cart" className="link cart">
          Cart <span className="badge">{count}</span>
        </NavLink>

        {role === 'vendor' && <NavLink to="/dashboard">Dashboard</NavLink>}
        {role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
        {role === 'student' && <NavLink to="/become-vendor">Sell food</NavLink>}

        {canInstall && (
          <button type="button" className="link install-btn" onClick={install}>
            Install app
          </button>
        )}

        {user ? (
          <>
            <span className="user-name">Hi, {user.displayName || user.email}</span>
            <button type="button" className="link" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </header>
  )
}

export default Header