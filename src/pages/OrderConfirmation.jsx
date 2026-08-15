import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Clock, MapPin, ArrowRight, ShoppingBag, Truck } from 'lucide-react';
import { useOrders } from '../context/OrderContext';

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const { getOrderById } = useOrders();

  const order = getOrderById(orderId) || {
    id: orderId || 'ORD-999999',
    restaurant: { name: 'Royal Biryani' },
    items: [
      { id: '1', name: 'Hyderabadi Chicken Dum Biryani', quantity: 2, price: 280 }
    ],
    grandTotal: 560,
    address: {
      name: 'Alex Johnson',
      address: '42, Sunshine Apartments, MG Road, Chennai'
    },
    estimatedDelivery: '35 mins'
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-center">

      {/* Success Icon Animation */}
      <div className="space-y-4">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900">Order Placed Successfully!</h1>
        <p className="text-sm text-gray-500 font-medium max-w-md mx-auto">
          Thank you for ordering with FoodieExpress! Your order <span className="font-extrabold text-orange-600">#{order.id}</span> has been received and sent to the restaurant.
        </p>
      </div>

      {/* Order Summary Box */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-lg text-left space-y-6">

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-gray-100 pb-4 gap-2">
          <div>
            <p className="text-xs font-semibold text-gray-400">Ordering From</p>
            <p className="text-lg font-extrabold text-gray-900">{order.restaurant.name}</p>
          </div>
          <div className="bg-orange-50 text-orange-700 px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-orange-600" />
            <span>Estimated Delivery: {order.estimatedDelivery}</span>
          </div>
        </div>

        {/* Items */}
        <div className="space-y-3">
          <p className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Ordered Items</p>
          {order.items.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center text-xs font-semibold">
              <span className="text-gray-800">{item.quantity}x {item.name}</span>
              <span className="font-bold text-gray-900">₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        {/* Delivery Address */}
        <div className="border-t border-gray-100 pt-4 space-y-1">
          <p className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Delivery To</p>
          <div className="flex items-start gap-2 text-xs text-gray-700 font-medium pt-1">
            <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
            <span>{order.address.name} - {order.address.address}</span>
          </div>
        </div>

        {/* Grand Total */}
        <div className="border-t border-gray-100 pt-4 flex justify-between items-center text-sm font-black">
          <span className="text-gray-900">Total Paid</span>
          <span className="text-2xl text-orange-600">₹{order.grandTotal}</span>
        </div>

      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <Link
          to={`/order-tracking/${order.id}`}
          className="w-full sm:w-auto px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-orange-200 transition-all flex items-center justify-center gap-2"
        >
          <Truck className="w-5 h-5" />
          <span>Track Order Live</span>
        </Link>
        <Link
          to="/orders"
          className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-gray-50 text-gray-800 font-extrabold text-sm rounded-2xl border border-gray-200 shadow-xs transition-all flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-5 h-5 text-gray-500" />
          <span>View All Orders</span>
        </Link>
      </div>

    </div>
  );
};

export default OrderConfirmation;
