import React, { useState, useEffect } from 'react'
import { CheckCircle, XCircle, Clock, User, Building2, Mail, Phone } from 'lucide-react'
import { userRequestAPI } from '../../utils/api'

const RequestManagement = () => {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [pagination, setPagination] = useState({})
  const [processingId, setProcessingId] = useState(null)

  useEffect(() => {
    fetchRequests()
  }, [filter])

  const fetchRequests = async () => {
    setLoading(true)
    try {
      const params = {}
      if (filter !== 'all') params.status = filter

      const response = await userRequestAPI.getAll(params)
      setRequests(response.data.requests)
      setPagination(response.data.pagination)
    } catch (error) {
      console.error('Error fetching requests:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (requestId, status, adminNotes = '') => {
    setProcessingId(requestId)
    try {
      await userRequestAPI.updateStatus(requestId, { status, adminNotes })
      alert(`Request ${status} successfully!`)
      fetchRequests()
    } catch (error) {
      console.error('Error updating request status:', error)
      alert('Failed to update request status. Please try again.')
    } finally {
      setProcessingId(null)
    }
  }

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      accepted: 'bg-green-100 text-green-800',
      declined: 'bg-red-100 text-red-800'
    }
    return badges[status] || badges.pending
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'declined':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-yellow-600" />
    }
  }

  const filterCounts = {
    all: requests.length,
    pending: requests.filter(r => r.status === 'pending').length,
    accepted: requests.filter(r => r.status === 'accepted').length,
    declined: requests.filter(r => r.status === 'declined').length
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Request Management
          </h1>
          <p className="text-gray-600">
            Manage user information requests and contact forms
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-sm border mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {[
                { key: 'all', label: 'All Requests', count: filterCounts.all },
                { key: 'pending', label: 'Pending', count: filterCounts.pending },
                { key: 'accepted', label: 'Accepted', count: filterCounts.accepted },
                { key: 'declined', label: 'Declined', count: filterCounts.declined }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    filter === tab.key
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <span className={`ml-2 py-0.5 px-2 rounded-full text-xs ${
                      filter === tab.key
                        ? 'bg-primary-100 text-primary-600'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            {loading ? 'Loading...' : `${pagination.total || 0} requests found`}
          </p>
        </div>

        {/* Requests List */}
        <div className="space-y-6">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading requests...</p>
            </div>
          ) : requests.length > 0 ? (
            requests.map((request) => (
              <div key={request._id} className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(request.status)}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {request.userInfo.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {new Date(request.createdAt).toLocaleDateString()} at{' '}
                        {new Date(request.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  
                  <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${getStatusBadge(request.status)}`}>
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* User Information */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                      <User className="h-4 w-4 mr-2" />
                      User Information
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span>{request.userInfo.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span>{request.userInfo.phone}</span>
                      </div>
                      {request.userInfo.message && (
                        <div className="mt-2">
                          <p className="text-gray-600 text-sm">
                            <strong>Message:</strong> {request.userInfo.message}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Hospital Information */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                      <Building2 className="h-4 w-4 mr-2" />
                      Hospital Information
                    </h4>
                    {request.hospitalId ? (
                      <div className="space-y-2 text-sm">
                        <p className="font-medium text-primary-700">
                          {request.hospitalId.name}
                        </p>
                        <p className="text-gray-600">
                          {request.hospitalId.address.city}, {request.hospitalId.address.state}
                        </p>
                        <p className="text-gray-600">
                          {request.hospitalId.contactInfo.phone}
                        </p>
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">Hospital information not available</p>
                    )}
                  </div>
                </div>

                {/* Request Type */}
                <div className="mb-4">
                  <span className="text-sm text-gray-600">
                    Request Type: <span className="font-medium capitalize">{request.requestType.replace('_', ' ')}</span>
                  </span>
                </div>

                {/* Admin Notes */}
                {request.adminNotes && (
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">
                      <strong>Admin Notes:</strong> {request.adminNotes}
                    </p>
                  </div>
                )}

                {/* Actions */}
                {request.status === 'pending' && (
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleStatusUpdate(request._id, 'accepted')}
                      disabled={processingId === request._id}
                      className="btn-primary flex items-center space-x-2 disabled:opacity-50"
                    >
                      {processingId === request._id ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                      ) : (
                        <CheckCircle className="h-4 w-4" />
                      )}
                      <span>Accept</span>
                    </button>
                    
                    <button
                      onClick={() => {
                        const notes = prompt('Enter reason for declining (optional):')
                        if (notes !== null) {
                          handleStatusUpdate(request._id, 'declined', notes)
                        }
                      }}
                      disabled={processingId === request._id}
                      className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center space-x-2 disabled:opacity-50"
                    >
                      <XCircle className="h-4 w-4" />
                      <span>Decline</span>
                    </button>
                  </div>
                )}

                {/* Processed Info */}
                {request.status !== 'pending' && request.processedAt && (
                  <div className="text-sm text-gray-500">
                    Processed on {new Date(request.processedAt).toLocaleDateString()} by {request.processedBy}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No requests found
              </h3>
              <p className="text-gray-600">
                {filter === 'all' 
                  ? 'No user requests have been submitted yet'
                  : `No ${filter} requests found`
                }
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default RequestManagement