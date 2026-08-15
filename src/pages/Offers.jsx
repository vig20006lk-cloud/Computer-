import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Tag, Copy, Sparkles, Clock, CheckCircle2, ShoppingBag } from 'lucide-react';
import { offers } from '../data/offers';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const Offers = () => {
  const navigate = useNavigate();
  const { applyCoupon } = useCart();
  const { showToast } = useToast();

  const handleApplyCoupon = (offer) => {
    const result = applyCoupon(offer);
    if (result.success) {
      showToast(result.message, 'success');
      navigate('/cart');
    } else {
      showToast(result.message, 'error');
    }
  };

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    showToast(`Coupon code "${code}" copied to clipboard!`, 'info');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-xl text-center md:text-left z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Exclusive Deals</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black">Foodie Coupons & Offers</h1>
          <p className="text-sm sm:text-base text-orange-100 font-medium">
            Save big on your favorite food orders with our verified promo codes and discount offers.
          </p>
        </div>

        <div className="w-24 h-24 sm:w-32 sm:h-32 bg-white/10 rounded-full flex items-center justify-center shrink-0 border border-white/20 shadow-2xl">
          <Tag className="w-12 h-12 text-white" />
        </div>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row"
          >
            {/* Left Image */}
            <div className="relative sm:w-2/5 h-48 sm:h-auto overflow-hidden shrink-0">
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-orange-600 text-white text-[10px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-md">
                {offer.badge}
              </div>
            </div>

            {/* Right Details */}
            <div className="p-6 sm:w-3/5 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="font-extrabold text-gray-900 text-lg mb-1">{offer.title}</h3>
                <p className="text-xs text-gray-500 font-medium leading-relaxed mb-3">{offer.description}</p>

                <div className="flex items-center gap-2 text-[11px] text-gray-400 font-semibold mb-3">
                  <Clock className="w-3.5 h-3.5 text-orange-500" />
                  <span>{offer.validity}</span>
                </div>
              </div>

              {/* Coupon Box & Action */}
              <div className="space-y-2 pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between bg-orange-50/70 p-2 pl-3 rounded-xl border border-dashed border-orange-300">
                  <span className="font-black text-xs text-orange-700 tracking-wider font-mono">
                    {offer.code}
                  </span>
                  <button
                    onClick={() => handleCopyCode(offer.code)}
                    className="p-1.5 text-orange-600 hover:bg-orange-100 rounded-lg transition-colors"
                    title="Copy Code"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => handleApplyCoupon(offer)}
                  className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl shadow-md shadow-orange-200 transition-all hover:scale-[1.02] flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Apply Coupon</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Offers;
