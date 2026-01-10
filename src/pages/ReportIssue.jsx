import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { RIDES, USERS } from '../data/mockData';
import { AlertCircle, Camera, CheckCircle2, ChevronLeft, ShieldAlert } from 'lucide-react';

export const ReportIssue = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  
  const ride = RIDES.find(r => r.id === id) || RIDES[0];

  const reasons = [
    'Driver behavior',
    'Vehicle condition',
    'Route deviation',
    'Unexpected delays',
    'Safety concern',
    'Pricing issue',
    'Other'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  if (step === 2) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Report Submitted</h1>
        <p className="text-slate-500 mb-8">We've received your report for ride {ride.id}. Our safety and support team will investigate and get back to you within 24 hours.</p>
        <Button onClick={() => navigate('/my-rides')} size="lg">Back to My Rides</Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors mb-6 font-medium">
        <ChevronLeft className="w-4 h-4" /> Back
      </button>

      <div className="flex items-center gap-4 mb-8">
        <div className="bg-red-100 p-3 rounded-2xl text-red-600">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Report an Issue</h1>
          <p className="text-slate-500 text-sm">Help us keep NittoJatra safe and reliable.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">What went wrong?</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {reasons.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setReason(r)}
                    className={`text-left px-4 py-3 rounded-xl border-2 transition-all text-sm font-medium ${
                      reason === r 
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                        : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-200'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Details of the issue</label>
              <textarea
                required
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none min-h-[150px] bg-slate-50 transition-colors focus:bg-white"
                placeholder="Please describe exactly what happened..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">Attach evidence (Optional)</label>
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-slate-400 hover:border-indigo-300 hover:text-indigo-400 cursor-pointer transition-all bg-slate-50">
                <Camera className="w-10 h-10 mb-2 opacity-40" />
                <span className="text-sm font-medium">Upload photo or screenshot</span>
                <span className="text-[10px] mt-1">PNG, JPG up to 5MB</span>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex gap-4">
          <Button type="button" variant="outline" className="flex-1" onClick={() => navigate(-1)}>Cancel</Button>
          <Button type="submit" className="flex-1 bg-red-600 hover:bg-red-700">Submit Report</Button>
        </div>

        <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-800 leading-relaxed">
            If this is a life-threatening emergency, please use the <strong>SOS button</strong> on the ride tracking page or contact local authorities immediately.
          </p>
        </div>
      </form>
    </div>
  );
};
