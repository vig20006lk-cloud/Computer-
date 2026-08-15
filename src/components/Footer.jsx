import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Heart, Phone, Mail, MapPin, Share2, Globe, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center text-white">
                <Utensils className="w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Foodie<span className="text-orange-500">Express</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Delicious food delivered fast & hot right to your doorstep. Experience the best culinary delights from top-rated local restaurants.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-orange-600 hover:text-white transition-all" title="Social">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-orange-600 hover:text-white transition-all" title="Share">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-orange-600 hover:text-white transition-all" title="Chat">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 border-l-4 border-orange-500 pl-3">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-orange-500 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/restaurants" className="hover:text-orange-500 transition-colors">Restaurants</Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-orange-500 transition-colors">Special Offers</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-orange-500 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-orange-500 transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Account & Orders */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 border-l-4 border-orange-500 pl-3">
              Account & Orders
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/profile" className="hover:text-orange-500 transition-colors">My Profile</Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-orange-500 transition-colors">My Orders</Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-orange-500 transition-colors">View Cart</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-orange-500 transition-colors">Login / Register</Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-orange-500 transition-colors">Order Tracking</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 border-l-4 border-orange-500 pl-3">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span className="text-gray-400">100 Tech Park Way, OMR Road, Chennai, TN 600096</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-500 shrink-0" />
                <span className="text-gray-400">+91 1800-FOODIE (366343)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-500 shrink-0" />
                <span className="text-gray-400">support@foodieexpress.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} FoodieExpress. Final Year CSE Project. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for Food Lovers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
