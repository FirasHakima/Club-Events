import Button from '../ui/Button'
import { FaHeart } from 'react-icons/fa'
import { useFavorites } from '../../context/FavoritesContext'
import { useAuth } from '../../context/AuthContext'
import { Link, NavLink, useNavigate } from 'react-router-dom'

const links = [
  { to: '/events', label: 'Events' },
  { to: '/registrations', label: 'My registrations' },
]

function Navbar() {
  const navigate = useNavigate()
  const { favorites } = useFavorites()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/events')
  }

  return (
    <header className="border-b border-border bg-white">
      <nav className="mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-4">
        <Link to="/events" className="text-lg font-bold text-primary">Club Events</Link>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium ${isActive ? 'text-primary underline underline-offset-4' : 'text-foreground hover:text-primary'}`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <span className="flex items-center gap-1 text-sm font-medium text-primary" aria-label={`${favorites.length} favorites`}>
            <FaHeart /> {favorites.length}
          </span>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted">Hi, {user.firstname}</span>
              <Button size="sm" variant="secondary" onClick={handleLogout}>Log out</Button>
            </div>
          ) : (
            <Button size="sm" onClick={() => navigate('/signup')}>Sign up</Button>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
