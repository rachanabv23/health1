import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Clock, 
  Star, 
  Award,
  Car,
  Wifi,
  ChevronLeft,
  ChevronRight,
  Info,
  MessageCircle,
  Eye
} from 'lucide-react'
import { hospitalAPI, userRequestAPI } from '../utils/api'
import ContactFormModal from '../components/ContactFormModal'

const HospitalDetailPage = () => {
  const { id } = useParams()
  const [hospital, setHospital] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showContactModal, setShowContactModal] = useState(false)
  const [requestingInfo, setRequestingInfo] = useState(false)

  useEffect(() => {
    fetchHospital()
  }, [id])

  const fetchHospital = async () => {
    try {
      const response = await hospitalAPI.getById(id)
      setHospital(response.data)
    } catch (error) {
      console.error('Error fetching hospital:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRequestInfo = async () => {
    setRequestingInfo(true)
    try {
      // For demo purposes, using dummy user data
      // In a real app, this would come from user authentication
      await userRequestAPI.create({
        hospitalId: id,
        userInfo: {
          name: 'Demo User',
          email: 'demo@example.com',
          phone: '+1234567890',
          message: 'Requesting information about your services'
        },
        requestType: 'info_request'
      })
      
      alert('Information request sent successfully! You will receive an email once approved.')
    } catch (error) {
      console.error('Error requesting info:', error)
      alert('Failed to send request. Please try again.')
    } finally {
      setRequestingInfo(false)
    }
  }

  const nextImage = () => {
    if (hospital?.imageGallery?.length > 1) {
      setCurrentImageIndex((prev) => 
        prev === hospital.imageGallery.length - 1 ? 0 : prev + 1
      )
    }
  }

  const prevImage = () => {
    if (hospital?.imageGallery?.length > 1) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? hospital.imageGallery.length - 1 : prev - 1
      )
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div>
      </div>
    )
  }

  if (!hospital) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Hospital not found</h2>
          <p className="text-gray-600">The hospital you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  const images = hospital.imageGallery?.length > 0 
    ? hospital.imageGallery 
    : ['https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg']

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Image Carousel */}
        <div className="relative h-64 md:h-96 rounded-lg overflow-hidden mb-8">
          <img
            src={images[currentImageIndex]}
            alt={hospital.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg'
            }}
          />
          
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              
              {/* Image indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hospital Header */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h1 className="text-3xl font-bold text-primary-700 mb-4">
                {hospital.name}
              </h1>
              
              {/* Rating */}
              {hospital.rating > 0 && (
                <div className="flex items-center mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(hospital.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-gray-600">
                    {hospital.rating.toFixed(1)} ({hospital.totalReviews} reviews)
                  </span>
                </div>
              )}

              {/* Specializations */}
              <div className="flex flex-wrap gap-2 mb-4">
                {hospital.specializations.map((spec, index) => (
                  <span
                    key={index}
                    className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="text-gray-700 leading-relaxed">
                {hospital.profileDescription}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Get in Touch</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => setShowContactModal(true)}
                  className="btn-primary flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Contact Now</span>
                </button>
                
                <button
                  onClick={handleRequestInfo}
                  disabled={requestingInfo}
                  className="btn-primary flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {requestingInfo ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  ) : (
                    <Info className="h-5 w-5" />
                  )}
                  <span>Request Info</span>
                </button>
                
                <button className="btn-secondary flex items-center justify-center space-x-2">
                  <Eye className="h-5 w-5" />
                  <span>View Profile</span>
                </button>
              </div>
            </div>

            {/* Services & Facilities */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Services & Facilities</h2>
              
              {hospital.services?.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Services</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {hospital.services.map((service, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                        <span className="text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {hospital.facilities?.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Facilities</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {hospital.facilities.map((facility, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                        <span className="text-gray-700">{facility}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Operating Hours */}
            {hospital.operatingHours && (
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>Operating Hours</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(hospital.operatingHours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between items-center">
                      <span className="font-medium capitalize text-gray-800">{day}</span>
                      <span className="text-gray-600">
                        {hours.open && hours.close ? `${hours.open} - ${hours.close}` : 'Closed'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h2>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gray-900 font-medium">Address</p>
                    <p className="text-gray-600 text-sm">
                      {hospital.address.street}<br />
                      {hospital.address.city}, {hospital.address.state}<br />
                      {hospital.address.country} {hospital.address.zipCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  <div>
                    <p className="text-gray-900 font-medium">Phone</p>
                    <a 
                      href={`tel:${hospital.contactInfo.phone}`}
                      className="text-primary-600 hover:text-primary-700 text-sm"
                    >
                      {hospital.contactInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  <div>
                    <p className="text-gray-900 font-medium">Email</p>
                    <a 
                      href={`mailto:${hospital.contactInfo.email}`}
                      className="text-primary-600 hover:text-primary-700 text-sm"
                    >
                      {hospital.contactInfo.email}
                    </a>
                  </div>
                </div>

                {hospital.contactInfo.website && (
                  <div className="flex items-center space-x-3">
                    <Globe className="h-5 w-5 text-gray-400 flex-shrink-0" />
                    <div>
                      <p className="text-gray-900 font-medium">Website</p>
                      <a 
                        href={hospital.contactInfo.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700 text-sm"
                      >
                        Visit Website
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Additional Features */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Features</h2>
              
              <div className="space-y-3">
                {hospital.telemedicineAvailable && (
                  <div className="flex items-center space-x-2">
                    <Wifi className="h-5 w-5 text-primary-600" />
                    <span className="text-gray-700">Telemedicine Available</span>
                  </div>
                )}
                
                {hospital.parkingAvailable && (
                  <div className="flex items-center space-x-2">
                    <Car className="h-5 w-5 text-primary-600" />
                    <span className="text-gray-700">Parking Available</span>
                  </div>
                )}

                {hospital.accreditations?.length > 0 && (
                  <div className="flex items-start space-x-2">
                    <Award className="h-5 w-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-gray-700 font-medium">Accreditations</span>
                      <ul className="text-sm text-gray-600 mt-1">
                        {hospital.accreditations.map((acc, index) => (
                          <li key={index}>• {acc}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Insurance Providers */}
            {hospital.insuranceProviders?.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Insurance Accepted</h2>
                <div className="space-y-2">
                  {hospital.insuranceProviders.map((provider, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                      <span className="text-gray-700">{provider}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contact Form Modal */}
      <ContactFormModal
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
        hospital={hospital}
      />
    </div>
  )
}

export default HospitalDetailPage