import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Heart, Search, User, Settings } from 'lucide-react'

const Header = () => {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-primary-600 p-2 rounded-lg">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-primary-700">BoltCare</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`font-medium transition-colors ${
                isActive('/') 
                  ? 'text-primary-600' 
                  : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              Home
            </Link>
            <Link
              to="/search"
              className={`font-medium transition-colors ${
                isActive('/search') 
                  ? 'text-primary-600' 
                  : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              Find Hospitals
            </Link>
            <Link
              to="/admin"
              className={`font-medium transition-colors ${
                location.pathname.startsWith('/admin') 
                  ? 'text-primary-600' 
                  : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              Admin Panel
            </Link>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            <Link
              to="/search"
              className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <Search className="h-5 w-5" />
            </Link>
            <button className="p-2 text-gray-600 hover:text-primary-600 transition-colors">
              <User className="h-5 w-5" />
            </button>
            <Link
              to="/admin"
              className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <Settings className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header