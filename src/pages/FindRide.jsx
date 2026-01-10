import React, { useState } from 'react';
import { RIDES, USERS } from '../data/mockData';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Search, MapPin, Clock, Filter, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FindRide = () => {
  const [filters, setFilters] = useState({
    origin: '',
    destination: '',
    womenOnly: false,
    vehicleType: 'all'
  });

  const filteredRides = RIDES.filter(ride => {
    const matchesOrigin = ride.origin.toLowerCase().includes(filters.origin.toLowerCase());
    const matchesDest = ride.destination.toLowerCase().includes(filters.destination.toLowerCase());
    const matchesWomen = filters.womenOnly ? ride.womenOnly : true;
    const matchesVehicle = filters.vehicleType === 'all' ? true : ride.vehicleType === filters.vehicleType;
    return matchesOrigin && matchesDest && matchesWomen && matchesVehicle;
  });

  const getDriver = (id) => USERS.find(u => u.id === id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Search Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Find Your NittoJatra</h1>
        <p className="text-slate-500">Search for fixed-route commutes matching your schedule.</p>
      </div>

      {/* Filters Bar */}
      <Card className="mb-8 sticky top-20 z-10 shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <MapPin className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="From: Uttara" 
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={filters.origin}
              onChange={e => setFilters({...filters, origin: e.target.value})}
            />
          </div>
          <div className="relative">
             <MapPin className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
             <input 
              type="text" 
              placeholder="To: Dhanmondi" 
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={filters.destination}
              onChange={e => setFilters({...filters, destination: e.target.value})}
             />
          </div>
          <div>
            <select 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
              value={filters.vehicleType}
              onChange={e => setFilters({...filters, vehicleType: e.target.value})}
            >
              <option value="all">Any Vehicle</option>
              <option value="car">Car (Sedan)</option>
              <option value="bike">Motorbike</option>
            </select>
          </div>
           <div className="flex items-center gap-3">
             <label className="flex items-center gap-2 cursor-pointer bg-white border border-slate-300 px-4 py-2 rounded-lg hover:bg-slate-50 w-full justify-center">
               <input 
                 type="checkbox" 
                 checked={filters.womenOnly} 
                 onChange={e => setFilters({...filters, womenOnly: e.target.checked})}
                 className="rounded text-indigo-600 focus:ring-indigo-500" 
               />
               <span className="text-sm font-medium text-slate-700">Women Only</span>
             </label>
           </div>
        </div>
      </Card>

      {/* Results */}
      <div className="grid grid-cols-1 gap-6">
        {filteredRides.length > 0 ? (
          filteredRides.map(ride => {
            const driver = getDriver(ride.driverId);
            return (
              <Card key={ride.id} className="hover:border-indigo-300 transition-colors group">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Driver Info */}
                  <div className="md:w-1/4 flex flex-row md:flex-col items-center gap-4 text-center border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 pr-0 md:pr-4">
                     <div className="relative">
                       <img src={driver.avatar} alt={driver.name} className="w-16 h-16 rounded-full object-cover" />
                       {driver.isVerified && <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></span>}
                     </div>
                     <div className="text-left md:text-center">
                       <h3 className="font-semibold text-slate-900">{driver.name}</h3>
                       <div className="flex items-center md:justify-center gap-1 text-sm text-amber-500">
                         <Star className="w-4 h-4 fill-current" />
                         <span className="font-medium text-slate-700">{driver.rating}</span>
                       </div>
                       <p className="text-xs text-slate-500 mt-1 capitalize">{driver.vehicle?.model}</p>
                     </div>
                  </div>

                  {/* Ride Info */}
                  <div className="flex-1 space-y-4">
                     <div className="flex justify-between items-start">
                        <div>
                           <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-lg font-bold text-slate-900">{ride.departureTime}</h3>
                              <span className="text-slate-400">→</span>
                              <h3 className="text-lg font-bold text-slate-900">{ride.returnTime}</h3>
                           </div>
                           <div className="flex flex-wrap gap-2 text-sm text-slate-600">
                             {ride.days.map(d => <span key={d} className="bg-slate-100 px-2 py-1 rounded text-xs">{d}</span>)}
                           </div>
                        </div>
                        <div className="text-right">
                           <div className="text-xl font-bold text-indigo-600">৳{ride.price}</div>
                           <div className="text-xs text-slate-500">per month</div>
                        </div>
                     </div>

                     <div className="flex items-center gap-6 mt-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
                          <span className="text-sm font-medium">{ride.origin}</span>
                        </div>
                        <div className="h-px w-8 bg-slate-300"></div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                          <span className="text-sm font-medium">{ride.destination}</span>
                        </div>
                     </div>
                     
                     <div className="flex items-center gap-2 text-xs text-slate-500 mt-2">
                        <span className="bg-slate-100 px-2 py-1 rounded">Via: {ride.routePoints.join(', ')}</span>
                     </div>
                  </div>

                  {/* Actions */}
                  <div className="md:w-1/5 flex flex-col justify-center gap-2 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 pl-0 md:pl-4">
                     <div className="text-center mb-2">
                        <span className="text-sm font-bold text-slate-900">{ride.seatsAttributes.available}</span>
                        <span className="text-xs text-slate-500"> seats left</span>
                     </div>
                     <Link to={`/ride/${ride.id}`}>
                        <Button fullWidth>View Details</Button>
                     </Link>
                     {ride.womenOnly && <Badge variant="pink" className="justify-center">Women Only</Badge>}
                  </div>
                </div>
              </Card>
            );
          })
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-500 text-lg">No rides found matching your filters.</p>
            <Button variant="outline" className="mt-4" onClick={() => setFilters({ origin: '', destination: '', womenOnly: false, vehicleType: 'all' })}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
