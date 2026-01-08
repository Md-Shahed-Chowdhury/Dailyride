import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { RIDES, USERS } from '../data/mockData';
import { CheckCircle2, ShieldCheck, Lock, ChevronRight, X } from 'lucide-react';

export const Payment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Method, 2: bKash Num, 3: OTP, 4: PIN, 5: Success
  const [paymentMethod, setPaymentMethod] = useState('');
  const [bkashNum, setBkashNum] = useState('');
  const [otp, setOtp] = useState('');
  const [pin, setPin] = useState('');

  const ride = RIDES.find(r => r.id === id) || RIDES[0];

  const handleBKashStep = (e) => {
    e.preventDefault();
    setStep(prev => prev + 1);
  };

  // Success screen
  if (step === 5) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-100">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Payment Successful!</h1>
        <p className="text-slate-500 text-lg mb-10 max-w-sm mx-auto">Your seat has been reserved. You can now message your driver and track your commute.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={() => navigate('/dashboard')} size="lg" className="px-8 py-6 rounded-2xl text-lg shadow-lg shadow-indigo-100">Go to Dashboard</Button>
          <Button onClick={() => navigate('/my-rides')} variant="outline" size="lg" className="px-8 py-6 rounded-2xl text-lg border-2">View Subscriptions</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[calc(100vh-80px)]">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
        
        {/* Left Col: Payment Process */}
        <div className="lg:col-span-3 space-y-6">
          <div className="mb-8">
            <h1 className="text-3xl font-black text-slate-900 mb-2">Checkout</h1>
            <p className="text-slate-500">Securely complete your subscription booking.</p>
          </div>

          {step === 1 && (
            <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Select Payment Method</h3>
              
              <button 
                onClick={() => setPaymentMethod('bkash')}
                className={`w-full p-5 rounded-2xl border-2 flex items-center justify-between transition-all ${paymentMethod === 'bkash' ? 'border-pink-500 bg-pink-50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-pink-600 rounded-xl flex items-center justify-center text-white font-bold text-xl italic shadow-md">bKash</div>
                  <div className="text-left">
                    <p className="font-bold text-slate-900 text-lg">bKash Checkout</p>
                    <p className="text-sm text-slate-500">Fast and secure mobile payment</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'bkash' ? 'border-pink-500 bg-pink-500' : 'border-slate-300'}`}>
                  {paymentMethod === 'bkash' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </div>
              </button>

              <button className="w-full p-5 rounded-2xl border-2 flex items-center justify-between opacity-50 cursor-not-allowed bg-slate-50">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">CARD</div>
                  <div className="text-left">
                    <p className="font-bold text-slate-900">Credit / Debit Card</p>
                    <p className="text-sm text-slate-500">Coming soon</p>
                  </div>
                </div>
              </button>

              {paymentMethod === 'bkash' && (
                <Button onClick={() => setStep(2)} fullWidth size="lg" className="bg-pink-600 hover:bg-pink-700 py-6 rounded-2xl text-lg mt-6 shadow-xl shadow-pink-100">
                  Continue with bKash
                </Button>
              )}
            </div>
          )}

          {/* bKash Interface Step 2, 3, 4 */}
          {step >= 2 && step <= 4 && (
            <div className="bg-[#e2136e] rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
               {/* bKash Header */}
               <div className="bg-white p-6 flex justify-between items-center">
                  <div className="text-[#e2136e] font-black text-2xl italic">bKash</div>
                  <button onClick={() => setStep(1)}><X className="text-slate-400" /></button>
               </div>
               
               <div className="p-8 text-white space-y-8">
                  <div className="text-center">
                     <p className="text-white/80 text-sm mb-1">Subscriber ID</p>
                     <p className="text-2xl font-bold">DRIDE-99210-91</p>
                  </div>

                  {step === 2 && (
                    <form onSubmit={handleBKashStep} className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Enter your bKash Mobile Number</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 017XXXXXXXX"
                          className="w-full bg-[#fa6991] border-none rounded-xl p-4 text-white placeholder-white/60 text-lg font-bold outline-none ring-2 ring-white/20 focus:ring-white/50 transition-all"
                          value={bkashNum}
                          onChange={e => setBkashNum(e.target.value)}
                          required
                        />
                      </div>
                      <div className="flex gap-4">
                        <button type="button" onClick={() => setStep(1)} className="flex-1 bg-white/10 hover:bg-white/20 py-4 rounded-xl font-bold transition-all">CLOSE</button>
                        <button type="submit" className="flex-1 bg-white text-[#e2136e] py-4 rounded-xl font-bold shadow-lg transition-all hover:bg-slate-50 active:scale-95">PROCEED</button>
                      </div>
                    </form>
                  )}

                  {step === 3 && (
                    <form onSubmit={handleBKashStep} className="space-y-6 animate-in slide-in-from-right-4">
                      <div className="space-y-2 text-center">
                        <label className="text-sm font-medium">Verification Code sent to {bkashNum}</label>
                        <div className="flex justify-center gap-2 mt-4">
                          <input 
                            type="text" 
                            className="bg-white/10 border-2 border-white/20 rounded-xl w-14 h-16 text-center text-3xl font-black focus:border-white outline-none"
                            placeholder="-"
                            maxLength="1"
                            required
                            autoFocus
                          />
                          <input type="text" className="bg-white/10 border-2 border-white/20 rounded-xl w-14 h-16 text-center text-3xl font-black focus:border-white outline-none" placeholder="-" maxLength="1" required />
                          <input type="text" className="bg-white/10 border-2 border-white/20 rounded-xl w-14 h-16 text-center text-3xl font-black focus:border-white outline-none" placeholder="-" maxLength="1" required />
                          <input type="text" className="bg-white/10 border-2 border-white/20 rounded-xl w-14 h-16 text-center text-3xl font-black focus:border-white outline-none" placeholder="-" maxLength="1" required />
                        </div>
                        <button type="button" className="text-[10px] underline mt-4 opacity-70 hover:opacity-100">Resend Code</button>
                      </div>
                      <button type="submit" className="w-full bg-white text-[#e2136e] py-4 rounded-xl font-bold shadow-lg transition-all hover:bg-slate-50 active:scale-95 text-lg">CONFIRM</button>
                    </form>
                  )}

                  {step === 4 && (
                    <form onSubmit={handleBKashStep} className="space-y-6 animate-in slide-in-from-right-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Enter bKash PIN</label>
                        <input 
                          type="password" 
                          placeholder="XXXXX"
                          className="w-full bg-[#fa6991] border-none rounded-xl p-4 text-white placeholder-white/60 text-2xl tracking-[1em] font-black outline-none ring-2 ring-white/20 focus:ring-white/50 transition-all text-center"
                          value={pin}
                          onChange={e => setPin(e.target.value)}
                          required
                          maxLength="5"
                        />
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-white/70 px-4">
                        <Lock className="w-3 h-3" />
                        <span>Your PIN is never shared with the merchant.</span>
                      </div>
                      <button type="submit" className="w-full bg-white text-[#e2136e] py-4 rounded-xl font-bold shadow-lg transition-all hover:bg-slate-50 active:scale-95 text-lg">SUBMIT</button>
                    </form>
                  )}
               </div>
               
               <div className="bg-white p-4 flex justify-center items-center gap-4">
                  <div className="bg-slate-100 px-3 py-1 rounded text-[10px] font-bold text-slate-500">16247</div>
                  <div className="text-[10px] text-slate-400 font-medium">bKash Customer Care</div>
               </div>
            </div>
          )}

          <div className="pt-8 border-t border-slate-100 flex items-center gap-6 text-slate-400">
             <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-xs font-medium">SSL Encrypted</span>
             </div>
             <div className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                <span className="text-xs font-medium">Secured by Gateway</span>
             </div>
          </div>
        </div>

        {/* Right Col: Order Summary */}
        <div className="lg:col-span-2 sticky top-6">
           <Card className="bg-slate-50 border-none">
              <h3 className="text-lg font-bold text-slate-900 mb-6 pb-4 border-b border-slate-200">Order Summary</h3>
              
              <div className="space-y-4 mb-8">
                 <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Route</span>
                    <span className="font-bold text-slate-900">{ride.origin} → {ride.destination}</span>
                 </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Subscription Type</span>
                    <span className="font-medium text-slate-900">Monthly Plan</span>
                 </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Seats</span>
                    <span className="font-medium text-slate-900">1 Seat</span>
                 </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Start Date</span>
                    <span className="font-medium text-slate-900">Oct 12, 2023</span>
                 </div>
              </div>

              <div className="space-y-2 pt-6 border-t border-slate-200">
                 <div className="flex justify-between">
                    <span className="text-slate-600">Subtotal</span>
                    <span className="font-bold">৳{ride.price}</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-slate-600">Service Fee</span>
                    <span className="font-bold">৳50</span>
                 </div>
                 <div className="flex justify-between pt-4 mt-2 border-t border-slate-200">
                    <span className="text-lg font-black text-slate-900 uppercase">Total</span>
                    <span className="text-2xl font-black text-indigo-600">৳{ride.price + 50}</span>
                 </div>
              </div>
           </Card>

           <div className="mt-6 p-4 rounded-2xl bg-indigo-50 border border-indigo-100 flex gap-3">
              <div className="text-indigo-600 shrink-0"><Lock className="w-5 h-5" /></div>
              <p className="text-[10px] text-indigo-800 leading-relaxed font-medium">
                 Your security is our priority. We use industry-standard encryption to protect your data. Payment is processed through authorized secure gateways only.
              </p>
           </div>
        </div>

      </div>
    </div>
  );
};
