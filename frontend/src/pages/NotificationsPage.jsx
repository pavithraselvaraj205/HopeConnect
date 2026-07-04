import React, { useContext } from 'react';
import { NotificationContext } from '../context/NotificationContext';
import { Bell, Check, CheckSquare } from 'lucide-react';

const NotificationsPage = () => {
  const { notifications, markAsRead, markAllAsRead } = useContext(NotificationContext) || { notifications: [], markAsRead: () => {}, markAllAsRead: () => {} };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center space-x-2">
          <Bell className="h-6 w-6 text-primary-600" />
          <h2 className="text-xl font-bold text-slate-900">Notifications Log</h2>
        </div>
        
        {notifications.some(n => !n.read) && (
          <button
            onClick={markAllAsRead}
            className="inline-flex items-center space-x-1.5 text-sm font-semibold text-primary-600 hover:text-primary-500"
          >
            <CheckSquare className="h-4 w-4" />
            <span>Mark all as read</span>
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <Bell className="h-10 w-10 text-slate-300 mx-auto" />
          <p className="text-slate-500 text-sm mt-3">You have no new notifications.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100 shadow-sm">
          {notifications.map(n => (
            <div key={n.id} className={`p-5 flex items-center justify-between transition-colors ${!n.read ? 'bg-primary-50/20' : ''}`}>
              <div className="flex items-start space-x-3">
                <div className={`mt-0.5 rounded-full p-1.5 ${!n.read ? 'bg-primary-100 text-primary-600' : 'bg-slate-100 text-slate-400'}`}>
                  <Bell className="h-4 w-4" />
                </div>
                <div>
                  <p className={`text-sm ${!n.read ? 'font-semibold text-slate-900' : 'text-slate-600'}`}>{n.message}</p>
                  <p className="text-xs text-slate-400 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
              </div>
              
              {!n.read && (
                <button
                  onClick={() => markAsRead(n.id)}
                  title="Mark as read"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-primary-600"
                >
                  <Check className="h-5 w-5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
