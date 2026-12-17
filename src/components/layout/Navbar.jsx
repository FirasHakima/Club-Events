import React from 'react'
import Button from '../ui/Button'
import { FaHeart } from 'react-icons/fa'
import { useFavorites } from '../../context/FavoritesContext'
import { Link, NavLink, useNavigate } from 'react-router-dom'

function Navbar() {
  const links = [
        {to: '/events', label: 'Events'},
        {to: '/registrations', label: 'My registrations'}
  ]
  const navigate = useNavigate();
  const { favorites } = useFavorites();
  return (
   <header className='border-b border-border bg-white'>
    <nav className='mx-auto flex items-center justify-between px-8 py-4'>
   <Link to='/events' className='text-lg font-bold text-primary'> 
    Club Events
   </Link>
   
   <div className='flex items-center gap-6'>

{links.map((link) => (
              <NavLink
              key= {link.to}
              to={link.to}
              className={({ isActive}) => `text-sm font-medium ${isActive
                ? 'text-primary underline underline-offset-4'
                : 'text-foreground hover:text-primary'
              }`}
              >
                {link.label}
              </NavLink>
            ))}

<span className='flex items-center gap-1 text-sm font-medium text-primary'>
  <FaHeart /> {favorites.length}
</span>

<Button size='sm' onClick={()=> navigate('/signup')}> Sign Up</Button>

   </div>
    </nav>
   </header>
  )
}

export default Navbar
