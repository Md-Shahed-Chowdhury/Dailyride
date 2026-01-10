import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { ShieldAlert, Phone, Heart, Users, ShieldCheck, AlertTriangle } from 'lucide-react';

export const Safety = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Safety & Security</h1>
        <p className="text-slate-500">Your safety is our top priority. Learn about our features and guidelines.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* SOS Actions */}
        <section className="space-y-6">
           <Card className="bg-red-50 border-red-100">
              <div className="flex items-center gap-3 mb-4">
                 <ShieldAlert className="w-8 h-8 text-red-600" />
                 <h2 className="text-xl font-bold text-red-900">Emergency SOS</h2>
              </div>
              <p className="text-red-700 text-sm mb-6">Pressing the button below will instantly notify our 24/7 safety team and your emergency contacts with your live location.</p>
              <Button variant="danger" size="lg" fullWidth className="py-6 text-xl font-bold shadow-lg shadow-red-200">
                 ACTIVATE SOS
              </Button>
           </Card>

           <Card>
              <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                 <Phone className="w-5 h-5 text-indigo-500" /> Emergency Contacts
              </h3>
              <div className="space-y-3">
                 <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                    <span>999 (National Emergency)</span>
                    <Button variant="ghost" size="sm" className="text-indigo-600">Call</Button>
                 </div>
                 <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                    <span>NittoJatra Safety Line</span>
                    <Button variant="ghost" size="sm" className="text-indigo-600">Call</Button>
                 </div>
                 <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                    <div className="flex flex-col">
                       <span className="font-medium">Home (Jannat)</span>
                       <span className="text-xs text-slate-500">+880 17...</span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-indigo-600">Edit</Button>
                 </div>
              </div>
           </Card>
        </section>

        {/* Guidelines */}
        <section className="space-y-6">
           <Card>
              <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                 <ShieldCheck className="w-5 h-5 text-emerald-500" /> Our Verification Process
              </h3>
              <div className="space-y-4">
                 {[
                    { title: 'Govt ID Check', desc: 'All users must upload a valid NID/Passport.' },
                    { title: 'Vehicle Inspection', desc: 'Drivers must provide fitness and registration papers.' },
                    { title: 'Real-time Monitoring', desc: 'Ride routes are tracked via GPS throughout the trip.' },
                 ].map((item, i) => (
                    <div key={i} className="flex gap-3">
                       <div className="h-5 w-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold">✓</div>
                       <div>
                          <p className="text-sm font-medium text-slate-900">{item.title}</p>
                          <p className="text-xs text-slate-500">{item.desc}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </Card>

           <Card className="bg-indigo-50 border-indigo-100">
              <h3 className="font-semibold text-indigo-900 mb-4 flex items-center gap-2">
                 <Users className="w-5 h-5 text-indigo-600" /> Women-Only Rides
              </h3>
              <p className="text-sm text-indigo-800/80 mb-4">We offer special "Women-Only" ride groups where both the driver and all riders are female. Look for the <span className="text-pink-600 font-bold">Pink Badge</span> when searching.</p>
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-900">
                 <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                 Safe specialized commutes for women.
              </div>
           </Card>

           <Card className="border-amber-100 bg-amber-50/50">
              <div className="flex gap-3">
                 <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                 <div>
                    <h4 className="font-semibold text-amber-900 text-sm">Ride Backup</h4>
                    <p className="text-amber-800/80 text-xs mt-1">If your scheduled driver cancels last minute, NittoJatra provides a backup ride or a taxi refund automatically.</p>
                 </div>
              </div>
           </Card>
        </section>

      </div>
    </div>
  );
};
