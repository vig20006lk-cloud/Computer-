import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight, ShieldCheck, Clock, Award, Star, ThumbsUp, Tag, Sparkles } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import RestaurantCard from '../components/RestaurantCard';
import FoodCard from '../components/FoodCard';
import { restaurants } from '../data/restaurants';
import { foods } from '../data/foods';
import { categories } from '../data/categories';
import { offers } from '../data/offers';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (term) => {
    if (term.trim()) {
      navigate(`/restaurants?search=${encodeURIComponent(term)}`);
    }
  };

  const popularRestaurants = restaurants.filter((r) => r.featured);
  const popularFoods = foods.filter((f) => f.popular);

  const reviews = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'Food Blogger',
      rating: 5,
      comment: 'FoodieExpress has changed the way I order food! Delivery is lightning fast and the biryani arrives piping hot every single time.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
    },
    {
      id: 2,
      name: 'Rohan Mehta',
      role: 'Software Engineer',
      rating: 5,
      comment: 'The interface is super clean and easy to use. Tracking orders in real-time gives total peace of mind!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
    },
    {
      id: 3,
      name: 'Ananya Krishnan',
      role: 'College Student',
      rating: 5,
      comment: 'Awesome coupons and special student offers. Highly recommend Pizza Corner through FoodieExpress!',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
    }
  ];

  return (
    <div className="space-y-16 pb-16">

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-orange-50 via-orange-100/40 to-amber-50 py-16 md:py-24 overflow-hidden border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Content */}
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-xs">
                <Sparkles className="w-4 h-4 text-orange-600" />
                <span>#1 Food Delivery App</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
                Delicious Food <br className="hidden sm:inline" />
                <span className="text-orange-600">Delivered To Your Door</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 font-medium">
                Order from your favorite local restaurants with lightning-fast delivery, real-time tracking, and exclusive discount deals!
              </p>

              {/* Search Bar */}
              <div className="max-w-xl mx-auto lg:mx-0 pt-2">
                <SearchBar
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  placeholder="Search for biryani, pizza, burgers, or restaurants..."
                  onSearchSubmit={handleSearchSubmit}
                />
              </div>

              {/* Quick Order Button */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/restaurants"
                  className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-base rounded-2xl shadow-xl shadow-orange-200 transition-all hover:scale-105 flex items-center gap-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Order Now</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/offers"
                  className="px-6 py-4 bg-white hover:bg-gray-50 text-gray-800 font-extrabold text-base rounded-2xl border border-gray-200 shadow-sm transition-all hover:border-orange-300 flex items-center gap-2"
                >
                  <Tag className="w-5 h-5 text-orange-600" />
                  <span>View Offers</span>
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-orange-200/60 text-center lg:text-left">
                <div>
                  <p className="text-2xl font-black text-gray-900">30 Mins</p>
                  <p className="text-xs font-semibold text-gray-500">Average Delivery</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-gray-900">500+</p>
                  <p className="text-xs font-semibold text-gray-500">Food Partners</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-gray-900">4.9 ★</p>
                  <p className="text-xs font-semibold text-gray-500">User Rating</p>
                </div>
              </div>

            </div>

            {/* Right Image Grid */}
            <div className="relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"
                  alt="Delicious Food Spread"
                  className="rounded-3xl shadow-2xl object-cover w-full h-[450px] border-4 border-white"
                />

                {/* Floating Card 1 */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 animate-bounce-slow">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-extrabold text-sm text-gray-900">100% Fresh & Hygienic</p>
                    <p className="text-xs text-gray-500">Safety Certified</p>
                  </div>
                </div>

                {/* Floating Card 2 */}
                <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-extrabold text-sm text-gray-900">Super Fast Delivery</p>
                    <p className="text-xs text-gray-500">Under 30 minutes</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOD CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
              Explore Categories
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              Find what satisfies your cravings today
            </p>
          </div>
          <Link
            to="/restaurants"
            className="text-sm font-extrabold text-orange-600 hover:text-orange-700 flex items-center gap-1"
          >
            See All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
          {categories.slice(1).map((cat) => (
            <Link
              key={cat.id}
              to={`/restaurants?category=${encodeURIComponent(cat.name)}`}
              className="group bg-white p-3 rounded-2xl border border-gray-100 shadow-2xs hover:shadow-md hover:border-orange-300 transition-all text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full overflow-hidden mb-2 group-hover:scale-110 transition-transform">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-bold text-gray-800 group-hover:text-orange-600 transition-colors">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* POPULAR RESTAURANTS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
              Popular Restaurants
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              Top-rated dining spots delivered straight to you
            </p>
          </div>
          <Link
            to="/restaurants"
            className="text-sm font-extrabold text-orange-600 hover:text-orange-700 flex items-center gap-1"
          >
            Explore All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>

      {/* POPULAR FOODS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
              Trending Dishes
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              Most ordered items by foodies near you
            </p>
          </div>
          <Link
            to="/restaurants"
            className="text-sm font-extrabold text-orange-600 hover:text-orange-700 flex items-center gap-1"
          >
            View Full Menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularFoods.map((food) => (
            <FoodCard key={food.id} food={food} showRestaurantName={true} />
          ))}
        </div>
      </section>

      {/* SPECIAL OFFERS BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 rounded-3xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl z-10 text-center md:text-left">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Special Discount
            </span>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight">
              Get Up To 50% OFF On Your First Order!
            </h2>
            <p className="text-sm sm:text-base text-orange-100 font-medium">
              Use promo code <span className="bg-white text-orange-600 px-2 py-0.5 rounded font-black">WELCOME50</span> during checkout and enjoy hot delicious food.
            </p>
            <div className="pt-2">
              <Link
                to="/offers"
                className="inline-block px-8 py-3.5 bg-white text-orange-600 hover:bg-orange-50 font-extrabold text-sm rounded-xl shadow-md transition-all hover:scale-105"
              >
                Claim Offer Now
              </Link>
            </div>
          </div>

          <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden shrink-0 border-4 border-white/30 shadow-2xl rotate-3 hover:rotate-0 transition-transform">
            <img
              src={offers[0].image}
              alt="Offer Food"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">
            What Foodies Say About Us
          </h2>
          <p className="text-sm text-gray-500 font-medium">
            Over 10,000+ satisfied customers order daily from FoodieExpress
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-6 border-t border-gray-100 mt-6">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-extrabold text-sm text-gray-900">{rev.name}</h4>
                  <p className="text-xs text-gray-400">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
