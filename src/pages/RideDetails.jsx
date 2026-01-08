import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { RIDES, USERS, MY_RIDES } from '../data/mockData';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { MapPin, Clock, Shield, Star, Car, Info, AlertCircle, CheckCircle, Navigation } from 'lucide-react';

export const RideDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const ride = RIDES.find(r => r.id === id);
  
  if (!ride) return <div className="p-8 text-center pt-20">Ride not found</div>;

  const driver = USERS.find(u => u.id === ride.driverId);
  const isSubscribed = MY_RIDES.some(mr => mr.rideId === ride.id);

  // Mock Reviews
  const reviews = [
    { id: 1, user: 'Ahmed R.', rating: 5, date: 'Oct 02, 2023', text: 'Excellent commute, the driver is always on time.' },
    { id: 2, user: 'Sumaya K.', rating: 4, date: 'Sep 28, 2023', text: 'Clean car and safe driving. Highly recommended for daily travel.' },
    { id: 3, user: 'Tanvir H.', rating: 5, date: 'Sep 20, 2023', text: 'Very polite behavior. Fixed routes are the best.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4 pl-0 hover:bg-transparent hover:text-indigo-600">
        ← Back to Search
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Details & Map */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden p-0">
             {/* Mock Map Header */}
             <div className="bg-slate-200 h-64 w-full flex items-center justify-center relative">
                <div className="text-slate-400 font-medium flex flex-col items-center">
                   <MapPin className="w-8 h-8 mb-2 opacity-50" />
                   <span>Interactive Map Preview</span> 
                </div>
                <div className="absolute bottom-8 left-8 right-8 h-1 bg-white/50 rounded-full flex justify-between items-center px-2">
                   <div className="w-3 h-3 bg-indigo-600 rounded-full ring-4 ring-white"></div>
                   <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                   <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                   <div className="w-3 h-3 bg-slate-800 rounded-full ring-4 ring-white"></div>
                </div>
             </div>
             
             <div className="p-6">
               <div className="flex justify-between items-start mb-6">
                 <div>
                   <h1 className="text-2xl font-bold text-slate-900 mb-1">{ride.origin} to {ride.destination}</h1>
                   <div className="flex items-center gap-2 text-slate-500">
                     <Clock className="w-4 h-4" />
                     <span>Departs {ride.departureTime}</span>
                     <span>•</span>
                     <span>Returns {ride.returnTime}</span>
                   </div>
                 </div>
                 <div className="text-right">
                    <Badge variant={ride.available > 0 ? 'success' : 'warning'}>
                      {ride.seatsAttributes.available} seats left
                    </Badge>
                 </div>
               </div>

               <div className="space-y-4">
                  <h3 className="font-semibold text-slate-800">Route Points</h3>
                  <div className="flex flex-wrap gap-2">
                     <Badge variant="neutral">{ride.origin}</Badge>
                     {ride.routePoints.map(p => <Badge key={p} variant="neutral">→ {p}</Badge>)}
                     <Badge variant="neutral">→ {ride.destination}</Badge>
                  </div>
               </div>
             </div>
          </Card>

          <Card>
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Car className="w-5 h-5 text-indigo-500" /> Vehicle Details
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
               <div className="bg-slate-50 p-3 rounded-lg">
                  <span className="text-xs text-slate-500 block">Model</span>
                  <span className="font-medium text-sm">{driver.vehicle?.model}</span>
               </div>
               <div className="bg-slate-50 p-3 rounded-lg">
                  <span className="text-xs text-slate-500 block">Color</span>
                  <span className="font-medium text-sm">{driver.vehicle?.color}</span>
               </div>
               <div className="bg-slate-50 p-3 rounded-lg">
                  <span className="text-xs text-slate-500 block">License Plate</span>
                  <span className="font-medium text-sm">{driver.vehicle?.plate}</span>
               </div>
            </div>
          </Card>

          {/* User Reviews Section */}
          <section>
             <h3 className="text-lg font-bold text-slate-900 mb-4">Driver Reviews</h3>
             <div className="space-y-4">
                {reviews.map(review => (
                   <Card key={review.id} className="bg-white">
                      <div className="flex justify-between mb-2">
                         <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-sm">{review.user}</span>
                            <div className="flex text-amber-500 scale-75 origin-left">
                               {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-slate-200'}`} />)}
                            </div>
                         </div>
                         <span className="text-xs text-slate-400">{review.date}</span>
                      </div>
                      <p className="text-sm text-slate-600 italic">"{review.text}"</p>
                   </Card>
                ))}
             </div>
          </section>
        </div>

        {/* Right Col: Booking & Driver */}
        <div className="space-y-6">
           <Card className="text-center relative">
              {isSubscribed && (
                 <div className="absolute top-4 right-4 animate-bounce">
                    <Badge variant="success" className="shadow-sm">Subscribed</Badge>
                 </div>
              )}
              
              <div className="relative inline-block mx-auto mb-3">
                 <img src={driver.avatar} alt={driver.name} className="w-24 h-24 rounded-full object-cover border-4 border-slate-50 shadow-md" />
                 {driver.isVerified && <div className="absolute bottom-1 right-1 bg-blue-500 text-white p-1 rounded-full border-2 border-white"><Shield className="w-3 h-3" /></div>}
              </div>
              <h2 className="text-xl font-bold text-slate-900">{driver.name}</h2>
              <div className="flex justify-center items-center gap-1 text-amber-500 my-2">
                 <Star className="w-4 h-4 fill-current" />
                 <span className="font-bold">{driver.rating}</span>
                 <span className="text-slate-400 text-sm font-normal">(120 contributions)</span>
              </div>
              
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                 {driver.badges.map(b => <Badge key={b} variant="info">{b}</Badge>)}
              </div>

              <div className="border-t border-slate-100 pt-6 text-left">
                 {user?.id === ride.driverId ? (
                    <div className="space-y-4">
                       <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 flex items-center gap-3">
                          <CheckCircle className="w-6 h-6 text-indigo-600 shrink-0" />
                          <div>
                             <p className="font-bold text-indigo-900 text-sm">Your Active Route</p>
                             <p className="text-indigo-700 text-xs">You are the provider of this commute.</p>
                          </div>
                       </div>
                       <Button fullWidth size="lg" variant="primary">Edit Route Parameters</Button>
                       <Button variant="outline" fullWidth className="text-red-600 hover:bg-red-50 border-red-100">Stop Offering Ride</Button>
                       
                       <div className="pt-6 border-t border-slate-100">
                          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Subscriber Management</h4>
                          <div className="space-y-3">
                             {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                                   <img src={`https://i.pravatar.cc/150?u=${i+20}`} className="w-8 h-8 rounded-full" alt="subscriber" />
                                   <div className="flex-1">
                                      <p className="text-xs font-bold text-slate-900">Passenger {i}</p>
                                      <p className="text-[10px] text-slate-500">Verified • Paid</p>
                                   </div>
                                   <Button size="sm" variant="ghost" className="h-7 text-[10px] px-2">Message</Button>
                                </div>
                             ))}
                          </div>
                       </div>
                    </div>
                 ) : (
                    <>
                       {isSubscribed && (
                          <div className="mb-6 p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-3">
                             <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0" />
                             <div>
                                <p className="font-bold text-emerald-900 text-sm">Active Subscription</p>
                                <p className="text-emerald-700 text-xs">You have valid access until Oct 31, 2023.</p>
                             </div>
                          </div>
                       )}

                       <div className="flex justify-between items-center mb-2">
                         <span className="text-slate-600">Monthly Subscription</span>
                         <span className="text-lg font-bold text-slate-900">৳{ride.price}</span>
                       </div>
                       <div className="flex justify-between items-center mb-6">
                         <span className="text-slate-600">Weekly Subscription</span>
                         <span className="text-lg font-bold text-slate-900">৳{Math.round(ride.price / 4 + 100)}</span>
                       </div>
                       
                       {isSubscribed ? (
                          <div className="space-y-3">
                             <Link to={`/live-location/${ride.id}`}>
                                <Button fullWidth size="lg">
                                   <Navigation className="w-4 h-4 mr-2" /> Track Current Ride
                                </Button>
                             </Link>
                             <Link to="/chat">
                                <Button variant="outline" fullWidth>Message Driver</Button>
                             </Link>
                          </div>
                       ) : (
                          <>
                             <Link to={`/payment/${ride.id}`}>
                                <Button fullWidth size="lg">Book Subscription</Button>
                             </Link>
                             <p className="text-xs text-slate-400 mt-2 text-center">
                                <AlertCircle className="w-3 h-3 inline mr-1" />
                                Full refund if canceled 24h before
                             </p>
                          </>
                       )}
                    </>
                 )}
              </div>
           </Card>

           <Card className="bg-gradient-to-br from-indigo-50 to-white border-indigo-100">
              <div className="flex gap-3">
                <Info className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-indigo-900 text-sm">Verified Daily Commuter</h4>
                  <p className="text-indigo-700/80 text-xs mt-1">This route is traveled daily by the same driver. High reliability and consistent timing.</p>
                </div>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
};
