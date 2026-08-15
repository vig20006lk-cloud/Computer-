import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Clock, MapPin, Phone, Truck, ChefHat, PackageCheck, Home, ArrowLeft, RefreshCw } from 'lucide-react';
import { useOrders } from '../context/OrderContext';

const OrderTracking = () => {
  const { orderId } = useParams();
  const { orders, getOrderById, updateOrderStatus } = useOrders();

  const currentOrder = getOrderById(orderId) || orders[0] || {
    id: 'ORD-892341',
    restaurant: { name: 'Royal Biryani' },
    items: [{ name: 'Hyderabadi Chicken Biryani', quantity: 2, price: 280 }],
    grandTotal: 560,
    address: { name: 'Alex Johnson', address: '42, Sunshine Apartments, MG Road, Chennai' },
    stepIndex: 2,
    estimatedDelivery: '25 mins'
  };

  const steps = [
    { title: 'Order Placed', desc: 'Received by system', icon: PackageCheck },
    { title: 'Restaurant Accepted', desc: 'Order confirmed', icon: CheckCircle2 },
    { title: 'Food Preparing', desc: 'Chef is preparing food', icon: ChefHat },
    { title: 'Food Picked Up', desc: 'Delivery partner assigned', icon: Truck },
    { title: 'Out for Delivery', desc: 'Partner on the way', icon: MapPin },
    { title: 'Delivered', desc: 'Enjoy your meal!', icon: Home }
  ];

  // Simulation: Move tracking forward every few seconds if not finished
  const handleSimulateStep = () => {
    const nextStep = (currentOrder.stepIndex + 1) % steps.length;
    updateOrderStatus(currentOrder.id, nextStep, steps[nextStep].title);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      {/* Back button */}
      <Link
        to="/orders"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-orange-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to My Orders
      </Link>

      {/* Main Order Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-lg space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
          <div>
            <span className="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full uppercase tracking-wider">
              Live Order Status
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mt-2">
              Order #{currentOrder.id}
            </h1>
            <p className="text-xs text-gray-500 font-semibold mt-1">
              From <strong className="text-gray-800">{currentOrder.restaurant.name}</strong>
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-amber-500 text-white p-4 rounded-2xl text-center shadow-md">
            <p className="text-[11px] font-bold text-orange-100 uppercase tracking-wider">Estimated Delivery</p>
            <p className="text-2xl font-black">{currentOrder.estimatedDelivery}</p>
          </div>
        </div>

        {/* SIMULATE STATUS ADVANCE BUTTON */}
        <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-orange-900">
          <p className="font-semibold text-center sm:text-left">
            💡 <strong>CSE Demo Simulation:</strong> Click the button to advance the live order status.
          </p>
          <button
            onClick={handleSimulateStep}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-extrabold rounded-xl shadow-xs transition-colors shrink-0 flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Simulate Next Step</span>
          </button>
        </div>

        {/* TIMELINE PROGRESS BAR */}
        <div className="pt-6 pb-2">
          <div className="relative">

            {/* Desktop Timeline Horizontal Line */}
            <div className="hidden md:block absolute top-6 left-8 right-8 h-1 bg-gray-200 z-0" />
            <div
              className="hidden md:block absolute top-6 left-8 h-1 bg-orange-600 transition-all duration-500 z-0"
              style={{
                width: `${(currentOrder.stepIndex / (steps.length - 1)) * 100}%`
              }}
            />

            {/* Steps Container */}
            <div className="grid grid-cols-1 md:grid-cols-6 gap-6 relative z-10">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isCompleted = index <= currentOrder.stepIndex;
                const isCurrent = index === currentOrder.stepIndex;

                return (
                  <div
                    key={index}
                    className={`flex md:flex-col items-center gap-4 md:gap-2 text-left md:text-center ${
                      isCompleted ? 'text-gray-900' : 'text-gray-400'
                    }`}
                  >
                    {/* Icon Circle */}
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isCurrent
                          ? 'bg-orange-600 text-white ring-4 ring-orange-200 shadow-lg scale-110'
                          : isCompleted
                          ? 'bg-orange-100 text-orange-600 font-bold'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    {/* Step Title & Desc */}
                    <div>
                      <p className={`text-xs font-black ${isCurrent ? 'text-orange-600' : ''}`}>
                        {step.title}
                      </p>
                      <p className="text-[10px] text-gray-400 font-medium hidden sm:block">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>

      {/* Driver & Address Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Delivery Driver */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150"
              alt="Delivery Partner"
              className="w-14 h-14 rounded-2xl object-cover border-2 border-orange-200"
            />
            <div>
              <p className="text-xs font-bold text-gray-400">Delivery Executive</p>
              <h4 className="font-extrabold text-base text-gray-900">Vikram Singh</h4>
              <p className="text-xs text-green-600 font-bold">On the way with your food</p>
            </div>
          </div>
          <a
            href="tel:+919876543210"
            className="p-3 bg-orange-50 text-orange-600 hover:bg-orange-100 rounded-2xl transition-colors"
            title="Call Partner"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>

        {/* Address & Total */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-2">
          <p className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Delivering To</p>
          <p className="text-sm font-extrabold text-gray-900">{currentOrder.address.name}</p>
          <p className="text-xs text-gray-500 font-medium">{currentOrder.address.address}</p>
          <div className="border-t border-gray-100 pt-2 flex justify-between text-xs font-bold text-gray-800">
            <span>Total Amount Paid</span>
            <span className="text-orange-600 font-black text-sm">₹{currentOrder.grandTotal}</span>
          </div>
        </div>

      </div>

    </div>
  );
};

export default OrderTracking;
