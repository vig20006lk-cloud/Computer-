import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Plus, Minus, Heart, ShoppingBag, ArrowLeft, ShieldCheck, Clock, Utensils } from 'lucide-react';
import { foods } from '../data/foods';
import { restaurants } from '../data/restaurants';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import FoodCard from '../components/FoodCard';

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { user, toggleFavorite } = useAuth();

  const [quantity, setQuantity] = useState(1);

  const food = foods.find((f) => f.id === id) || foods[0];
  const restaurant = restaurants.find((r) => r.id === food.restaurantId) || restaurants[0];

  const isFav = user?.favorites?.includes(food.id);

  const relatedFoods = foods
    .filter((f) => f.restaurantId === food.restaurantId && f.id !== food.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(food, quantity, restaurant);
    showToast(`Added ${quantity} x "${food.name}" to cart!`, 'success');
  };

  const handleBuyNow = () => {
    addToCart(food, quantity, restaurant);
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">

      {/* Back link */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-orange-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      {/* FOOD DETAILS CONTAINER */}
      <div className="bg-white rounded-3xl p-6 md:p-10 border border-gray-100 shadow-lg grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* Left: Food Image */}
        <div className="relative h-80 sm:h-96 md:h-[420px] rounded-2xl overflow-hidden shadow-md">
          <img
            src={food.image}
            alt={food.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-md">
            <div
              className={`w-4 h-4 border-2 ${
                food.isVeg ? 'border-green-600' : 'border-red-600'
              } flex items-center justify-center p-0.5`}
            >
              <div
                className={`w-2 h-2 rounded-full ${
                  food.isVeg ? 'bg-green-600' : 'bg-red-600'
                }`}
              />
            </div>
          </div>

          <button
            onClick={() => {
              toggleFavorite(food.id);
              showToast(
                isFav ? 'Removed from favorites' : 'Added to favorites!',
                'info'
              );
            }}
            className="absolute top-4 right-4 p-3 rounded-2xl bg-white/90 backdrop-blur-sm text-gray-400 hover:text-red-500 hover:bg-white shadow-md transition-all"
          >
            <Heart className={`w-5 h-5 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
          </button>
        </div>

        {/* Right: Info & Actions */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">

            {/* Restaurant Link */}
            <div className="flex items-center justify-between">
              <Link
                to={`/restaurant/${restaurant.id}`}
                className="inline-flex items-center gap-2 text-xs font-extrabold text-orange-600 bg-orange-50 px-3 py-1.5 rounded-xl hover:bg-orange-100 transition-colors"
              >
                <Utensils className="w-3.5 h-3.5" />
                <span>{restaurant.name}</span>
              </Link>

              <div className="flex items-center gap-1.5 bg-green-50 px-3 py-1 rounded-xl text-green-700 text-sm font-bold">
                <Star className="w-4 h-4 fill-green-600 text-green-600" />
                <span>{food.rating} ({food.reviewsCount || 120} reviews)</span>
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
              {food.name}
            </h1>

            <p className="text-2xl font-black text-orange-600">
              ₹{food.price}
            </p>

            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              {food.description}
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-b border-gray-100 py-4 text-xs font-semibold text-gray-600">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-500" />
                <span>Prep time: ~20 mins</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                <span>Hygienically Prepared</span>
              </div>
            </div>

          </div>

          {/* Quantity and Actions */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-extrabold uppercase text-gray-400">Quantity</span>
              <div className="flex items-center gap-3 bg-gray-100 rounded-2xl p-1.5 border border-gray-200">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center bg-white rounded-xl shadow-xs hover:bg-gray-50 text-gray-700 font-bold"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-extrabold text-base min-w-[20px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center bg-white rounded-xl shadow-xs hover:bg-gray-50 text-gray-700 font-bold"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <span className="text-xs text-gray-400 font-bold">
                Total: ₹{food.price * quantity}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={handleAddToCart}
                className="py-4 px-6 bg-orange-50 text-orange-600 hover:bg-orange-100 font-extrabold text-sm rounded-2xl border border-orange-200 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
              <button
                onClick={handleBuyNow}
                className="py-4 px-6 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-orange-200 transition-all flex items-center justify-center gap-2 hover:scale-[1.02]"
              >
                <span>Buy Now</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* RELATED FOODS */}
      {relatedFoods.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-black text-gray-900">
            More from {restaurant.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedFoods.map((relFood) => (
              <FoodCard key={relFood.id} food={{ ...relFood, restaurantName: restaurant.name }} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default FoodDetails;
