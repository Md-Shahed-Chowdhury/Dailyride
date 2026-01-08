import React from 'react';
import { NOTIFICATIONS, DRIVER_NOTIFICATIONS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Bell, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { Badge } from '../components/Badge';

export const Notifications = () => {
  const { user } = useAuth();
  const notifications = user?.role === 'driver' ? DRIVER_NOTIFICATIONS : NOTIFICATIONS;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
          <p className="text-slate-500">Stay updated with your latest {user?.role === 'driver' ? 'driver' : 'ride'} activities.</p>
        </div>
        <button className="text-indigo-600 text-sm font-semibold hover:text-indigo-700">Mark all as read</button>
      </div>

      <div className="space-y-4">
        {notifications.length > 0 ? (
          notifications.map((n) => (
            <Card key={n.id} className={`flex gap-4 ${n.read ? 'opacity-80' : 'border-l-4 border-l-indigo-600 ring-2 ring-indigo-50/50'}`}>
              <div className="mt-1">
                {n.type === 'eta' && <div className="p-2 bg-blue-100/50 text-blue-600 rounded-lg"><Info className="w-5 h-5" /></div>}
                {n.type === 'subscriber' && <div className="p-2 bg-indigo-100/50 text-indigo-600 rounded-lg"><CheckCircle className="w-5 h-5" /></div>}
                {n.type === 'payment' && <div className="p-2 bg-emerald-100/50 text-emerald-600 rounded-lg"><Badge variant="success">$</Badge></div>}
                {n.type === 'system' && <div className="p-2 bg-slate-100 text-slate-600 rounded-lg"><Bell className="w-5 h-5" /></div>}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-bold text-slate-900">{n.message}</p>
                  {!n.read && <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>}
                </div>
                <p className="text-xs text-slate-500">{n.time}</p>
              </div>
            </Card>
          ))
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <Bell className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 font-medium">No new notifications</p>
          </div>
        )}
      </div>
    </div>
  );
};
