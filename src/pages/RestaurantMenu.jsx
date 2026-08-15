import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, MapPin, Tag, Leaf, Utensils, ArrowLeft, Search } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import { restaurants } from '../data/restaurants';
import { foods } from '../data/foods';

const RestaurantMenu = () => {
  const { id } = useParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const restaurant = restaurants.find((r) => r.id === id) || restaurants[0];
  const restaurantFoods = foods.filter((f) => f.restaurantId === restaurant.id);

  // Extract unique food categories for this restaurant
  const foodCategories = useMemo(() => {
    const cats = new Set(restaurantFoods.map((f) => f.category));
    return ['All', ...Array.from(cats)];
  }, [restaurantFoods]);

  const filteredFoods = useMemo(() => {
    return restaurantFoods.filter((f) => {
      const matchesCategory = selectedCategory === 'All' || f.category === selectedCategory;
      const matchesVeg = vegOnly ? f.isVeg === true : true;
      const matchesSearch =
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesVeg && matchesSearch;
    });
  }, [restaurantFoods, selectedCategory, vegOnly, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      {/* Back Link */}
      <Link
        to="/restaurants"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-orange-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Restaurants
      </Link>

      {/* RESTAURANT BANNER & DETAILS */}
      <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100">

        {/* Banner Image */}
        <div className="relative h-64 md:h-80 w-full overflow-hidden">
          <img
            src={restaurant.banner || restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-orange-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                {restaurant.priceLevel}
              </span>
              {restaurant.offer && (
                <span className="bg-amber-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                  <Tag className="w-3.5 h-3.5" />
                  {restaurant.offer}
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-5xl font-black tracking-tight">{restaurant.name}</h1>
            <p className="text-sm md:text-base text-gray-200 font-medium">{restaurant.cuisine}</p>
          </div>
        </div>

        {/* Restaurant Stats Bar */}
        <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center border-t border-gray-100 bg-gray-50/50">
          <div>
            <div className="flex items-center justify-center gap-1 text-amber-500 font-black text-lg">
              <Star className="w-5 h-5 fill-amber-400" />
              <span>{restaurant.rating}</span>
            </div>
            <p className="text-xs text-gray-400 font-semibold">{restaurant.reviewsCount}+ ratings</p>
          </div>

          <div>
            <div className="flex items-center justify-center gap-1 text-gray-800 font-black text-lg">
              <Clock className="w-5 h-5 text-orange-500" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <p className="text-xs text-gray-400 font-semibold">Delivery Time</p>
          </div>

          <div>
            <div className="flex items-center justify-center gap-1 text-gray-800 font-black text-lg">
              <span>{restaurant.deliveryFee === 0 ? 'FREE' : `₹${restaurant.deliveryFee}`}</span>
            </div>
            <p className="text-xs text-gray-400 font-semibold">Delivery Charge</p>
          </div>

          <div>
            <div className="flex items-center justify-center gap-1 text-gray-800 font-black text-lg">
              <MapPin className="w-5 h-5 text-orange-500" />
              <span className="text-xs truncate max-w-[120px]">{restaurant.address.split(',')[1]}</span>
            </div>
            <p className="text-xs text-gray-400 font-semibold">Location</p>
          </div>
        </div>

      </div>

      {/* SEARCH & FILTERS BAR */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4 sticky top-20 z-30">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

          {/* Menu Search */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search in menu..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2 text-xs font-semibold focus:outline-none focus:border-orange-500"
            />
          </div>

          {/* Veg Only Toggle */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <label className="flex items-center gap-2 cursor-pointer bg-green-50 px-3 py-2 rounded-xl border border-green-100">
              <input
                type="checkbox"
                checked={vegOnly}
                onChange={(e) => setVegOnly(e.target.checked)}
                className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
              />
              <span className="text-xs font-extrabold text-green-800 flex items-center gap-1">
                <Leaf className="w-3.5 h-3.5 text-green-600" /> Veg Only
              </span>
            </label>
          </div>

        </div>

        {/* Categories Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none pt-2 border-t border-gray-100">
          {foodCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all shrink-0 ${
                selectedCategory === cat
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* FOOD CARDS GRID */}
      <div>
        <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
          <Utensils className="w-5 h-5 text-orange-600" />
          <span>{selectedCategory === 'All' ? 'Full Menu' : selectedCategory} ({filteredFoods.length})</span>
        </h2>

        {filteredFoods.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFoods.map((food) => (
              <FoodCard key={food.id} food={{ ...food, restaurantName: restaurant.name }} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 max-w-md mx-auto my-8 space-y-3">
            <p className="text-lg font-bold text-gray-800">No Food Items Match</p>
            <p className="text-xs text-gray-500">
              Try turning off the Veg Only filter or clear your menu search.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setVegOnly(false);
                setSearchQuery('');
              }}
              className="px-5 py-2 bg-orange-600 text-white text-xs font-bold rounded-xl shadow-md hover:bg-orange-700"
            >
              Reset Menu Filters
            </button>
          </div>
        )}
      </div>

    </div>
  );
};

export default RestaurantMenu;
