import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Building2, 
  Users, 
  CheckCircle, 
  XCircle, 
  Clock,
  Plus,
  TrendingUp,
  Calendar
} from 'lucide-react'
import { adminAPI } from '../../utils/api'

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await adminAPI.getDashboard()
      setDashboardData(response.data)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div>
      </div>
    )
  }

  const stats = dashboardData?.stats || {}
  const recentHospitals = dashboardData?.recentHospitals || []
  const recentRequests = dashboardData?.recentRequests || []

  const statCards = [
    {
      title: 'Total Hospitals',
      value: stats.totalHospitals || 0,
      icon: Building2,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700'
    },
    {
      title: 'Pending Requests',
      value: stats.pendingRequests || 0,
      icon: Clock,
      color: 'bg-yellow-500',
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-700'
    },
    {
      title: 'Accepted Requests',
      value: stats.acceptedRequests || 0,
      icon: CheckCircle,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700'
    },
    {
      title: 'Total Requests',
      value: stats.totalRequests || 0,
      icon: Users,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">
            Manage hospitals and user requests
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Link
            to="/admin/hospitals/new"
            className="bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-lg transition-colors flex items-center space-x-3"
          >
            <Plus className="h-6 w-6" />
            <span className="font-medium">Add New Hospital</span>
          </Link>
          
          <Link
            to="/admin/hospitals"
            className="bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 p-4 rounded-lg transition-colors flex items-center space-x-3"
          >
            <Building2 className="h-6 w-6" />
            <span className="font-medium">Manage Hospitals</span>
          </Link>
          
          <Link
            to="/admin/requests"
            className="bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 p-4 rounded-lg transition-colors flex items-center space-x-3"
          >
            <Users className="h-6 w-6" />
            <span className="font-medium">View Requests</span>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <stat.icon className={`h-6 w-6 ${stat.textColor}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Hospitals */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  Recent Hospitals
                </h2>
                <Link
                  to="/admin/hospitals"
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  View all
                </Link>
              </div>
            </div>
            <div className="p-6">
              {recentHospitals.length > 0 ? (
                <div className="space-y-4">
                  {recentHospitals.map((hospital) => (
                    <div key={hospital._id} className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {hospital.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {hospital.address.city}, {hospital.address.state}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">
                          {new Date(hospital.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">
                  No hospitals added yet
                </p>
              )}
            </div>
          </div>

          {/* Recent Requests */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  Recent Requests
                </h2>
                <Link
                  to="/admin/requests"
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  View all
                </Link>
              </div>
            </div>
            <div className="p-6">
              {recentRequests.length > 0 ? (
                <div className="space-y-4">
                  {recentRequests.map((request) => (
                    <div key={request._id} className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {request.userInfo.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {request.hospitalId?.name}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          request.status === 'pending' 
                            ? 'bg-yellow-100 text-yellow-800'
                            : request.status === 'accepted'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {request.status}
                        </span>
                        <p className="text-sm text-gray-500 mt-1">
                          {new Date(request.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">
                  No requests yet
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard