import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';
import { User, CheckCircle, Car, Star, LogOut, Edit, ShieldCheck } from 'lucide-react';

export const Profile = () => {
  const { user, logout } = useAuth();
  
  if (!user) return <div className="p-8 text-center pt-20">Please log in.</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-6">
          <div className="relative">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-24 h-24 rounded-full border-4 border-white shadow-lg" 
            />
            {user.isVerified && (
              <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white p-1.5 rounded-full border-2 border-white shadow-sm">
                <ShieldCheck className="w-4 h-4" />
              </div>
            )}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{user.name}</h1>
            <div className="flex items-center gap-4 mt-1">
              <span className="text-slate-500 font-medium">{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</span>
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-4 h-4 fill-current" />
                <span>{user.rating}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <Link to="/edit-profile">
            <Button variant="outline" className="rounded-xl border-slate-200">
              <Edit className="w-4 h-4 mr-2" /> Edit Profile
            </Button>
          </Link>
          <Button variant="outline" className="rounded-xl border-slate-200 text-red-500 hover:bg-red-50 hover:border-red-100" onClick={logout}>
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* Sidebar */}
         <div className="md:col-span-1 space-y-6">
            <Card>
               <h3 className="font-semibold text-slate-800 mb-3">Verification</h3>
               <div className="space-y-3">
                 <div className="flex items-center justify-between text-sm">
                   <span className="text-slate-600">Email</span>
                   <span className="text-emerald-600 flex items-center"><CheckCircle className="w-4 h-4 mr-1" /> Verified</span>
                 </div>
                 <div className="flex items-center justify-between text-sm">
                   <span className="text-slate-600">Phone</span>
                   <span className="text-emerald-600 flex items-center"><CheckCircle className="w-4 h-4 mr-1" /> Verified</span>
                 </div>
                 <div className="flex items-center justify-between text-sm">
                   <span className="text-slate-600">NID</span>
                   <span className="text-emerald-600 flex items-center"><CheckCircle className="w-4 h-4 mr-1" /> Verified</span>
                 </div>
               </div>
            </Card>
         </div>

         {/* Main Details */}
         <div className="md:col-span-2 space-y-6">
            <Card>
               <div className="flex items-center justify-between mb-4">
                 <h3 className="font-semibold text-slate-800">Personal Information</h3>
                 <Button variant="ghost" size="sm">Edit</Button>
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Full Name</label>
                    <div className="font-medium text-slate-900">{user.name}</div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Email</label>
                    <div className="font-medium text-slate-900">{user.email}</div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Phone</label>
                    <div className="font-medium text-slate-900">+880 1712 345678</div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Gender</label>
                    <div className="font-medium text-slate-900 capitalize">{user.gender || 'Not specified'}</div>
                  </div>
               </div>
            </Card>

            {user.role === 'driver' && user.vehicle && (
              <Card>
                 <div className="flex items-center justify-between mb-4">
                   <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                     <Car className="w-5 h-5 text-indigo-500" /> Vehicle Information
                   </h3>
                   <Button variant="ghost" size="sm">Update</Button>
                 </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Make/Model</label>
                      <div className="font-medium text-slate-900">{user.vehicle.model}</div>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">License Plate</label>
                      <div className="font-medium text-slate-900">{user.vehicle.plate}</div>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Color</label>
                      <div className="font-medium text-slate-900">{user.vehicle.color}</div>
                    </div>
                 </div>
              </Card>
            )}

            <Card>
               <h3 className="font-semibold text-slate-800 mb-4">Badges & Ratings</h3>
               <div className="flex items-center gap-4 mb-6">
                  <div className="text-4xl font-bold text-slate-900">{user.rating}</div>
                  <div className="flex flex-col">
                     <div className="flex text-amber-500">
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                     </div>
                     <span className="text-sm text-slate-500">Average Rating</span>
                  </div>
               </div>
               <div className="flex flex-wrap gap-2">
                  {user.badges.map(b => (
                    <Badge key={b} variant="purple" className="px-3 py-1 text-sm">{b}</Badge>
                  ))}
               </div>
            </Card>
         </div>
      </div>
    </div>
  );
};
