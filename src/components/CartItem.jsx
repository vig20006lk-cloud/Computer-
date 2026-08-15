import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { id, name, price, quantity, isVeg, image, restaurantName } = item;

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all gap-4">
      {/* Item Image & Info */}
      <div className="flex items-center gap-3.5 min-w-0">
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-xl object-cover shrink-0 border border-gray-100"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <div
              className={`w-3 h-3 border ${
                isVeg ? 'border-green-600' : 'border-red-600'
              } flex items-center justify-center p-0.5 shrink-0`}
            >
              <div
                className={`w-1 h-1 rounded-full ${
                  isVeg ? 'bg-green-600' : 'bg-red-600'
                }`}
              />
            </div>
            <h4 className="font-extrabold text-gray-800 text-sm md:text-base truncate">
              {name}
            </h4>
          </div>
          {restaurantName && (
            <p className="text-[11px] text-gray-400 font-medium truncate mb-1">
              From: {restaurantName}
            </p>
          )}
          <p className="text-xs text-gray-500 font-semibold">
            ₹{price} × {quantity} = <span className="text-gray-900 font-black">₹{price * quantity}</span>
          </p>
        </div>
      </div>

      {/* Quantity & Delete Controls */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-2 bg-gray-100 text-gray-800 rounded-xl p-1 border border-gray-200">
          <button
            onClick={() => updateQuantity(id, -1)}
            className="w-7 h-7 flex items-center justify-center hover:bg-white rounded-lg text-gray-700 transition-colors font-bold shadow-2xs"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="font-black text-sm px-1 min-w-[16px] text-center">
            {quantity}
          </span>
          <button
            onClick={() => updateQuantity(id, 1)}
            className="w-7 h-7 flex items-center justify-center hover:bg-white rounded-lg text-gray-700 transition-colors font-bold shadow-2xs"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          onClick={() => removeFromCart(id)}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
          title="Remove item"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
