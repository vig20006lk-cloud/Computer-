import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, Wallet, Banknote, ShieldCheck, MapPin, Phone, User, Home, Building, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, subtotal, deliveryCharge, discountAmount, grandTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { placeOrder } = useOrders();
  const { showToast } = useToast();

  const savedAddress = user?.addresses?.find((a) => a.isDefault) || user?.addresses?.[0] || {};

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: savedAddress.address || '',
    city: savedAddress.city || 'Chennai',
    state: savedAddress.state || 'Tamil Nadu',
    pincode: savedAddress.pincode || '600001',
    addressType: savedAddress.type || 'Home',
    paymentMethod: 'UPI'
  });

  const [errors, setErrors] = useState({});

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-4">
        <h2 className="text-2xl font-black text-gray-900">No Items to Checkout</h2>
        <p className="text-xs text-gray-500 font-medium">Please add food items to your cart before proceeding.</p>
        <Link
          to="/restaurants"
          className="inline-block px-6 py-3 bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md"
        >
          Browse Restaurants
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Delivery address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please fill in all required delivery details.', 'error');
      return;
    }

    const orderData = {
      restaurant: {
        id: cartItems[0]?.restaurantId || 'rest_1',
        name: cartItems[0]?.restaurantName || 'Royal Biryani',
        image: cartItems[0]?.image || 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500'
      },
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        isVeg: item.isVeg
      })),
      subtotal,
      deliveryCharge,
      discount: discountAmount,
      grandTotal,
      paymentMethod: formData.paymentMethod,
      address: {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        type: formData.addressType
      }
    };

    const newOrder = placeOrder(orderData);
    clearCart();
    showToast('Order placed successfully!', 'success');
    navigate(`/order-confirmation/${newOrder.id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/cart" className="p-2 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-gray-900">Checkout</h1>
          <p className="text-xs text-gray-500 font-semibold">Complete your delivery & payment details</p>
        </div>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

        {/* Left Side: Address & Payment */}
        <div className="lg:col-span-2 space-y-6">

          {/* Address Card */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h2 className="text-lg font-extrabold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-4">
              <MapPin className="w-5 h-5 text-orange-600" />
              <span>Delivery Address</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div>
                <label className="block text-xs font-extrabold text-gray-700 mb-1">Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-gray-50 border ${
                      errors.name ? 'border-red-500' : 'border-gray-200'
                    } rounded-xl pl-9 pr-3 py-2 text-xs font-semibold focus:outline-none focus:border-orange-500`}
                  />
                </div>
                {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-extrabold text-gray-700 mb-1">Phone Number *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full bg-gray-50 border ${
                      errors.phone ? 'border-red-500' : 'border-gray-200'
                    } rounded-xl pl-9 pr-3 py-2 text-xs font-semibold focus:outline-none focus:border-orange-500`}
                  />
                </div>
                {errors.phone && <p className="text-[10px] text-red-500 mt-1">{errors.phone}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-extrabold text-gray-700 mb-1">Street Address *</label>
                <textarea
                  name="address"
                  rows="2"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Flat No, Building Name, Street Name"
                  className={`w-full bg-gray-50 border ${
                    errors.address ? 'border-red-500' : 'border-gray-200'
                  } rounded-xl p-3 text-xs font-semibold focus:outline-none focus:border-orange-500`}
                />
                {errors.address && <p className="text-[10px] text-red-500 mt-1">{errors.address}</p>}
              </div>

              <div>
                <label className="block text-xs font-extrabold text-gray-700 mb-1">City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className={`w-full bg-gray-50 border ${
                    errors.city ? 'border-red-500' : 'border-gray-200'
                  } rounded-xl p-2.5 text-xs font-semibold focus:outline-none focus:border-orange-500`}
                />
                {errors.city && <p className="text-[10px] text-red-500 mt-1">{errors.city}</p>}
              </div>

              <div>
                <label className="block text-xs font-extrabold text-gray-700 mb-1">State *</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className={`w-full bg-gray-50 border ${
                    errors.state ? 'border-red-500' : 'border-gray-200'
                  } rounded-xl p-2.5 text-xs font-semibold focus:outline-none focus:border-orange-500`}
                />
                {errors.state && <p className="text-[10px] text-red-500 mt-1">{errors.state}</p>}
              </div>

              <div>
                <label className="block text-xs font-extrabold text-gray-700 mb-1">Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  className={`w-full bg-gray-50 border ${
                    errors.pincode ? 'border-red-500' : 'border-gray-200'
                  } rounded-xl p-2.5 text-xs font-semibold focus:outline-none focus:border-orange-500`}
                />
                {errors.pincode && <p className="text-[10px] text-red-500 mt-1">{errors.pincode}</p>}
              </div>

              <div>
                <label className="block text-xs font-extrabold text-gray-700 mb-1">Address Type</label>
                <div className="flex gap-2 pt-0.5">
                  {['Home', 'Work', 'Other'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, addressType: type }))}
                      className={`flex-1 py-2 text-xs font-extrabold rounded-xl border transition-all ${
                        formData.addressType === type
                          ? 'bg-orange-600 text-white border-orange-600 shadow-sm'
                          : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Payment Method Card */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h2 className="text-lg font-extrabold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-4">
              <CreditCard className="w-5 h-5 text-orange-600" />
              <span>Payment Option</span>
            </h2>

            <div className="space-y-3">
              {[
                { id: 'UPI', label: 'UPI / Google Pay / PhonePe', icon: Wallet, desc: 'Instant pay using UPI apps' },
                { id: 'Card', label: 'Credit / Debit Card', icon: CreditCard, desc: 'Visa, MasterCard, RuPay supported' },
                { id: 'COD', label: 'Cash on Delivery (COD)', icon: Banknote, desc: 'Pay cash when food arrives' }
              ].map((option) => {
                const Icon = option.icon;
                const selected = formData.paymentMethod === option.id;
                return (
                  <label
                    key={option.id}
                    className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                      selected
                        ? 'border-orange-500 bg-orange-50/50 ring-2 ring-orange-500/20'
                        : 'border-gray-200 bg-white hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={option.id}
                      checked={selected}
                      onChange={handleChange}
                      className="mt-1 text-orange-600 focus:ring-orange-500"
                    />
                    <div className="flex-1 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-extrabold text-gray-900">{option.label}</p>
                        <p className="text-xs text-gray-500 font-medium">{option.desc}</p>
                      </div>
                      <Icon className={`w-5 h-5 ${selected ? 'text-orange-600' : 'text-gray-400'}`} />
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Side: Order Summary */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6 sticky top-24">
          <h2 className="text-lg font-extrabold text-gray-900 border-b border-gray-100 pb-3">
            Summary ({cartItems.length} items)
          </h2>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate pr-2">
                  <span className="font-bold text-gray-900">{item.quantity}x</span>
                  <span className="text-gray-700 truncate">{item.name}</span>
                </div>
                <span className="font-extrabold text-gray-900 shrink-0">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-4 space-y-2 text-xs font-semibold text-gray-600">
            <div className="flex justify-between">
              <span>Item Total</span>
              <span className="text-gray-900 font-bold">₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="text-gray-900 font-bold">{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-green-700 font-bold">
                <span>Discount</span>
                <span>-₹{discountAmount}</span>
              </div>
            )}
            <div className="border-t border-gray-100 pt-3 flex justify-between items-center text-base font-black text-gray-900">
              <span>Total Payable</span>
              <span className="text-2xl text-orange-600">₹{grandTotal}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-orange-200 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>Place Order</span>
          </button>

          <p className="text-[10px] text-gray-400 text-center font-medium">
            By clicking Place Order, you agree to FoodieExpress Terms & Conditions.
          </p>
        </div>

      </form>

    </div>
  );
};

export default Checkout;
