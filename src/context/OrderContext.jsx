import React, { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('foodie_orders');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 'ORD-892341',
            date: new Date(Date.now() - 86400000 * 2).toISOString(),
            restaurant: {
              id: 'rest_1',
              name: 'Royal Biryani',
              image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500'
            },
            items: [
              { id: 'food_101', name: 'Hyderabadi Chicken Biryani', price: 280, quantity: 2, isVeg: false },
              { id: 'food_103', name: 'Chicken 65', price: 220, quantity: 1, isVeg: false }
            ],
            subtotal: 780,
            deliveryCharge: 0,
            discount: 50,
            grandTotal: 730,
            paymentMethod: 'UPI (GPay)',
            address: {
              name: 'Alex Johnson',
              phone: '+91 98765 43210',
              address: '42, Sunshine Apartments, MG Road',
              city: 'Chennai',
              state: 'Tamil Nadu',
              pincode: '600001',
              type: 'Home'
            },
            status: 'Delivered',
            stepIndex: 5, // 0: Placed, 1: Accepted, 2: Preparing, 3: Picked Up, 4: Out for delivery, 5: Delivered
            estimatedDelivery: '30 mins'
          }
        ];
  });

  const [activeOrderId, setActiveOrderId] = useState(() => {
    return localStorage.getItem('foodie_active_order_id') || null;
  });

  useEffect(() => {
    localStorage.setItem('foodie_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (activeOrderId) {
      localStorage.setItem('foodie_active_order_id', activeOrderId);
    } else {
      localStorage.removeItem('foodie_active_order_id');
    }
  }, [activeOrderId]);

  const placeOrder = (orderData) => {
    const newOrderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: newOrderId,
      date: new Date().toISOString(),
      restaurant: orderData.restaurant,
      items: orderData.items,
      subtotal: orderData.subtotal,
      deliveryCharge: orderData.deliveryCharge,
      discount: orderData.discount,
      grandTotal: orderData.grandTotal,
      paymentMethod: orderData.paymentMethod,
      address: orderData.address,
      status: 'Order Placed',
      stepIndex: 0,
      estimatedDelivery: '35 - 45 mins'
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrderId(newOrderId);
    return newOrder;
  };

  const getOrderById = (id) => {
    return orders.find((o) => o.id === id);
  };

  const updateOrderStatus = (id, stepIndex, statusText) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === id) {
          return { ...ord, stepIndex, status: statusText };
        }
        return ord;
      })
    );
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        activeOrderId,
        setActiveOrderId,
        placeOrder,
        getOrderById,
        updateOrderStatus
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => useContext(OrderContext);
