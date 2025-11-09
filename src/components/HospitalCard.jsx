import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Star, Phone } from 'lucide-react'

const HospitalCard = ({ hospital }) => {
  const {
    _id,
    name,
    profileDescription,
    address,
    specializations,
    imageGallery,
    rating,
    totalReviews,
    contactInfo
  } = hospital

  const primaryImage = imageGallery?.[0] || 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg'

  return (
    <div className="card overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Hospital Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={primaryImage}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg'
          }}
        />
        {rating > 0 && (
          <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium">{rating.toFixed(1)}</span>
          </div>
        )}
      </div>

      {/* Hospital Info */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-primary-700 mb-2 line-clamp-2">
          {name}
        </h3>

        {/* Location */}
        <div className="flex items-center text-gray-600 mb-2">
          <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
          <span className="text-sm">
            {address.city}, {address.state}
          </span>
        </div>

        {/* Specializations */}
        <div className="flex flex-wrap gap-1 mb-3">
          {specializations.slice(0, 3).map((spec, index) => (
            <span
              key={index}
              className="bg-primary-100 text-primary-700 text-xs px-2 py-1 rounded-full"
            >
              {spec}
            </span>
          ))}
          {specializations.length > 3 && (
            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
              +{specializations.length - 3} more
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {profileDescription}
        </p>

        {/* Contact & Action */}
        <div className="flex items-center justify-between">
          <div className="flex items-center text-gray-600">
            <Phone className="h-4 w-4 mr-1" />
            <span className="text-sm">{contactInfo.phone}</span>
          </div>
          
          <Link
            to={`/hospital/${_id}`}
            className="btn-primary text-sm"
          >
            View Profile
          </Link>
        </div>

        {/* Reviews */}
        {totalReviews > 0 && (
          <div className="mt-2 text-xs text-gray-500">
            Based on {totalReviews} reviews
          </div>
        )}
      </div>
    </div>
  )
}

export default HospitalCard