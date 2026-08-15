import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, MapPin, Tag, ChevronRight } from 'lucide-react';

const RestaurantCard = ({ restaurant }) => {
  const {
    id,
    name,
    cuisine,
    rating,
    reviewsCount,
    deliveryTime,
    deliveryFee,
    priceRange,
    image,
    offer
  } = restaurant;

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col group">
      {/* Image & Badge Overlay */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Rating Badge */}
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-gray-800">{rating}</span>
          <span className="text-[10px] text-gray-500">({reviewsCount})</span>
        </div>

        {/* Offer Tag */}
        {offer && (
          <div className="absolute bottom-3 left-3 bg-orange-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-md">
            <Tag className="w-3 h-3" />
            <span>{offer}</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="font-extrabold text-gray-900 text-lg group-hover:text-orange-600 transition-colors line-clamp-1">
              {name}
            </h3>
          </div>
          <p className="text-xs font-medium text-gray-500 mb-3 line-clamp-1">
            {cuisine}
          </p>

          <div className="flex items-center justify-between text-xs text-gray-600 border-t border-b border-gray-50 py-2.5 mb-4">
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-orange-500" />
              <span>{deliveryTime}</span>
            </div>
            <div>
              <span>{deliveryFee === 0 ? 'Free Delivery' : `₹${deliveryFee} Delivery`}</span>
            </div>
            <div className="font-semibold text-gray-800">
              {priceRange}
            </div>
          </div>
        </div>

        <Link
          to={`/restaurant/${id}`}
          className="w-full py-2.5 px-4 rounded-xl bg-orange-50 hover:bg-orange-600 text-orange-600 hover:text-white font-bold text-xs flex items-center justify-center gap-1 transition-all duration-200"
        >
          <span>View Menu</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

export default RestaurantCard;
