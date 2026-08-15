import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Trash2, Tag, ShieldCheck, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import CartItem from '../components/CartItem';
import { offers } from '../data/offers';

const Cart = () => {
  const {
    cartItems,
    clearCart,
    subtotal,
    deliveryCharge,
    discountAmount,
    grandTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon
  } = useCart();

  const { showToast } = useToast();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    const matchedOffer = offers.find(
      (o) => o.code.toLowerCase() === couponInput.trim().toLowerCase()
    );

    if (!matchedOffer) {
      showToast('Invalid Coupon Code!', 'error');
      return;
    }

    const result = applyCoupon(matchedOffer);
    if (result.success) {
      showToast(result.message, 'success');
      setCouponInput('');
    } else {
      showToast(result.message, 'error');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-white rounded-3xl p-12 max-w-md mx-auto border border-gray-100 shadow-sm space-y-6">
          <div className="w-20 h-20 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-gray-900">Your Cart is Empty</h2>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              Looks like you haven't added anything to your cart yet. Explore our delicious options!
            </p>
          </div>
          <Link
            to="/restaurants"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm rounded-xl shadow-md shadow-orange-200 transition-all hover:scale-105"
          >
            <span>Explore Menu</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-5">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-gray-900">Shopping Cart</h1>
          <p className="text-xs text-gray-500 font-semibold">
            {cartItems.reduce((sum, item) => sum + item.quantity, 0)} items in your cart
          </p>
        </div>

        <button
          onClick={() => {
            clearCart();
            showToast('Cart cleared', 'info');
          }}
          className="flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded-xl transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-orange-50/60 rounded-2xl p-4 border border-orange-100 flex items-center justify-between text-xs text-orange-900 font-bold">
            <span>Ordering from: <strong className="text-orange-600 font-black">{cartItems[0]?.restaurantName || 'Royal Biryani'}</strong></span>
            <Link to="/restaurants" className="text-orange-600 hover:underline">Change</Link>
          </div>

          <div className="space-y-3">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="pt-4">
            <Link
              to="/restaurants"
              className="inline-flex items-center gap-2 text-xs font-bold text-orange-600 hover:text-orange-700"
            >
              <ArrowLeft className="w-4 h-4" /> Add more items
            </Link>
          </div>
        </div>

        {/* Order Summary & Checkout */}
        <div className="space-y-6">

          {/* Coupon Code Section */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="font-extrabold text-gray-900 text-sm flex items-center gap-2">
              <Tag className="w-4 h-4 text-orange-600" />
              <span>Have a Coupon Code?</span>
            </h3>

            {appliedCoupon ? (
              <div className="bg-green-50 border border-green-200 p-3 rounded-2xl flex items-center justify-between text-xs text-green-900 font-bold">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <div>
                    <p className="font-black">{appliedCoupon.code} Applied!</p>
                    <p className="text-[10px] text-green-700">Saved ₹{discountAmount}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    removeCoupon();
                    showToast('Coupon removed', 'info');
                  }}
                  className="text-red-500 hover:underline font-bold text-xs"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter Code (e.g. WELCOME50)"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gray-900 hover:bg-black text-white text-xs font-extrabold rounded-xl shrink-0 transition-colors"
                >
                  Apply
                </button>
              </form>
            )}

            <div className="text-[11px] text-gray-400 font-medium">
              Try code <span className="font-black text-orange-600">WELCOME50</span> or <span className="font-black text-orange-600">BIRYANILOVE</span>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="font-extrabold text-gray-900 text-base border-b border-gray-100 pb-3">
              Order Summary
            </h3>

            <div className="space-y-3 text-xs font-semibold text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-extrabold text-gray-900">₹{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span className="font-extrabold text-gray-900">
                  {deliveryCharge === 0 ? <span className="text-green-600 uppercase">FREE</span> : `₹${deliveryCharge}`}
                </span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-green-700 font-bold">
                  <span>Coupon Discount</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}

              <div className="border-t border-gray-100 pt-3 flex justify-between items-center text-sm">
                <span className="font-black text-gray-900">Grand Total</span>
                <span className="font-black text-2xl text-orange-600">₹{grandTotal}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-orange-200 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 mt-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-400 font-medium pt-2">
              <ShieldCheck className="w-4 h-4 text-green-600" />
              <span>Safe and Secure Checkout</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Cart;
