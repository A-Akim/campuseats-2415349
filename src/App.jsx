import { BrowserRouter, Routes, Route } from 'react-router'
import { CartProvider } from './context/CartProvider'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import VendorPage from './pages/VendorPage'
import CartPage from './pages/CartPage'
import OrdersPage from './pages/OrdersPage'
import NotFoundPage from './pages/NotFoundPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ProtectedRoute from './components/ProtectedRoute'
import RoleRoute from './components/RoleRoute.jsx'
import { AuthProvider } from './context/AuthProvider'
import BecomeVendorPage from './pages/BecomeVendorPage.jsx'
import RecentPage from './pages/RecentPage.jsx'
import './index.css'
import { lazy } from 'react'

const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'))
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'))
const SeedPage = lazy(() => import('./pages/SeedPage.jsx'))

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="vendor/:id" element={<VendorPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              {import.meta.env.DEV && <Route path="seed" element={<SeedPage />} />}

              {/* Everything inside ProtectedRoute needs a signed-in user */}
              <Route element={<ProtectedRoute />}>
                <Route path="cart" element={<CartPage />} />
                <Route path="orders" element={<OrdersPage />} />
                <Route path="recent" element={<RecentPage />} />
                <Route path="become-vendor" element={<BecomeVendorPage />} />
              </Route>

              <Route element={<RoleRoute roles={['vendor']} />}>
                <Route path="dashboard" element={<DashboardPage />} />
              </Route>

              <Route element={<RoleRoute roles={['vendor']} />}>
                <Route path="dashboard" element={<DashboardPage />} />
              </Route>
              <Route element={<RoleRoute roles={['admin']} />}>
                <Route path="admin" element={<AdminPage />} />
              </Route>
              {import.meta.env.DEV && (
                <Route element={<RoleRoute roles={['admin']} />}>
                  <Route path="seed" element={<SeedPage />} />
                </Route>
              )}

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}