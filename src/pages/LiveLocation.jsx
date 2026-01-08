import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { MapPin, Navigation, Clock, Phone, MessageSquare, Shield, AlertTriangle } from 'lucide-react';
import { RIDES, USERS } from '../data/mockData';

export const LiveLocation = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [eta, setEta] = useState(8);
  const ride = RIDES.find(r => r.id === id) || RIDES[0];
  const driver = USERS.find(u => u.id === ride.driverId);

  // Mock ETA countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setEta(prev => (prev > 1 ? prev - 1 : 1));
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleSOS = () => {
    alert('SOS Activated! Emergency contacts and safety team have been notified with your live coordinates.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-[calc(100vh-64px)] overflow-hidden">
      <div className="flex flex-col md:flex-row gap-6 h-full">
        
        {/* Map Area */}
        <div className="flex-1 bg-slate-200 rounded-3xl relative overflow-hidden min-h-[400px]">
           {/* Mock Map Background */}
           <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/74.006,40.712,12/800x600?access_token=mock')] bg-cover bg-center opacity-50"></div>
           
           {/* Visual Route */}
           <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 600">
              <path d="M 200 400 Q 400 300 600 200" fill="none" stroke="#4f46e5" strokeWidth="6" strokeLinecap="round" strokeDasharray="10 10" className="opacity-30" />
              <path d="M 200 400 Q 400 300 350 225" fill="none" stroke="#4f46e5" strokeWidth="6" strokeLinecap="round" />
           </svg>

           {/* Markers */}
           <div className="absolute top-[225px] left-[350px] transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                 <div className="absolute -inset-4 bg-indigo-500/20 rounded-full animate-ping"></div>
                 <div className="bg-indigo-600 p-2 rounded-full shadow-lg border-2 border-white relative z-10">
                    <Navigation className="w-5 h-5 text-white" />
                 </div>
                 <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded shadow text-[10px] font-bold whitespace-nowrap">
                    Driver (On Route)
                 </div>
              </div>
           </div>

           <div className="absolute top-[400px] left-[200px] transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-emerald-600 p-2 rounded-full shadow-lg border-2 border-white">
                 <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded shadow text-[10px] font-bold whitespace-nowrap">
                 You (Pickup)
              </div>
           </div>

           {/* Map Controls */}
           <div className="absolute bottom-6 left-6 flex flex-col gap-2">
              <button className="bg-white p-3 rounded-full shadow-lg hover:bg-slate-50 transition-colors">
                 <Navigation className="w-5 h-5 text-slate-600" />
              </button>
           </div>
        </div>

        {/* Sidebar Info */}
        <div className="md:w-96 flex flex-col gap-6 h-full overflow-y-auto pr-2 pb-6">
           <Card className="border-none shadow-xl">
              <div className="flex items-center justify-between mb-6">
                 <div>
                    <h2 className="text-2xl font-bold text-slate-900">{eta} mins</h2>
                    <p className="text-slate-500 text-sm">Estimated arrival</p>
                 </div>
                 <Badge variant="success" className="animate-pulse">Live Tracking</Badge>
              </div>

              <div className="space-y-4 mb-8">
                 <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-indigo-600 mt-1.5 shrink-0"></div>
                    <div>
                       <p className="text-sm font-medium text-slate-900">{ride.origin}</p>
                       <p className="text-xs text-slate-500">Pick up point</p>
                    </div>
                 </div>
                 <div className="h-6 ml-1 border-l-2 border-dashed border-slate-200"></div>
                 <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-slate-300 mt-1.5 shrink-0"></div>
                    <div>
                       <p className="text-sm font-medium text-slate-900">{ride.destination}</p>
                       <p className="text-xs text-slate-500">Drop off point</p>
                    </div>
                 </div>
              </div>

              <div className="flex gap-2">
                 <Button className="flex-1 rounded-full">
                    <Navigation className="w-4 h-4 mr-2" /> Navigate
                 </Button>
                 <Button variant="outline" className="flex-1 rounded-full" onClick={() => navigate(-1)}>
                    Close
                 </Button>
              </div>
           </Card>

           <Card className="bg-slate-900 text-white border-none shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                 <img src={driver.avatar} alt={driver.name} className="w-14 h-14 rounded-full border-2 border-slate-700" />
                 <div className="flex-1">
                    <h3 className="font-bold text-lg">{driver.name}</h3>
                    <p className="text-slate-400 text-sm">{driver.vehicle?.model} • {driver.vehicle?.plate}</p>
                 </div>
              </div>
              <div className="flex gap-3">
                 <button className="flex-1 bg-white/10 hover:bg-white/20 transition-colors py-3 rounded-xl flex items-center justify-center gap-2 font-medium">
                    <Phone className="w-4 h-4 text-emerald-400" /> Call
                 </button>
                 <Link to="/chat" className="flex-1">
                    <button className="w-full h-full bg-white/10 hover:bg-white/20 transition-colors py-3 rounded-xl flex items-center justify-center gap-2 font-medium text-white">
                       <MessageSquare className="w-4 h-4 text-indigo-400" /> Message
                    </button>
                 </Link>
              </div>
           </Card>

           <div className="mt-auto">
              <button 
                onClick={handleSOS}
                className="w-full bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 p-4 rounded-2xl flex items-center justify-between transition-all group"
              >
                 <div className="flex items-center gap-3">
                    <div className="bg-red-600 p-2 rounded-lg text-white group-hover:scale-110 transition-transform">
                       <Shield className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                       <p className="font-bold text-sm">Emergency SOS</p>
                       <p className="text-[10px] text-red-500 font-medium">Notify safety team & family</p>
                    </div>
                 </div>
                 <AlertTriangle className="w-5 h-5 text-red-400" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};
