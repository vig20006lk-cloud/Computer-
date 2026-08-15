import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('foodie_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    const saved = localStorage.getItem('foodie_coupon');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('foodie_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem('foodie_coupon', JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem('foodie_coupon');
    }
  }, [appliedCoupon]);

  const addToCart = (foodItem, quantity = 1, customRestaurant = null) => {
    setCartItems((prevItems) => {
      // Check if item from another restaurant is in cart
      if (prevItems.length > 0 && customRestaurant) {
        const existingRestId = prevItems[0].restaurantId;
        if (existingRestId && existingRestId !== customRestaurant.id) {
          // If different restaurant, replace cart or prompt user (here we prompt or reset)
          // For simplicity and good UX, reset with new restaurant item
          return [{
            ...foodItem,
            quantity,
            restaurantId: customRestaurant.id,
            restaurantName: customRestaurant.name
          }];
        }
      }

      const existingIndex = prevItems.findIndex((item) => item.id === foodItem.id);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prevItems,
          {
            ...foodItem,
            quantity,
            restaurantId: customRestaurant?.id || foodItem.restaurantId || 'rest_1',
            restaurantName: customRestaurant?.name || foodItem.restaurantName || 'Royal Biryani'
          }
        ];
      }
    });
  };

  const removeFromCart = (foodId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== foodId));
  };

  const updateQuantity = (foodId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === foodId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryCharge = cartItems.length > 0 ? (subtotal > 500 ? 0 : 40) : 0;

  let discountAmount = 0;
  if (appliedCoupon && subtotal >= appliedCoupon.minOrder) {
    if (appliedCoupon.type === 'percent') {
      discountAmount = Math.round((subtotal * appliedCoupon.discount) / 100);
      if (appliedCoupon.maxDiscount) {
        discountAmount = Math.min(discountAmount, appliedCoupon.maxDiscount);
      }
    } else if (appliedCoupon.type === 'flat') {
      discountAmount = appliedCoupon.discount;
    }
  }

  const grandTotal = Math.max(0, subtotal + deliveryCharge - discountAmount);
  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const applyCoupon = (couponObj) => {
    if (subtotal < couponObj.minOrder) {
      return { success: false, message: `Minimum order amount of ₹${couponObj.minOrder} required for coupon ${couponObj.code}.` };
    }
    setAppliedCoupon(couponObj);
    return { success: true, message: `Coupon ${couponObj.code} applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        deliveryCharge,
        discountAmount,
        grandTotal,
        totalItemCount,
        appliedCoupon,
        applyCoupon,
        removeCoupon
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
