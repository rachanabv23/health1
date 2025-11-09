import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Search, User } from 'lucide-react'

const BottomNavbar = () => {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path

  const navItems = [
    {
      path: '/',
      icon: Home,
      label: 'Home'
    },
    {
      path: '/search',
      icon: Search,
      label: 'Search'
    },
    {
      path: '/profile',
      icon: User,
      label: 'Profile'
    }
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex justify-around items-center h-16 px-4">
        {navItems.map(({ path, icon: Icon, label }) => (
          <Link
            key={path}
            to={path}
            className={`flex flex-col items-center justify-center space-y-1 py-2 px-3 rounded-lg transition-colors ${
              isActive(path)
                ? 'text-primary-600 bg-primary-50'
                : 'text-gray-600 hover:text-primary-600'
            }`}
          >
            <Icon className="h-5 w-5" />
            <span className="text-xs font-medium">{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default BottomNavbar