import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { MapPin, Calendar, Clock, Navigation, AlertCircle, Trash2, Star, Users, DollarSign, ChevronRight, MessageCircle, CheckCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RIDES, USERS } from '../data/mockData';

export const MyRides = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('active');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const isDriver = user?.role === 'driver';

  const riderHistory = [
    { id: 'rh1', date: 'Oct 05, 2023', route: 'Uttara - Dhanmondi', status: 'completed', price: 120, driver: 'Rahim Ahmed' },
    { id: 'rh2', date: 'Oct 04, 2023', route: 'Uttara - Dhanmondi', status: 'missed', price: 120, refunded: true, driver: 'Rahim Ahmed' },
  ];

  const driverHistory = [
    { id: 'dh1', date: 'Oct 05, 2023', route: 'Uttara - Dhanmondi', riders: 3, earnings: 350, status: 'completed' },
    { id: 'dh2', date: 'Oct 04, 2023', route: 'Uttara - Dhanmondi', riders: 4, earnings: 400, status: 'completed' },
  ];

  const handleAction = (action) => {
    if (action === 'cancel') setShowCancelModal(true);
    else alert(`Action: ${action} initiated.`);
  };

  if (isDriver) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Manage Routes & Rides</h1>
            <p className="text-slate-500">Track your offered rides and subscriber activity.</p>
          </div>
          <Link to="/create-ride">
            <Button className="rounded-xl shadow-lg shadow-indigo-100">Post New Route</Button>
          </Link>
        </div>

        <div className="flex border-b border-slate-200 mb-8">
          <button onClick={() => setActiveTab('active')} className={`pb-4 px-6 text-sm font-semibold transition-colors relative ${activeTab === 'active' ? 'text-indigo-600' : 'text-slate-500'}`}>
            Active Routes
            {activeTab === 'active' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full"></div>}
          </button>
          <button onClick={() => setActiveTab('history')} className={`pb-4 px-6 text-sm font-semibold transition-colors relative ${activeTab === 'history' ? 'text-indigo-600' : 'text-slate-500'}`}>
            Past Rides
            {activeTab === 'history' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full"></div>}
          </button>
        </div>

        <div className="space-y-6">
          {activeTab === 'active' ? (
            RIDES.filter(r => r.driverId === user.id).map(ride => (
              <Card key={ride.id} className="border-l-4 border-l-indigo-600">
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{ride.origin} ↔ {ride.destination}</h3>
                      <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {ride.departureTime}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {ride.days.join(', ')}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Users className="w-4 h-4" /></div>
                        <div>
                          <p className="text-[10px] text-slate-500 font-bold uppercase">Subscribers</p>
                          <p className="font-bold text-slate-900">3 / {ride.seatsAttributes.total}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><DollarSign className="w-4 h-4" /></div>
                        <div>
                          <p className="text-[10px] text-slate-500 font-bold uppercase">Monthly Rev.</p>
                          <p className="font-bold text-slate-900">৳10,500</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 min-w-[200px]">
                    <Button variant="primary" fullWidth>
                      <Navigation className="w-4 h-4 mr-2" /> Start Live Route
                    </Button>
                    <Link to="/chat">
                      <Button variant="outline" fullWidth>Group Message</Button>
                    </Link>
                    <Link to={`/ride/${ride.id}`}>
                      <Button variant="ghost" fullWidth>Manage Details</Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card noPadding>
              <div className="divide-y divide-slate-100">
                {driverHistory.map(h => (
                  <div key={h.id} className="p-5 flex justify-between items-center hover:bg-slate-50 transition-colors">
                    <div>
                      <p className="font-bold text-slate-900">{h.route}</p>
                      <p className="text-xs text-slate-500">{h.date} • {h.riders} Riders</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-600">+৳{h.earnings}</p>
                      <Badge variant="neutral">Completed</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    );
  }

  // Restored Detailed Rider View
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">My Rides</h1>
          <p className="text-slate-500 mt-1">Manage your subscriptions and ride history.</p>
        </div>
        <div className="bg-white p-1 rounded-2xl border border-slate-200 flex mt-4 md:mt-0 shadow-sm">
          <button 
            onClick={() => setActiveTab('active')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'active' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Active
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'history' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
          >
            History
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {activeTab === 'active' ? (
          <section className="space-y-6">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest pl-1">Current Subscription</h2>
            <Card className="border-l-4 border-l-indigo-600 ring-4 ring-indigo-50/50">
               <div className="flex flex-col lg:flex-row justify-between gap-8">
                  <div className="space-y-6 flex-1">
                     <div className="flex justify-between items-start">
                        <div>
                           <Badge variant="success" className="mb-2">Active Plan</Badge>
                           <h3 className="text-2xl font-black text-slate-900 tracking-tight">Weekly Office Commute</h3>
                           <p className="text-slate-500 font-medium">Driver: <span className="text-indigo-600 underline">Rahim Ahmed</span></p>
                        </div>
                        <div className="text-right">
                           <p className="text-[10px] font-bold text-slate-400 uppercase">Valid Until</p>
                           <p className="font-bold text-indigo-600">Oct 31, 2023</p>
                        </div>
                     </div>

                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-4 border border-slate-100">
                           <div className="p-2.5 bg-white text-indigo-600 rounded-xl shadow-sm"><MapPin className="w-5 h-5" /></div>
                           <div>
                              <p className="text-[10px] text-slate-500 uppercase font-black">Route</p>
                              <p className="text-sm font-bold text-slate-900">Uttara → Dhanmondi</p>
                           </div>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-4 border border-slate-100">
                           <div className="p-2.5 bg-white text-indigo-600 rounded-xl shadow-sm"><Clock className="w-5 h-5" /></div>
                           <div>
                              <p className="text-[10px] text-slate-500 uppercase font-black">Schedule</p>
                              <p className="text-sm font-bold text-slate-900">08:30 AM • Sun - Thu</p>
                           </div>
                        </div>
                     </div>

                     <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 pt-6">
                        <Link to="/live-location/r1">
                           <Button size="sm" className="bg-indigo-600 rounded-xl">
                              <Navigation className="w-4 h-4 mr-1.5" /> Track Live Ride
                           </Button>
                        </Link>
                        <Link to="/ride/r1">
                           <Button size="sm" variant="outline" className="rounded-xl border-slate-200">View Route Details</Button>
                        </Link>
                        <Link to="/chat">
                           <Button size="sm" variant="outline" className="rounded-xl border-slate-200">
                              <MessageCircle className="w-4 h-4 mr-1.5" /> Chat
                           </Button>
                        </Link>
                        <Link to="/report/r1">
                           <Button size="sm" variant="ghost" className="text-amber-600 hover:bg-amber-50 rounded-xl">
                              <AlertCircle className="w-4 h-4 mr-1.5" /> Report Issue
                           </Button>
                        </Link>
                        <Link to="/review/r1">
                           <Button size="sm" variant="ghost" className="text-indigo-600 hover:bg-indigo-50 rounded-xl">
                              <Star className="w-4 h-4 mr-1.5" /> Rate Driver
                           </Button>
                        </Link>
                        <Button size="sm" variant="ghost" className="text-red-500 hover:bg-red-50 ml-auto rounded-xl" onClick={() => handleAction('cancel')}>
                           <Trash2 className="w-4 h-4 mr-1.5" /> Cancel Subscription
                        </Button>
                     </div>
                  </div>
               </div>
            </Card>
          </section>
        ) : (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 pl-1">Ride History</h2>
            <Card noPadding className="overflow-hidden border-slate-200">
               <div className="divide-y divide-slate-100">
                  {riderHistory.map((ride) => (
                    <div key={ride.id} className="p-6 hover:bg-slate-50 transition-colors flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                       <div className="flex gap-4">
                          <div className={`p-3 rounded-2xl ${ride.status === 'completed' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                             {ride.status === 'completed' ? <CheckCircle className="w-6 h-6" /> : <X className="w-6 h-6" />}
                          </div>
                          <div>
                             <p className="font-bold text-slate-900 text-lg">{ride.route}</p>
                             <div className="flex items-center gap-2 text-sm text-slate-500">
                                <span>{ride.date}</span>
                                <span>•</span>
                                <span>Driver: {ride.driver}</span>
                             </div>
                          </div>
                       </div>
                       <div className="flex items-center gap-4 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0 mt-2 md:mt-0">
                          <div className="mr-8">
                             <p className="text-[10px] text-slate-400 font-bold uppercase">Fare</p>
                             <p className="font-bold text-slate-900">৳{ride.price}</p>
                          </div>
                          <Link to={`/review/${ride.id}`} className="flex-1 md:flex-initial">
                             <Button size="sm" variant="outline" className="w-full rounded-xl">
                                <Star className="w-4 h-4 mr-1.5" /> Rate Driver
                             </Button>
                          </Link>
                          <Button size="sm" variant="ghost" className="rounded-xl text-slate-400 hover:text-slate-600">
                             <ChevronRight className="w-5 h-5" />
                          </Button>
                       </div>
                    </div>
                  ))}
               </div>
            </Card>
          </section>
        )}
      </div>

      {showCancelModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
           <Card className="max-w-md w-full animate-in zoom-in-95 duration-300">
              <div className="text-center p-4">
                 <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertCircle className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-2">Cancel Subscription?</h3>
                 <p className="text-slate-500 mb-8">This action will stop your daily office commute. You can receive a partial refund based on the remaining days.</p>
                 <div className="flex gap-3">
                    <Button variant="outline" fullWidth onClick={() => setShowCancelModal(false)}>Keep it</Button>
                    <Button className="bg-red-600 hover:bg-red-700" fullWidth onClick={() => { setShowCancelModal(false); alert('Subscription cancelled.'); }}>Yes, Cancel</Button>
                 </div>
              </div>
           </Card>
        </div>
      )}
    </div>
  );
};
