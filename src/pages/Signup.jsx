import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export const Signup = () => {
  const [role, setRole] = useState('rider');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app we would register and then login
    navigate('/login');
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Create Account</h1>
          <p className="text-slate-500 mt-2">Join NittoJatra community</p>
        </div>

        <div className="bg-slate-100 p-1 rounded-lg flex mb-6">
          <button
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              role === 'rider' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'
            }`}
            onClick={() => setRole('rider')}
          >
            Rider
          </button>
          <button
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              role === 'driver' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'
            }`}
            onClick={() => setRole('driver')}
          >
            Driver
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
              <input type="text" className="w-full rounded-lg border-slate-300 border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Rahim" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
              <input type="text" className="w-full rounded-lg border-slate-300 border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Ahmed" />
            </div>
          </div>

          <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input type="email" className="w-full rounded-lg border-slate-300 border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="rahim@example.com" />
          </div>

          <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
              <input type="tel" className="w-full rounded-lg border-slate-300 border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="+880 17..." />
          </div>

          {role === 'driver' && (
            <div className="pt-2 border-t border-slate-100 mt-4">
               <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Vehicle Info</p>
               <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Vehicle Type</label>
                    <select className="w-full rounded-lg border-slate-300 border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                      <option>Car (Sedan)</option>
                      <option>Motorbike</option>
                      <option>Microbus</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">License Plate</label>
                    <input type="text" className="w-full rounded-lg border-slate-300 border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="DHA-GA-..." />
                  </div>
               </div>
            </div>
          )}

          <div className="pt-2">
            <Button fullWidth type="submit" size="lg">Create Account</Button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-slate-500">Already have an account? </span>
          <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
            Log in
          </Link>
        </div>
      </Card>
    </div>
  );
};
