import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { MapPin, Navigation, Clock, Phone, MessageSquare, Shield, AlertTriangle, Layers, Maximize, ZoomIn, ZoomOut, Car, Globe, Search, MoreVertical, Compass } from 'lucide-react';
import { RIDES, USERS } from '../data/mockData';

export const LiveLocation = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [eta, setEta] = useState(8);
  const [progress, setProgress] = useState(0.4); // 0 to 1
  const [mapType, setMapType] = useState('standard'); // standard, satellite
  const ride = RIDES.find(r => r.id === id) || RIDES[0];
  const driver = USERS.find(u => u.id === ride.driverId);

  // Path coordinates for the "realistic" simulation (matches the Dhaka area in the iframe)
  const mainPath = "M 150 450 L 150 300 Q 150 200 250 200 L 550 200 Q 650 200 650 100";
  const pathRef = useRef(null);
  const [carPos, setCarPos] = useState({ x: 350, y: 200, angle: 0 });

  // Mock Progression & ETA
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => (prev < 0.95 ? prev + 0.01 : 0.95));
      setEta(prev => (prev > 1 ? prev - (Math.random() > 0.8 ? 1 : 0) : 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Calculate car position along SVG path
  useEffect(() => {
    if (pathRef.current) {
      const length = pathRef.current.getTotalLength();
      const point = pathRef.current.getPointAtLength(length * progress);
      const nextPoint = pathRef.current.getPointAtLength(Math.min(length, length * progress + 2));
      
      const angle = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * (180 / Math.PI);
      
      setCarPos({ x: point.x, y: point.y, angle });
    }
  }, [progress]);

  const handleSOS = () => {
    alert('SOS Activated! Emergency contacts and safety team have been notified with your live coordinates.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-[calc(100vh-64px)] overflow-hidden bg-[#f1f3f4]">
      <div className="flex flex-col md:flex-row gap-6 h-full">
        
        {/* Authentic Google Maps Area */}
        <div className="flex-1 rounded-[2.5rem] relative overflow-hidden min-h-[400px] shadow-2xl bg-white border-8 border-white">
           
           {/* Real Google Maps Embed Background */}
           <div className="absolute inset-0 z-0">
              <iframe 
                src={mapType === 'standard' 
                  ? "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116834.009777174!2d90.34928474635645!3d23.78077774457739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sDhaka!5e0!3m2!1sen!2sbd!4v1696860000000!5m2!1sen!2sbd&light_mode=1" 
                  : "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116834.009777174!2d90.34928474635645!3d23.78077774457739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sDhaka!5e0!3m2!1sen!2sbd!4v1696860000000!5m2!1sen!2sbd&maptype=satellite"
                }
                className="w-full h-full border-0 pointer-events-none opacity-80"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              {/* Glass overlay to prevent iframe interaction but allow visibility */}
              <div className="absolute inset-0 bg-transparent z-10"></div>
           </div>

           {/* Authentic Google Maps Navigation Path Layer */}
           <svg className="absolute inset-0 w-full h-full z-20" viewBox="0 0 800 600">
              {/* Google Maps Outer Glow for Blue Path */}
              <path 
                d={mainPath} 
                fill="none" 
                stroke="#4285F4" 
                strokeWidth="14" 
                strokeLinecap="round" 
                className="opacity-20 capitalize"
              />
              <path 
                ref={pathRef}
                d={mainPath} 
                fill="none" 
                stroke="#4285F4" 
                strokeWidth="8" 
                strokeLinecap="round" 
              />
              {/* White Border in Path (Authentic Google Maps look) */}
              <path 
                d={mainPath} 
                fill="none" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round"
                className="opacity-30"
              />
           </svg>

           {/* Authentic Floating Car Marker */}
           <div 
             className="absolute transition-all duration-1000 ease-linear z-30"
             style={{ 
               left: `${carPos.x}px`, 
               top: `${carPos.y}px`, 
               transform: `translate(-50%, -50%) rotate(${carPos.angle}deg)` 
             }}
           >
              <div className="relative">
                 <div className="absolute -inset-6 bg-blue-500/20 rounded-full animate-ping"></div>
                 {/* Google Maps Blue Location Pointers Style */}
                 <div className="bg-white p-1 rounded-full shadow-2xl border-2 border-blue-500 flex items-center justify-center">
                    <div className="bg-[#4285F4] p-2.5 rounded-full shadow-inner flex items-center justify-center">
                       <Navigation className="w-5 h-5 text-white fill-current" />
                    </div>
                 </div>
              </div>
           </div>

           {/* Destination Pin (Iconic Google Maps Red Pin) */}
           <div className="absolute top-[100px] left-[650px] transform -translate-x-1/2 -translate-y-full z-30">
              <div className="flex flex-col items-center">
                 <div className="bg-white/95 backdrop-blur px-3 py-1.5 rounded-xl shadow-xl border border-slate-100 text-[10px] font-black text-slate-800 mb-1 flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                    ARRIVING AT DESTINATION
                 </div>
                 <div className="relative">
                    <div className="bg-red-600 p-2.5 rounded-full shadow-2xl border-4 border-white">
                       <MapPin className="w-7 h-7 text-white fill-current" />
                    </div>
                    {/* Tail of the pin */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45"></div>
                 </div>
              </div>
           </div>

           {/* Authentic Google Maps Floating Controls */}
           <div className="absolute top-6 right-6 flex flex-col gap-4 z-40">
              <div className="bg-white shadow-2xl p-1.5 rounded-2xl border border-slate-100 flex flex-col gap-1">
                 <button onClick={() => setMapType('standard')} className={`p-3 rounded-xl transition-all ${mapType === 'standard' ? 'bg-[#4285F4] text-white shadow-lg' : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'}`}>
                    <Layers className="w-5 h-5" />
                 </button>
                 <button onClick={() => setMapType('satellite')} className={`p-3 rounded-xl transition-all ${mapType === 'satellite' ? 'bg-[#4285F4] text-white shadow-lg' : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'}`}>
                    <Globe className="w-5 h-5" />
                 </button>
              </div>
              <div className="bg-white shadow-2xl p-1.5 rounded-2xl border border-slate-100 flex flex-col gap-1">
                 <button className="p-3 rounded-xl text-slate-400 hover:text-slate-900 transition-all"><ZoomIn className="w-5 h-5" /></button>
                 <button className="p-3 rounded-xl text-slate-400 hover:text-slate-900 transition-all"><ZoomOut className="w-5 h-5" /></button>
              </div>
              <button className="bg-white shadow-2xl p-4 rounded-2xl border border-slate-100 text-slate-600 flex items-center justify-center">
                 <Compass className="w-6 h-6 text-[#9AA0A6]" />
              </button>
           </div>

           {/* Search & Location Bar (Authentic Google Maps UI) */}
           <div className="absolute top-6 left-6 w-full max-w-[340px] z-40">
              <div className="bg-white shadow-2xl rounded-[2rem] p-4 flex items-center gap-4 border border-slate-100 animate-in slide-in-from-left duration-700">
                 <div className="bg-blue-600 p-2.5 rounded-full text-white">
                    <Search className="w-5 h-5" />
                 </div>
                 <div className="flex-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Target Location</p>
                    <p className="text-sm font-bold text-slate-900 truncate">{ride.destination}</p>
                 </div>
                 <MoreVertical className="w-5 h-5 text-slate-300" />
              </div>
           </div>

           {/* Bottom Left Navigation Info (Authentic Style) */}
           <div className="absolute bottom-6 left-6 z-40">
              <div className="bg-white/95 backdrop-blur-md px-6 py-4 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-white flex items-center gap-6 animate-in slide-in-from-bottom duration-700">
                 <div className="flex flex-col items-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Live</p>
                    <div className="w-12 h-12 rounded-full border-4 border-blue-500/20 flex items-center justify-center">
                       <span className="font-black text-blue-600 text-sm">42</span>
                    </div>
                    <p className="text-[8px] text-slate-400 font-bold mt-1 uppercase">KM/H</p>
                 </div>
                 <div className="h-10 w-px bg-slate-100"></div>
                 <div>
                    <p className="text-2xl font-black text-slate-900 tracking-tighter tabular-nums leading-none">3.4 <span className="text-xs text-slate-400 font-bold uppercase ml-1">km</span></p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Remaining</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Improved Rider Sidebar Info */}
        <div className="md:w-96 flex flex-col gap-6 h-full overflow-y-auto pr-2 pb-6">
           <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden">
              <div className="bg-[#4285F4] p-6 text-white text-center pb-12">
                 <h2 className="text-5xl font-black tracking-tighter mb-1">{eta}</h2>
                 <p className="text-[11px] font-black uppercase tracking-[0.2em] opacity-80">Minutes to arrival</p>
                 <div className="absolute top-6 right-6">
                    <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                 </div>
              </div>
              
              <div className="px-6 -mt-6">
                 <div className="bg-white p-6 rounded-[2rem] shadow-xl space-y-6">
                    <div className="flex gap-4 items-center">
                       <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                          <Navigation className="w-6 h-6" />
                       </div>
                       <div className="flex-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Current Trip</p>
                          <p className="font-bold text-slate-900 leading-tight">Uttara Commute</p>
                       </div>
                    </div>
                    
                    <div className="space-y-4 relative">
                       <div className="absolute left-[22px] top-6 bottom-6 w-0.5 border-l-2 border-dashed border-slate-100"></div>
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100 shadow-sm relative z-10">
                             <MapPin className="w-6 h-6" />
                          </div>
                          <div>
                             <p className="text-sm font-black text-slate-900">{ride.origin}</p>
                             <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Your Pickup</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-4 opacity-50">
                          <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center border border-slate-100 relative z-10">
                             <MapPin className="w-6 h-6" />
                          </div>
                          <div>
                             <p className="text-sm font-bold text-slate-900">{ride.destination}</p>
                             <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Target Goal</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="p-6 pt-2 grid grid-cols-2 gap-3">
                 <Button className="rounded-2xl h-14 font-black bg-[#4285F4] hover:bg-[#1A73E8] shadow-xl shadow-blue-100 text-[10px] tracking-widest uppercase">
                    LIVE MAP
                 </Button>
                 <Button variant="outline" className="rounded-2xl h-14 font-black border-slate-100 text-[10px] tracking-widest uppercase" onClick={() => navigate(-1)}>
                    CLOSE
                 </Button>
              </div>
           </Card>

           <Card className="bg-[#202124] text-white border-none shadow-2xl rounded-[2.5rem] relative overflow-hidden">
              <div className="p-6 relative z-10">
                 <div className="flex items-center gap-5 mb-8">
                    <div className="relative">
                       <img src={driver.avatar} alt={driver.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-white/10 shadow-2xl" />
                       <div className="absolute -bottom-2 -right-2 bg-[#4285F4] p-1.5 rounded-xl border-2 border-[#202124]"><Shield className="w-4 h-4 text-white" /></div>
                    </div>
                    <div className="flex-1">
                       <h3 className="font-black text-xl tracking-tighter leading-none mb-1">{driver.name}</h3>
                       <div className="flex items-center gap-2 mt-2">
                          <span className="text-[9px] bg-white/10 text-white/70 px-2 py-1 rounded-lg font-black uppercase">{driver.vehicle?.model}</span>
                          <span className="text-[9px] bg-blue-500/20 text-blue-400 px-2 py-1 rounded-lg font-black">{driver.vehicle?.plate}</span>
                       </div>
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-3">
                    <button className="bg-white/5 hover:bg-white/10 active:scale-95 transition-all py-4 rounded-[1.5rem] flex items-center justify-center gap-3 font-black text-[10px] tracking-widest border border-white/5 uppercase">
                       <Phone className="w-4 h-4 text-emerald-400" /> CALL
                    </button>
                    <Link to="/chat" className="block">
                       <button className="w-full h-full bg-white/5 hover:bg-white/10 active:scale-95 transition-all py-4 rounded-[1.5rem] flex items-center justify-center gap-3 font-black text-[10px] tracking-widest border border-white/5 text-white uppercase">
                          <MessageSquare className="w-4 h-4 text-[#4285F4]" /> MESSAGE
                       </button>
                    </Link>
                 </div>
              </div>
           </Card>

           {/* Emergency Hot-Action (Google Safety Center Style) */}
           <div className="mt-auto px-1">
              <button 
                onClick={handleSOS}
                className="w-full bg-[#EA4335] hover:bg-[#D93025] text-white shadow-2xl shadow-red-200 py-6 rounded-[2.5rem] flex items-center justify-between px-8 transition-all active:scale-[0.98] group"
              >
                 <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-2.5 rounded-xl group-hover:scale-110 transition-transform">
                       <Shield className="w-6 h-6" />
                    </div>
                    <div className="text-left leading-none">
                       <p className="font-black text-xl tracking-tighter uppercase italic">SOS SIGNAL</p>
                       <p className="text-[10px] text-white/70 font-bold uppercase tracking-widest mt-1">Direct to Emergency</p>
                    </div>
                 </div>
                 <AlertTriangle className="w-6 h-6 text-white/50" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};
