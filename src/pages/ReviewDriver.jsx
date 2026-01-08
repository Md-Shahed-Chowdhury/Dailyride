import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { USERS, RIDES } from '../data/mockData';
import { Star, MessageSquare, ShieldCheck, ThumbsUp } from 'lucide-react';
import clsx from 'clsx';

export const ReviewDriver = () => {
  const { id } = useParams(); // rideId
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  
  const ride = RIDES.find(r => r.id === id) || RIDES[0];
  const driver = USERS.find(u => u.id === ride.driverId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) return alert('Please select a rating');
    alert('Thank you for your feedback! Your review helps the community.');
    navigate('/my-rides');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Card className="text-center p-8 bg-white border-none shadow-xl">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Rate Your Driver</h1>
        <p className="text-slate-500 mb-8">How was your commute with {driver.name}?</p>

        <div className="relative inline-block mx-auto mb-6">
          <img src={driver.avatar} alt={driver.name} className="w-24 h-24 rounded-full object-cover border-4 border-slate-50 ring-2 ring-indigo-100" />
          {driver.isVerified && <div className="absolute bottom-1 right-1 bg-emerald-500 text-white p-1 rounded-full"><ShieldCheck className="w-4 h-4" /></div>}
        </div>

        <div className="mb-10">
          <div className="flex justify-center gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                className="focus:outline-none transition-transform hover:scale-110 active:scale-95"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
              >
                <Star 
                  className={clsx(
                    "w-12 h-12 transition-colors",
                    (hover || rating) >= star ? "fill-amber-400 text-amber-400" : "text-slate-200"
                  )} 
                />
              </button>
            ))}
          </div>
          <p className="text-sm font-medium text-slate-700">
            {rating === 5 ? 'Excellent!' : rating === 4 ? 'Great' : rating === 3 ? 'Good' : rating === 2 ? 'Fair' : rating === 1 ? 'Poor' : 'Select a rating'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Write a review</label>
            <textarea 
              className="w-full rounded-xl border-slate-200 border p-4 min-h-[120px] focus:ring-2 focus:ring-indigo-500 outline-none resize-none bg-slate-50 transition-all focus:bg-white"
              placeholder="What did you like about the ride? Was the driver on time?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <Button type="button" variant="outline" size="lg" onClick={() => navigate(-1)}>Cancel</Button>
             <Button type="submit" size="lg">Submit Review</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
