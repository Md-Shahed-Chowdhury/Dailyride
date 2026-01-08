import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { RIDES, USERS, NOTIFICATIONS, DRIVER_NOTIFICATIONS } from '../data/mockData';
import { MapPin, Clock, Calendar, Bell, ChevronRight, Award, Plus, Users, TrendingUp, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard = () => {
  const { user } = useAuth();
  const notifications = user?.role === 'driver' ? DRIVER_NOTIFICATIONS : NOTIFICATIONS;
  
  if (!user) {
    return <div className="p-8 text-center pt-20 text-slate-500">Please log in to view your dashboard.</div>;
  }

  const isDriver = user.role === 'driver';

  // Driver Stats
  const driverStats = [
    { label: 'Active Riders', value: '12', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Monthly Earnings', value: '৳24,500', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Completion Rate', value: '98%', icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-100' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user.name.split(' ')[0]}! 👋</h1>
          <p className="text-slate-500">
            {isDriver ? "Manage your rides and track your earnings." : "Here's what's happening with your commutes."}
          </p>
        </div>
        {isDriver && (
          <Link to="/create-ride">
            <Button className="rounded-full shadow-lg shadow-indigo-100">
              <Plus className="w-4 h-4 mr-2" /> Offer New Ride
            </Button>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-8">
          
          {isDriver ? (
            /* Driver Specific Section */
            <section className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {driverStats.map((stat, i) => (
                  <Card key={i} className="flex items-center gap-4">
                    <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
                      <p className="text-xl font-bold text-slate-900">{stat.value}</p>
                    </div>
                  </Card>
                ))}
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-slate-800">Your Active Routes</h2>
                </div>
                {RIDES.filter(r => r.driverId === user.id).map(ride => (
                  <Card key={ride.id} className="mb-4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-slate-900">{ride.origin} → {ride.destination}</h3>
                        <p className="text-xs text-slate-500">{ride.departureTime} • {ride.days.join(', ')}</p>
                      </div>
                      <Badge variant="success">Active Offer</Badge>
                    </div>
                    <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                       <div className="flex -space-x-2">
                          {[1,2,3].map(i => <img key={i} src={`https://i.pravatar.cc/150?u=${i+10}`} className="w-8 h-8 rounded-full border-2 border-white" alt="rider" />)}
                       </div>
                       <span className="text-sm text-slate-600 font-medium">3 Riders Subscribed</span>
                       <Link to="/chat" className="ml-auto">
                          <Button variant="outline" size="sm">Group Chat</Button>
                       </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          ) : (
            /* Rider Specific Section (Existing) */
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-800">Your Next Ride</h2>
                <Link to="/my-rides" className="text-indigo-600 text-sm font-medium hover:text-indigo-700">View all</Link>
              </div>
              
              <Card className="border-indigo-100 ring-4 ring-indigo-50/50">
                 <div className="flex items-start justify-between mb-4">
                   <div>
                     <Badge variant="success" className="mb-2">Confirmed</Badge>
                     <h3 className="text-lg font-bold text-slate-900 text-slate-800">Tomorrow, 08:30 AM</h3>
                   </div>
                   <div className="text-right">
                     <div className="text-sm text-slate-500 italic">Driver</div>
                     <div className="font-medium text-slate-900">Rahim Ahmed</div>
                   </div>
                 </div>

                 <div className="flex flex-col gap-4 relative pl-4 border-l-2 border-indigo-100 ml-2 my-6">
                   <div className="relative">
                     <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-indigo-600 ring-4 ring-white"></div>
                     <p className="text-sm font-medium text-slate-900">Uttara Sector 13</p>
                     <p className="text-xs text-slate-500">Pickup Point</p>
                   </div>
                   <div className="relative">
                     <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-slate-300 ring-4 ring-white"></div>
                     <p className="text-sm font-medium text-slate-900">Dhanmondi 32</p>
                     <p className="text-xs text-slate-500">Drop-off Point</p>
                   </div>
                 </div>

                 <div className="flex gap-3 mt-6">
                   <Link to="/live-location/r1" className="flex-1">
                     <Button fullWidth>Track Ride</Button>
                   </Link>
                   <Link to="/chat" className="flex-1">
                     <Button variant="outline" fullWidth>Message Driver</Button>
                   </Link>
                 </div>
              </Card>
            </section>
          )}

          {/* Common Section: Subscription or Earnings Chart */}
          <section>
             <h2 className="text-lg font-semibold text-slate-800 mb-4">{isDriver ? "Monthly Performance" : "Subscription"}</h2>
             <Card className="bg-gradient-to-r from-slate-900 to-slate-800 text-white border-none">
               <div className="flex justify-between items-center mb-6">
                 <div>
                   <p className="text-slate-400 text-sm tracking-wide">{isDriver ? "Total Earnings" : "Current Plan"}</p>
                   <p className="text-xl font-bold">{isDriver ? "৳72,400" : "Weekly Saver"}</p>
                 </div>
                 <div className="text-right">
                   <p className="text-slate-400 text-sm tracking-wide">{isDriver ? "Target" : "Renewing on"}</p>
                   <p className="font-semibold">{isDriver ? "৳100,000" : "Oct 12, 2023"}</p>
                 </div>
               </div>
               <div className="relative h-2 bg-slate-700 rounded-full mb-2">
                 <div className={`absolute left-0 top-0 h-full rounded-full ${isDriver ? 'bg-indigo-400' : 'bg-emerald-500'}`} style={{ width: isDriver ? '72%' : '70%' }}></div>
               </div>
               <p className="text-xs text-slate-400">{isDriver ? "72% of monthly target reached" : "3 rides remaining this week"}</p>
             </Card>
          </section>

        </div>

        {/* Right Column - Sidebar (Common) */}
        <div className="space-y-8">
          <section>
             <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Notifications</h2>
            </div>
            <Card noPadding>
              <div className="divide-y divide-slate-100">
                {notifications.slice(0, 3).map(n => (
                  <div key={n.id} className="p-4 hover:bg-slate-50 transition-colors">
                    <div className="flex gap-3">
                      <Bell className="w-5 h-5 text-indigo-500 shrink-0" />
                      <div>
                        <p className="text-sm text-slate-900 font-medium">{n.message}</p>
                        <p className="text-xs text-slate-500 mt-1">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </section>

          <section>
             <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Your Badges</h2>
            </div>
            <Card>
              <div className="grid grid-cols-2 gap-2">
                 {user.badges.map(badge => (
                   <div key={badge} className="flex flex-col items-center justify-center p-2 border border-slate-100 rounded-lg bg-slate-50 text-center">
                      <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mb-1">
                        <Award className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-700 leading-tight">{badge}</span>
                   </div>
                 ))}
              </div>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
};
