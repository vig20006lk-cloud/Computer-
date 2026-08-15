import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Clock, MapPin, Truck, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useOrders } from '../context/OrderContext';

const Orders = () => {
  const { orders } = useOrders();

  if (orders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-4">
        <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-gray-900">No Orders Placed Yet</h2>
        <p className="text-xs text-gray-500 font-medium max-w-sm mx-auto">
          You haven't placed any food orders with us yet. Start ordering your favorite meals now!
        </p>
        <Link
          to="/restaurants"
          className="inline-block px-6 py-3 bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md hover:bg-orange-700"
        >
          Browse Restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      {/* Header */}
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-black text-gray-900">My Orders</h1>
        <p className="text-xs text-gray-500 font-semibold">
          Track live orders and view your previous food order history
        </p>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all space-y-4"
          >
            {/* Top Bar: Restaurant & Order ID */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-gray-100 pb-4 gap-2">
              <div className="flex items-center gap-3">
                <img
                  src={order.restaurant?.image || 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=150'}
                  alt={order.restaurant?.name}
                  className="w-12 h-12 rounded-2xl object-cover border border-gray-100"
                />
                <div>
                  <h3 className="font-extrabold text-base text-gray-900">{order.restaurant?.name}</h3>
                  <p className="text-[11px] text-gray-400 font-medium">
                    Order ID: <strong className="text-gray-700">{order.id}</strong> • {new Date(order.date).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                    order.status === 'Delivered'
                      ? 'bg-green-50 text-green-700'
                      : 'bg-orange-50 text-orange-600'
                  }`}
                >
                  {order.status}
                </span>
              </div>
            </div>

            {/* Items Summary */}
            <div className="space-y-2">
              <p className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Items Ordered</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                    <span>{item.quantity}x {item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Bar: Total & Live Track Button */}
            <div className="border-t border-gray-100 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] text-gray-400 font-semibold">Total Amount Paid</p>
                <p className="text-xl font-black text-gray-900">₹{order.grandTotal}</p>
              </div>

              <Link
                to={`/order-tracking/${order.id}`}
                className="w-full sm:w-auto px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl shadow-md shadow-orange-200 transition-all flex items-center justify-center gap-1.5"
              >
                <Truck className="w-4 h-4" />
                <span>Track Order Live</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Orders;
