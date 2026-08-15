import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Plus, Minus, Heart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

const FoodCard = ({ food, showRestaurantName = false }) => {
  const { addToCart, cartItems, updateQuantity } = useCart();
  const { showToast } = useToast();
  const { user, toggleFavorite } = useAuth();

  const {
    id,
    name,
    description,
    price,
    rating,
    isVeg,
    image,
    restaurantName
  } = food;

  const cartItem = cartItems.find((item) => item.id === id);
  const isFav = user?.favorites?.includes(id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(food);
    showToast(`Added "${name}" to cart!`, 'success');
  };

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(id);
    showToast(
      isFav ? `Removed "${name}" from favorites` : `Added "${name}" to favorites!`,
      'info'
    );
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col group relative">

      {/* Favorite Button */}
      <button
        onClick={handleFavoriteClick}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm text-gray-400 hover:text-red-500 hover:bg-white shadow-md transition-all"
        title={isFav ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Heart className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
      </button>

      {/* Image Container */}
      <Link to={`/food/${id}`} className="relative h-44 overflow-hidden block">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />

        {/* Veg/Non-Veg Badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm p-1 rounded-md shadow-sm">
          <div
            className={`w-3.5 h-3.5 border-2 ${
              isVeg ? 'border-green-600' : 'border-red-600'
            } flex items-center justify-center p-0.5`}
          >
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                isVeg ? 'bg-green-600' : 'bg-red-600'
              }`}
            />
          </div>
        </div>
      </Link>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {showRestaurantName && restaurantName && (
            <p className="text-[11px] font-bold uppercase tracking-wider text-orange-600 mb-1">
              {restaurantName}
            </p>
          )}

          <div className="flex items-start justify-between gap-2 mb-1">
            <Link to={`/food/${id}`}>
              <h3 className="font-extrabold text-gray-800 text-base hover:text-orange-600 transition-colors line-clamp-1">
                {name}
              </h3>
            </Link>
            <div className="flex items-center gap-1 shrink-0 bg-green-50 px-2 py-0.5 rounded-md text-green-700 text-xs font-bold">
              <Star className="w-3 h-3 fill-green-600 text-green-600" />
              <span>{rating}</span>
            </div>
          </div>

          <p className="text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Price and Add Button */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-auto">
          <div>
            <span className="text-xs text-gray-400 font-medium">Price</span>
            <p className="text-lg font-black text-gray-900">₹{price}</p>
          </div>

          {cartItem ? (
            <div className="flex items-center gap-2 bg-orange-600 text-white rounded-xl p-1 shadow-md">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  updateQuantity(id, -1);
                }}
                className="w-7 h-7 flex items-center justify-center hover:bg-orange-700 rounded-lg transition-colors font-bold"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-extrabold text-sm px-1 min-w-[16px] text-center">
                {cartItem.quantity}
              </span>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  updateQuantity(id, 1);
                }}
                className="w-7 h-7 flex items-center justify-center hover:bg-orange-700 rounded-lg transition-colors font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAddToCart}
              className="px-4 py-2 bg-orange-50 hover:bg-orange-600 text-orange-600 hover:text-white font-extrabold text-xs rounded-xl border border-orange-200 hover:border-orange-600 transition-all duration-200 shadow-sm flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>ADD</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
