import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('foodie_user');
    return saved ? JSON.parse(saved) : {
      name: 'Alex Johnson',
      email: 'alex.johnson@example.com',
      phone: '+91 98765 43210',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      addresses: [
        {
          id: 'addr_1',
          type: 'Home',
          address: '42, Sunshine Apartments, MG Road',
          city: 'Chennai',
          state: 'Tamil Nadu',
          pincode: '600001',
          isDefault: true
        },
        {
          id: 'addr_2',
          type: 'Work',
          address: 'Tech Park, Tower B, 5th Floor, OMR',
          city: 'Chennai',
          state: 'Tamil Nadu',
          pincode: '600096',
          isDefault: false
        }
      ],
      favorites: ['rest_1', 'rest_3', 'food_101']
    };
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('foodie_is_logged_in') === 'true' || true;
  });

  useEffect(() => {
    localStorage.setItem('foodie_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('foodie_is_logged_in', isLoggedIn);
  }, [isLoggedIn]);

  const login = (userData) => {
    setUser((prev) => ({ ...prev, ...userData }));
    setIsLoggedIn(true);
  };

  const register = (userData) => {
    setUser({
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      addresses: [],
      favorites: []
    });
    setIsLoggedIn(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  const updateProfile = (updatedData) => {
    setUser((prev) => ({ ...prev, ...updatedData }));
  };

  const toggleFavorite = (itemId) => {
    setUser((prev) => {
      const favs = prev.favorites || [];
      const exists = favs.includes(itemId);
      const updated = exists ? favs.filter((id) => id !== itemId) : [...favs, itemId];
      return { ...prev, favorites: updated };
    });
  };

  const addAddress = (newAddress) => {
    setUser((prev) => ({
      ...prev,
      addresses: [...(prev.addresses || []), { ...newAddress, id: `addr_${Date.now()}` }]
    }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        login,
        register,
        logout,
        updateProfile,
        toggleFavorite,
        addAddress
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
