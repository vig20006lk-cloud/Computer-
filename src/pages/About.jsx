import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, ShieldCheck, Clock, Award, Users, Heart, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-orange-100 text-orange-600 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
          About FoodieExpress
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight">
          Delivering Happiness, <br />
          <span className="text-orange-600">One Meal At A Time</span>
        </h1>
        <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed">
          FoodieExpress is a modern, fast, and user-centric online food delivery platform built as a CSE Final-Year Capstone Project. We bridge the gap between food lovers and their favorite local culinary spots.
        </p>
      </div>

      {/* Stats Counter */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-3xl p-8 sm:p-12 text-white shadow-xl grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <p className="text-3xl sm:text-4xl font-black">50,000+</p>
          <p className="text-xs sm:text-sm text-orange-100 font-bold mt-1">Happy Foodies</p>
        </div>
        <div>
          <p className="text-3xl sm:text-4xl font-black">500+</p>
          <p className="text-xs sm:text-sm text-orange-100 font-bold mt-1">Restaurant Partners</p>
        </div>
        <div>
          <p className="text-3xl sm:text-4xl font-black">25 Mins</p>
          <p className="text-xs sm:text-sm text-orange-100 font-bold mt-1">Avg Delivery Time</p>
        </div>
        <div>
          <p className="text-3xl sm:text-4xl font-black">4.9 ★</p>
          <p className="text-xs sm:text-sm text-orange-100 font-bold mt-1">Customer Rating</p>
        </div>
      </div>

      {/* Values & Features */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">Our Core Values</h2>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">Why thousands of users trust FoodieExpress every day</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4 hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center font-bold">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-gray-900">Lightning Fast Delivery</h3>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              Our smart routing algorithm connects you with the nearest delivery partner to guarantee piping hot meals in record time.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4 hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-gray-900">Strict Hygiene Standards</h3>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              We partner exclusively with FSSAI-certified, top-rated kitchens that uphold stringent cleanliness and quality checks.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4 hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-gray-900">Best Price Guarantee</h3>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              No hidden costs or bloated menu prices. Get authentic restaurant prices alongside attractive discounts and promo deals.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-lg text-center max-w-3xl mx-auto space-y-6">
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Ready to Order Delicious Food?</h2>
        <p className="text-xs sm:text-sm text-gray-500 font-medium max-w-md mx-auto">
          Explore hundreds of top local dishes and enjoy instant door delivery!
        </p>
        <Link
          to="/restaurants"
          className="inline-flex items-center gap-2 px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-orange-200 transition-all hover:scale-105"
        >
          <span>Order Now</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
};

export default About;
