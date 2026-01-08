import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { User, Mail, Phone, Car, Palette, CreditCard, ChevronLeft, Save, Camera } from 'lucide-react';

export const EditProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isDriver = user?.role === 'driver';

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '01712345678', // Placeholder for mock
    gender: user?.gender || '',
    vehicleModel: user?.vehicle?.model || '',
    vehiclePlate: user?.vehicle?.plate || '',
    vehicleColor: user?.vehicle?.color || '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, we would update the context/backend here
    alert('Profile updated successfully!');
    navigate('/profile');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors mb-6 font-medium"
      >
        <ChevronLeft className="w-4 h-4" /> Back to Profile
      </button>

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Edit Profile</h1>
          <p className="text-slate-500 text-sm">Update your information and preferences.</p>
        </div>
        <Button onClick={handleSubmit} className="rounded-xl shadow-lg shadow-indigo-100 px-8">
          <Save className="w-4 h-4 mr-2" /> Save Changes
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Avatar & Summary */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="text-center p-8">
            <div className="relative inline-block mx-auto mb-4 group">
              <img 
                src={user?.avatar} 
                alt={user?.name} 
                className="w-32 h-32 rounded-full object-cover border-4 border-slate-50 shadow-md transition-opacity group-hover:opacity-70" 
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <div className="bg-white/80 p-2 rounded-full shadow-sm">
                  <Camera className="w-6 h-6 text-indigo-600" />
                </div>
              </div>
            </div>
            <h3 className="font-bold text-slate-900">{formData.name}</h3>
            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mt-1">{user?.role}</p>
          </Card>
        </div>

        {/* Right Column: Information Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-600" /> Personal Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all focus:bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all focus:bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Gender</label>
                <select 
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all focus:bg-white appearance-none"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </Card>

          {isDriver && (
            <Card className="animate-in slide-in-from-bottom-2 duration-500">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Car className="w-5 h-5 text-indigo-600" /> Vehicle Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Vehicle Model</label>
                  <input 
                    type="text" 
                    name="vehicleModel"
                    value={formData.vehicleModel}
                    onChange={handleChange}
                    placeholder="e.g. Toyota Corolla 2020"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">License Plate</label>
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                    <input 
                      type="text" 
                      name="vehiclePlate"
                      value={formData.vehiclePlate}
                      onChange={handleChange}
                      placeholder="DHA-GA-XX-XXXX"
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all focus:bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Vehicle Color</label>
                  <div className="relative">
                    <Palette className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                    <input 
                      type="text" 
                      name="vehicleColor"
                      value={formData.vehicleColor}
                      onChange={handleChange}
                      placeholder="e.g. Silver"
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all focus:bg-white"
                    />
                  </div>
                </div>
              </div>
            </Card>
          )}

          <div className="flex pt-4">
            <Button type="button" variant="outline" onClick={() => navigate(-1)} className="mr-auto px-10 rounded-xl">Cancel</Button>
            <Button type="submit" className="px-10 rounded-xl">Save All Changes</Button>
          </div>
        </div>
      </form>
    </div>
  );
};
