import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, Star, RotateCcw, UtensilsCrossed } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import RestaurantCard from '../components/RestaurantCard';
import { restaurants } from '../data/restaurants';
import { categories } from '../data/categories';

const Restaurants = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [selectedRating, setSelectedRating] = useState('0');
  const [priceFilter, setPriceFilter] = useState('All');
  const [sortBy, setSortBy] = useState('popular'); // popular, rating, deliveryTime

  useEffect(() => {
    const query = searchParams.get('search');
    const category = searchParams.get('category');
    if (query !== null) setSearchTerm(query);
    if (category !== null) setSelectedCategory(category);
  }, [searchParams]);

  const filteredRestaurants = useMemo(() => {
    return restaurants
      .filter((rest) => {
        // Search Filter
        const matchesSearch =
          rest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          rest.cuisine.toLowerCase().includes(searchTerm.toLowerCase());

        // Category Filter
        const matchesCategory =
          selectedCategory === 'All' ||
          rest.cuisine.toLowerCase().includes(selectedCategory.toLowerCase()) ||
          rest.categories.some((c) => c.toLowerCase() === selectedCategory.toLowerCase());

        // Rating Filter
        const matchesRating = rest.rating >= parseFloat(selectedRating);

        // Price Filter
        const matchesPrice =
          priceFilter === 'All' || rest.priceLevel === priceFilter;

        return matchesSearch && matchesCategory && matchesRating && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'deliveryTime') {
          return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
        }
        return b.reviewsCount - a.reviewsCount; // popular
      });
  }, [searchTerm, selectedCategory, selectedRating, priceFilter, sortBy]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedRating('0');
    setPriceFilter('All');
    setSortBy('popular');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      {/* PAGE HEADER */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-3xl p-8 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-black">All Restaurants</h1>
          <p className="text-sm md:text-base text-orange-100 font-medium">
            Explore top restaurants and culinary delights in your city
          </p>
        </div>
        <div className="w-full md:max-w-md">
          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            placeholder="Search restaurants or cuisines..."
          />
        </div>
      </div>

      {/* FILTERS & SORTING BAR */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs font-extrabold text-gray-400 uppercase tracking-wider shrink-0 mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Cuisine:
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedCategory === cat.name
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Secondary Filters Dropdowns */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gray-100 text-xs font-semibold text-gray-700">

          <div className="flex flex-wrap items-center gap-4">

            {/* Rating Filter */}
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Rating:</span>
              <select
                value={selectedRating}
                onChange={(e) => setSelectedRating(e.target.value)}
                className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-orange-500 font-bold"
              >
                <option value="0">All Ratings</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4.0">4.0+ Stars</option>
                <option value="3.5">3.5+ Stars</option>
              </select>
            </div>

            {/* Price Filter */}
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Price:</span>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-orange-500 font-bold"
              >
                <option value="All">All Prices</option>
                <option value="$">$ (Budget)</option>
                <option value="$$">$$ (Moderate)</option>
                <option value="$$$">$$$ (Premium)</option>
              </select>
            </div>

          </div>

          <div className="flex items-center gap-4">

            {/* Sort Options */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-gray-500">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-orange-500 font-bold"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rating</option>
                <option value="deliveryTime">Fastest Delivery</option>
              </select>
            </div>

            {/* Reset Button */}
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1 text-orange-600 hover:text-orange-700 font-bold hover:underline ml-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

          </div>

        </div>

      </div>

      {/* RESTAURANTS LIST GRID */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm font-bold text-gray-500">
            Showing <span className="text-gray-900 font-extrabold">{filteredRestaurants.length}</span> Restaurants
          </p>
        </div>

        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 max-w-md mx-auto my-12 space-y-4">
            <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center text-orange-600 mx-auto">
              <UtensilsCrossed className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">No Restaurants Found</h3>
            <p className="text-xs text-gray-500">
              We couldn't find any restaurants matching your filters or search query. Try resetting your search.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2.5 bg-orange-600 text-white text-xs font-bold rounded-xl shadow-md hover:bg-orange-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

    </div>
  );
};

export default Restaurants;
