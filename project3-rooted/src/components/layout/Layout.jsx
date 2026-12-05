import { Link, NavLink, Outlet } from 'react-router-dom'
import { ChevronDown, Plus } from 'lucide-react'
import { useArchive } from '../../context/ArchiveContext.jsx'
import ScrollToTop from './ScrollToTop.jsx'
import Toast from '../ui/Toast.jsx'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/archive', label: 'Archive' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/collections', label: 'Collections' },
  { to: '/members', label: 'Members' },
]

export default function Layout() {
  const { spaces, currentSpaceId, setCurrentSpaceId } = useArchive()

  return (
    <>
      <ScrollToTop />
      <Toast />      
      <a className="skip-link" href="#main">Skip to content</a>      
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="wordmark" aria-label="ROOTED home">
            ROOT<span>ED</span>
          </Link>

          <nav className="main-nav" aria-label="Main">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <div className="space-switcher">
              <label className="sr-only" htmlFor="space-select">
                Current space
              </label>
              <select
                id="space-select"
                value={currentSpaceId}
                onChange={(e) => setCurrentSpaceId(e.target.value)}
              >
                {spaces.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </div>
            <Link to="/add" className="btn btn-primary btn-add" aria-label="Add a memory">
              <Plus size={18} aria-hidden="true" />
              <span className="btn-add-label">Add a memory</span>
            </Link>
          </div>
        </div>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">ROOTED · A class prototype. Every family has stories worth keeping.</div>
      </footer>
    </>
  )
}
