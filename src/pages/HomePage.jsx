import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, MapPin, Heart, Users, Award, Clock } from 'lucide-react'
import { hospitalAPI } from '../utils/api'
import HospitalCard from '../components/HospitalCard'

const HomePage = () => {
  const navigate = useNavigate()
  const [searchData, setSearchData] = useState({
    specialization: '',
    location: ''
  })
  const [featuredHospitals, setFeaturedHospitals] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeaturedHospitals()
  }, [])

  const fetchFeaturedHospitals = async () => {
    try {
      const response = await hospitalAPI.getAll({ limit: 6 })
      setFeaturedHospitals(response.data.hospitals)
    } catch (error) {
      console.error('Error fetching featured hospitals:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (searchData.specialization) params.set('specialization', searchData.specialization)
    if (searchData.location) params.set('city', searchData.location)
    navigate(`/search?${params.toString()}`)
  }

  const features = [
    {
      icon: Heart,
      title: 'Quality Healthcare',
      description: 'Find top-rated hospitals with excellent patient care'
    },
    {
      icon: Users,
      title: 'Expert Doctors',
      description: 'Connect with specialized medical professionals'
    },
    {
      icon: Award,
      title: 'Accredited Facilities',
      description: 'All hospitals are verified and accredited'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock healthcare assistance'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              Find the Best Healthcare
              <span className="block text-primary-200">Near You</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Discover quality hospitals, connect with expert doctors, and get the care you deserve
            </p>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-4 shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="relative">
                    <Heart className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Specialization (e.g., Cardiology)"
                      value={searchData.specialization}
                      onChange={(e) => setSearchData({...searchData, specialization: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900"
                    />
                  </div>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="City or Location"
                      value={searchData.location}
                      onChange={(e) => setSearchData({...searchData, location: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <Search className="h-5 w-5" />
                  <span>Search Hospitals</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose BoltCare?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We connect you with the best healthcare providers in your area
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Hospitals */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Featured Hospitals
              </h2>
              <p className="text-gray-600">
                Discover top-rated healthcare facilities
              </p>
            </div>
            <Link
              to="/search"
              className="btn-primary hidden md:inline-flex"
            >
              View All
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="card p-4 animate-pulse">
                  <div className="bg-gray-300 h-48 rounded mb-4"></div>
                  <div className="bg-gray-300 h-4 rounded mb-2"></div>
                  <div className="bg-gray-300 h-4 rounded w-3/4 mb-2"></div>
                  <div className="bg-gray-300 h-4 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredHospitals.map((hospital) => (
                <HospitalCard key={hospital._id} hospital={hospital} />
              ))}
            </div>
          )}

          <div className="text-center mt-8 md:hidden">
            <Link to="/search" className="btn-primary">
              View All Hospitals
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Find Your Healthcare Provider?
          </h2>
          <p className="text-lg text-primary-100 mb-8">
            Join thousands of patients who trust BoltCare for their healthcare needs
          </p>
          <Link
            to="/search"
            className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors inline-flex items-center space-x-2"
          >
            <Search className="h-5 w-5" />
            <span>Start Your Search</span>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage