import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import ReloadPrompt from './ReloadPrompt.jsx'
import OfflineBanner from './OfflineBanner.jsx'
import { Suspense } from 'react'
import { Loading } from './Status.jsx'

export default function Layout() {
  return (
    <>
      <Header />
      <OfflineBanner />
      <main className="container">
        <Suspense fallback={<Loading />}> {/* shown while a lazy page downloads */}
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ReloadPrompt />
    </>
  )
}