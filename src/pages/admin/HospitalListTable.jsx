import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Plus, CreditCard as Edit, Trash2, MapPin, Phone } from 'lucide-react'
import { hospitalAPI } from '../../utils/api'

const HospitalListTable = () => {
  const [hospitals, setHospitals] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [pagination, setPagination] = useState({})

  useEffect(() => {
    fetchHospitals()
  }, [searchTerm])

  const fetchHospitals = async () => {
    setLoading(true)
    try {
      const params = {}
      if (searchTerm) params.search = searchTerm

      const response = await hospitalAPI.getAll(params)
      setHospitals(response.data.hospitals)
      setPagination(response.data.pagination)
    } catch (error) {
      console.error('Error fetching hospitals:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      try {
        await hospitalAPI.delete(id)
        alert('Hospital deleted successfully!')
        fetchHospitals()
      } catch (error) {
        console.error('Error deleting hospital:', error)
        alert('Failed to delete hospital. Please try again.')
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Manage Hospitals
              </h1>
              <p className="text-gray-600">
                View and manage all registered hospitals
              </p>
            </div>
            <Link
              to="/admin/hospitals/new"
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Add Hospital</span>
            </Link>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search hospitals by name, location, or specialization..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            {loading ? 'Loading...' : `${pagination.total || 0} hospitals found`}
          </p>
        </div>

        {/* Hospitals Table */}
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading hospitals...</p>
            </div>
          ) : hospitals.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Hospital
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Specializations
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {hospitals.map((hospital) => (
                    <tr key={hospital._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-12 w-12">
                            <img
                              className="h-12 w-12 rounded-lg object-cover"
                              src={hospital.imageGallery?.[0] || 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg'}
                              alt={hospital.name}
                              onError={(e) => {
                                e.target.src = 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg'
                              }}
                            />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {hospital.name}
                            </div>
                            <div className="text-sm text-gray-500 line-clamp-1">
                              {hospital.profileDescription}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-900">
                          <MapPin className="h-4 w-4 text-gray-400 mr-1" />
                          <div>
                            <div>{hospital.address.city}, {hospital.address.state}</div>
                            <div className="text-gray-500">{hospital.address.country}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          <div className="flex items-center mb-1">
                            <Phone className="h-4 w-4 text-gray-400 mr-1" />
                            {hospital.contactInfo.phone}
                          </div>
                          <div className="text-gray-500">
                            {hospital.contactInfo.email}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {hospital.specializations.slice(0, 2).map((spec, index) => (
                            <span
                              key={index}
                              className="inline-flex px-2 py-1 text-xs font-medium bg-primary-100 text-primary-700 rounded-full"
                            >
                              {spec}
                            </span>
                          ))}
                          {hospital.specializations.length > 2 && (
                            <span className="inline-flex px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full">
                              +{hospital.specializations.length - 2} more
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <Link
                            to={`/admin/hospitals/edit/${hospital._id}`}
                            className="text-primary-600 hover:text-primary-900 p-1 rounded hover:bg-primary-50"
                          >
                            <Edit className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(hospital._id, hospital.name)}
                            className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-12 w-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No hospitals found
              </h3>
              <p className="text-gray-600 mb-4">
                {searchTerm 
                  ? 'Try adjusting your search criteria'
                  : 'Get started by adding your first hospital'
                }
              </p>
              <Link
                to="/admin/hospitals/new"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Add Hospital</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default HospitalListTable