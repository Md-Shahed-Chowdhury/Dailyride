import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { MapPin, Clock, Calendar, Users, Info, ChevronRight } from 'lucide-react';

export const CreateRide = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    departureTime: '08:30 AM',
    returnTime: '06:00 PM',
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'],
    price: '',
    capacity: '4',
    womenOnly: false,
    routePoints: ''
  });

  const toggleDay = (day) => {
    setFormData(prev => ({
      ...prev,
      days: prev.days.includes(day) 
        ? prev.days.filter(d => d !== day) 
        : [...prev.days, day]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Ride offer created successfully!');
    navigate('/dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Offer a Fixed-Route Ride</h1>
        <p className="text-slate-500">Create a recurring commute schedule for your daily travels.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <h3 className="font-semibold text-slate-800 mb-4">Route Information</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Pick-up Origin</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="e.g. Uttara Sector 13" 
                      className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                      required
                      value={formData.origin}
                      onChange={e => setFormData({...formData, origin: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Destination</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="e.g. Dhanmondi 32" 
                      className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                      required
                      value={formData.destination}
                      onChange={e => setFormData({...formData, destination: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Route Points (comma separated)</label>
                <input 
                  type="text" 
                  placeholder="e.g. Airport, Banani, Farmgate" 
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.routePoints}
                  onChange={e => setFormData({...formData, routePoints: e.target.value})}
                />
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-semibold text-slate-800 mb-4">Schedule & Recurrence</h3>
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Departure Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="08:30 AM" 
                      className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                      value={formData.departureTime}
                      onChange={e => setFormData({...formData, departureTime: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Return Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="06:00 PM" 
                      className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                      value={formData.returnTime}
                      onChange={e => setFormData({...formData, returnTime: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Weekly Days</label>
                <div className="flex flex-wrap gap-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        formData.days.includes(day)
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="font-semibold text-slate-800 mb-4">Capacity & Pricing</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Total Seats (Capacity)</label>
                <select 
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                  value={formData.capacity}
                  onChange={e => setFormData({...formData, capacity: e.target.value})}
                >
                  <option value="1">1 Seat</option>
                  <option value="2">2 Seats</option>
                  <option value="3">3 Seats</option>
                  <option value="4">4 Seats</option>
                  <option value="6">6 Seats (Micro)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Monthly Subscription Price (৳)</label>
                <input 
                  type="number" 
                  placeholder="e.g. 3500" 
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                  value={formData.price}
                  onChange={e => setFormData({...formData, price: e.target.value})}
                />
              </div>
              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={formData.womenOnly}
                    onChange={e => setFormData({...formData, womenOnly: e.target.checked})}
                    className="rounded text-pink-600 focus:ring-pink-500 h-4 w-4"
                  />
                  <span className="text-sm font-medium text-slate-700">Women-Only Ride</span>
                </label>
                <p className="text-[10px] text-slate-400 mt-1 ml-6">Only female riders can book this ride.</p>
              </div>
            </div>
          </Card>

          <Button type="submit" fullWidth size="lg">Publish Ride</Button>
          
          <Card className="bg-indigo-50 border-indigo-100">
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-indigo-600 flex-shrink-0" />
              <p className="text-xs text-indigo-800/80">
                Offering a ride helps you save fuel costs and provides a reliable commute for others. Ensure your vehicle is properly maintained.
              </p>
            </div>
          </Card>
        </div>
      </form>
    </div>
  );
};
