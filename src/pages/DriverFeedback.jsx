import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Star, MessageSquare, ThumbsUp } from 'lucide-react';
import { USERS } from '../data/mockData';

export const DriverFeedback = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  
  const feedbacks = [
    { id: 1, user: 'Sarah Khan', rating: 5, text: 'Very punctual and drive safely. Highly recommended!', date: '2 days ago' },
    { id: 2, user: 'Anika Tabassum', rating: 4, text: 'Good behavior but was 5 mins late once.', date: '1 week ago' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Ratings & Feedback</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Give Feedback */}
        <div className="md:col-span-2 space-y-6">
           <Card>
              <h2 className="text-lg font-semibold text-slate-800 mb-4">Rate your last rider</h2>
              <div className="flex items-center gap-4 mb-6">
                 <img src="https://i.pravatar.cc/150?u=u1" alt="Rider" className="w-12 h-12 rounded-full" />
                 <div>
                    <p className="font-medium text-slate-900">Sarah Khan</p>
                    <p className="text-xs text-slate-500">Ride on Oct 07, 08:30 AM</p>
                 </div>
              </div>

              <div className="mb-6">
                 <p className="text-sm font-medium text-slate-700 mb-2">How was your experience?</p>
                 <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                       <button
                          key={star}
                          className="focus:outline-none"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHover(star)}
                          onMouseLeave={() => setHover(0)}
                       >
                          <Star 
                             className={clsx(
                                "w-8 h-8 transition-colors",
                                (hover || rating) >= star ? "fill-amber-400 text-amber-400" : "text-slate-300"
                             )} 
                          />
                       </button>
                    ))}
                 </div>
              </div>

              <div className="mb-6">
                 <label className="block text-sm font-medium text-slate-700 mb-2">Add a comment (optional)</label>
                 <textarea 
                    className="w-full rounded-lg border-slate-300 border p-3 min-h-[100px] focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="Describe your experience..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                 ></textarea>
              </div>

              <Button fullWidth onClick={() => alert('Feedback submitted!')}>Submit Feedback</Button>
           </Card>

           <section>
              <h2 className="text-lg font-semibold text-slate-800 mb-4">Recent Feedback for You</h2>
              <div className="space-y-4">
                 {feedbacks.map(f => (
                    <Card key={f.id} className="bg-slate-50/50">
                       <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                             <span className="font-medium text-slate-900">{f.user}</span>
                             <div className="flex text-amber-400 scale-75 origin-left">
                                {[...Array(5)].map((_, i) => <Star key={i} className={clsx("w-4 h-4", i < f.rating ? "fill-current" : "text-slate-200")} />)}
                             </div>
                          </div>
                          <span className="text-xs text-slate-400">{f.date}</span>
                       </div>
                       <p className="text-sm text-slate-600 italic">"{f.text}"</p>
                    </Card>
                 ))}
              </div>
           </section>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
           <Card className="text-center">
              <div className="text-4xl font-bold text-slate-900 mb-1">4.9</div>
              <div className="flex justify-center text-amber-400 mb-2">
                 {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-sm text-slate-500">Lifetime Rating</p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-6">
                 <div>
                    <div className="text-xl font-bold text-slate-800">124</div>
                    <div className="text-xs text-slate-500">Rides</div>
                 </div>
                 <div>
                    <div className="text-xl font-bold text-slate-800">98%</div>
                    <div className="text-xs text-slate-500">Punctual</div>
                 </div>
              </div>
           </Card>

           <Card className="bg-indigo-600 text-white border-none">
              <div className="flex gap-3">
                 <ThumbsUp className="w-5 h-5 flex-shrink-0" />
                 <div>
                    <h4 className="font-semibold text-sm">Top Rated Driver</h4>
                    <p className="text-indigo-100 text-xs mt-1">You are in the top 5% of drivers this month. Keep it up!</p>
                 </div>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
};

// Simple utility for classes since I can't import clsx easily in this mental context without being sure
function clsx(...classes) {
  return classes.filter(Boolean).join(' ');
}
