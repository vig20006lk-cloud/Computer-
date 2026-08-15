import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Heart, ShoppingBag, LogOut, Edit3, Plus, Check, X, Shield, PlusCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { foods } from '../data/foods';
import FoodCard from '../components/FoodCard';

const Profile = () => {
  const navigate = useNavigate();
  const { user, isLoggedIn, logout, updateProfile, addAddress } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('profile'); // profile, addresses, favorites
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });

  const [showAddAddressModal, setShowAddAddressModal] = useState(false);
  const [newAddr, setNewAddr] = useState({
    type: 'Home',
    address: '',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: ''
  });

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-black text-gray-900">Please Login</h2>
        <p className="text-xs text-gray-500 font-medium">You need to be logged in to view your profile.</p>
        <Link
          to="/login"
          className="inline-block px-6 py-3 bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateProfile(editData);
    setIsEditing(false);
    showToast('Profile updated successfully!', 'success');
  };

  const handleAddAddressSubmit = (e) => {
    e.preventDefault();
    if (!newAddr.address || !newAddr.pincode) {
      showToast('Please fill in address and pincode', 'error');
      return;
    }
    addAddress(newAddr);
    setShowAddAddressModal(false);
    setNewAddr({ type: 'Home', address: '', city: 'Chennai', state: 'Tamil Nadu', pincode: '' });
    showToast('New address saved!', 'success');
  };

  const favoriteFoods = foods.filter((f) => user?.favorites?.includes(f.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      {/* HEADER CARD */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5 text-center sm:text-left">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
            alt={user?.name}
            className="w-20 h-20 rounded-2xl object-cover border-4 border-orange-100 shadow-md"
          />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900">{user?.name}</h1>
            <p className="text-xs text-gray-500 font-semibold">{user?.email} • {user?.phone}</p>
            <span className="inline-block mt-2 bg-green-100 text-green-700 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
              Verified Member
            </span>
          </div>
        </div>

        <button
          onClick={() => {
            logout();
            showToast('Logged out', 'info');
            navigate('/');
          }}
          className="px-5 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 font-extrabold text-xs rounded-xl transition-colors flex items-center gap-2 shrink-0"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>

      {/* TAB NAVIGATION */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-1 overflow-x-auto">
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-5 py-2.5 text-xs font-extrabold rounded-xl transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'profile'
              ? 'bg-orange-600 text-white shadow-md shadow-orange-200'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <User className="w-4 h-4" /> Profile Details
        </button>
        <button
          onClick={() => setActiveTab('addresses')}
          className={`px-5 py-2.5 text-xs font-extrabold rounded-xl transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'addresses'
              ? 'bg-orange-600 text-white shadow-md shadow-orange-200'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <MapPin className="w-4 h-4" /> Saved Addresses ({user?.addresses?.length || 0})
        </button>
        <button
          onClick={() => setActiveTab('favorites')}
          className={`px-5 py-2.5 text-xs font-extrabold rounded-xl transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'favorites'
              ? 'bg-orange-600 text-white shadow-md shadow-orange-200'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Heart className="w-4 h-4" /> Favorite Dishes ({favoriteFoods.length})
        </button>
        <Link
          to="/orders"
          className="px-5 py-2.5 text-xs font-extrabold rounded-xl text-gray-600 hover:bg-gray-100 transition-all flex items-center gap-2 shrink-0 ml-auto"
        >
          <ShoppingBag className="w-4 h-4 text-orange-600" /> My Orders History
        </Link>
      </div>

      {/* TAB CONTENTS */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm max-w-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <h3 className="font-extrabold text-gray-900 text-lg">Personal Details</h3>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-orange-50 text-orange-600 font-bold text-xs rounded-xl flex items-center gap-1.5 hover:bg-orange-100"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit Profile
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 bg-gray-100 text-gray-600 font-bold text-xs rounded-xl"
              >
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleProfileSave} className="space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                disabled={!isEditing}
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-orange-500 disabled:bg-gray-100 text-gray-800"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                disabled={!isEditing}
                value={editData.email}
                onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-orange-500 disabled:bg-gray-100 text-gray-800"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-gray-700 mb-1">Mobile Phone</label>
              <input
                type="text"
                disabled={!isEditing}
                value={editData.phone}
                onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-orange-500 disabled:bg-gray-100 text-gray-800"
              />
            </div>

            {isEditing && (
              <button
                type="submit"
                className="px-6 py-3 bg-orange-600 text-white font-extrabold text-xs rounded-xl shadow-md hover:bg-orange-700 transition-all flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" /> Save Changes
              </button>
            )}
          </form>
        </div>
      )}

      {activeTab === 'addresses' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-gray-900 text-lg">Your Saved Addresses</h3>
            <button
              onClick={() => setShowAddAddressModal(true)}
              className="px-4 py-2 bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md hover:bg-orange-700 transition-colors flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" /> Add New Address
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {user?.addresses?.map((addr) => (
              <div
                key={addr.id}
                className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-start justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-orange-50 text-orange-600 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                      {addr.type}
                    </span>
                    {addr.isDefault && (
                      <span className="bg-green-50 text-green-700 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-gray-800 pt-1">{addr.address}</p>
                  <p className="text-[11px] text-gray-500 font-semibold">{addr.city}, {addr.state} - {addr.pincode}</p>
                </div>
              </div>
            ))}
          </div>

          {showAddAddressModal && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <h3 className="font-extrabold text-gray-900 text-base">Add New Delivery Address</h3>
                  <button onClick={() => setShowAddAddressModal(false)} className="text-gray-400 hover:text-gray-600">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleAddAddressSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-extrabold text-gray-700 mb-1">Address Type</label>
                    <select
                      value={newAddr.type}
                      onChange={(e) => setNewAddr({ ...newAddr, type: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs font-semibold"
                    >
                      <option value="Home">Home</option>
                      <option value="Work">Work</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-gray-700 mb-1">Street Address</label>
                    <textarea
                      rows="2"
                      value={newAddr.address}
                      onChange={(e) => setNewAddr({ ...newAddr, address: e.target.value })}
                      placeholder="Door No, Street Name"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs font-semibold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-extrabold text-gray-700 mb-1">City</label>
                      <input
                        type="text"
                        value={newAddr.city}
                        onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold text-gray-700 mb-1">Pincode</label>
                      <input
                        type="text"
                        value={newAddr.pincode}
                        onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                        placeholder="600001"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2 text-xs font-semibold"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-orange-600 text-white font-extrabold text-xs rounded-xl shadow-md hover:bg-orange-700 mt-2"
                  >
                    Save Address
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'favorites' && (
        <div className="space-y-6">
          <h3 className="font-extrabold text-gray-900 text-lg">Your Favorite Food Items</h3>
          {favoriteFoods.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteFoods.map((food) => (
                <FoodCard key={food.id} food={food} showRestaurantName={true} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-10 text-center border border-gray-100 max-w-sm mx-auto space-y-3">
              <Heart className="w-10 h-10 text-gray-300 mx-auto" />
              <p className="text-sm font-bold text-gray-800">No Favorites Yet</p>
              <p className="text-xs text-gray-500">Click the heart icon on any dish to save it here!</p>
            </div>
          )}
        </div>
      )}

    </div>
  );
};

export default Profile;
