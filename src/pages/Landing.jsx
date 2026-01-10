import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { ShieldCheck, Clock, Coins, Users } from 'lucide-react';

export const Landing = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl mb-6">
              Your Daily Commute, <span className="text-indigo-600">Fixed & Fair</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Join fixed-route carpooling groups for your daily office or university commute. Save money, reduce traffic, and travel safely with verified neighbors.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Link to="/find-ride">
                <Button size="lg" className="rounded-full px-8">Find a Ride</Button>
              </Link>
              <Link to="/signup">
                <Button variant="outline" size="lg" className="rounded-full px-8">Offer a Ride</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Why choose NittoJatra?</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Coins, title: 'Save Money', desc: 'Up to 60% cheaper than ride-sharing apps with weekly subscriptions.' },
              { icon: Clock, title: 'Reliable Timing', desc: 'Fixed routes and schedules mean you never wait for a driver.' },
              { icon: ShieldCheck, title: 'Verified Users', desc: 'Govt ID verification required for all drivers and riders.' },
              { icon: Users, title: 'Community', desc: 'Travel with the same group daily. Make friends, network.' },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-4">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">How it Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative">
            {/* Connecting line for desktop - simplified visual */}
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-slate-200 -z-10" />
            
            {[
              { step: '1', title: 'Find Your Route', desc: 'Search for rides that match your daily origin, destination and time.' },
              { step: '2', title: 'Subscribe', desc: 'Book a seat for a week or month. Pay upfront securely.' },
              { step: '3', title: 'Ride Daily', desc: 'Meet your driver at the fixed spot. Track live location in-app.' },
            ].map((item, idx) => (
              <div key={idx} className="relative bg-white p-4">
                <div className="w-10 h-10 mx-auto bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4 ring-8 ring-white">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
