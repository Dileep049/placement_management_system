// src/app/student/notifications/page.jsx
'use client';

import React, { useState } from 'react';

// Mock data for student notifications
const MOCK_NOTIFICATIONS = [
  { 
    id: 1, 
    type: 'Drive', 
    title: 'New Placement Drive: TechCorp Solutions', 
    message: 'TechCorp is hiring Software Engineers. Apply before July 28th.', 
    date: '2 hours ago', 
    isRead: false 
  },
  { 
    id: 2, 
    type: 'Resume', 
    title: 'Resume Approved', 
    message: 'Your recently uploaded resume has been approved by the Placement Cell.', 
    date: '1 day ago', 
    isRead: false 
  },
  { 
    id: 3, 
    type: 'Assessment', 
    title: 'Upcoming Aptitude Test', 
    message: 'Reminder: InnovateX aptitude test is scheduled for tomorrow at 2:00 PM.', 
    date: '1 day ago', 
    isRead: true 
  },
  { 
    id: 4, 
    type: 'System', 
    title: 'Profile Update Required', 
    message: 'Please update your 6th-semester CGPA in your profile section.', 
    date: '3 days ago', 
    isRead: true 
  },
  { 
    id: 5, 
    type: 'Drive', 
    title: 'Application Shortlisted', 
    message: 'Congratulations! You have been shortlisted for the CloudNet Systems interview.', 
    date: '1 week ago', 
    isRead: true 
  },
];

export default function StudentNotificationsPage() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [filter, setFilter] = useState('All');

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'Unread') return !n.isRead;
    return true;
  });

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    ));
  };

  const getIconForType = (type) => {
    switch (type) {
      case 'Drive':
        return <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-lg shadow-sm">🚀</div>;
      case 'Resume':
        return <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-lg shadow-sm">📄</div>;
      case 'Assessment':
        return <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-lg shadow-sm">📝</div>;
      case 'System':
        return <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-lg shadow-sm">⚙️</div>;
      default:
        return <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-lg shadow-sm">🔔</div>;
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto text-gray-800 font-sans">
      
      {/* Header */}
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            Notifications
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                {unreadCount} New
              </span>
            )}
          </h1>
          <p className="text-gray-500 mt-1">Stay updated on placement drives and announcements.</p>
        </div>
        
        {unreadCount > 0 && (
          <button 
            onClick={markAllAsRead}
            className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            Mark all as read
          </button>
        )}
      </header>

      {/* Filter Tabs */}
      <div className="flex gap-4 border-b border-gray-200 mb-6 pb-2">
        {['All', 'Unread'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              filter === tab 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {filteredNotifications.length > 0 ? (
          <ul className="divide-y divide-gray-100">
            {filteredNotifications.map((notification) => (
              <li 
                key={notification.id} 
                className={`p-5 transition-colors flex gap-4 hover:bg-gray-50 ${
                  !notification.isRead ? 'bg-blue-50/30' : 'bg-white'
                }`}
                onClick={() => markAsRead(notification.id)}
              >
                
                {/* Icon */}
                <div className="shrink-0 mt-1">
                  {getIconForType(notification.type)}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-1">
                    <h3 className={`text-base font-semibold ${!notification.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                      {notification.title}
                    </h3>
                    <span className="text-xs font-medium text-gray-500 whitespace-nowrap">
                      {notification.date}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {notification.message}
                  </p>
                  
                  {/* Action Button for specific types */}
                  {notification.type === 'Drive' && !notification.isRead && (
                    <button className="mt-3 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 px-4 py-1.5 rounded-lg shadow-sm transition-colors">
                      View Details
                    </button>
                  )}
                  {notification.type === 'System' && !notification.isRead && (
                    <button className="mt-3 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 px-4 py-1.5 rounded-lg border border-blue-100 transition-colors">
                      Go to Profile
                    </button>
                  )}
                </div>

                {/* Unread Dot Indicator */}
                {!notification.isRead && (
                  <div className="shrink-0 flex items-center justify-center w-6">
                    <div className="w-2.5 h-2.5 bg-blue-600 rounded-full shadow-sm"></div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-12 text-center">
            <div className="mx-auto w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <svg className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900">You're all caught up!</h3>
            <p className="text-gray-500 mt-1 text-sm">No {filter.toLowerCase()} notifications at the moment.</p>
          </div>
        )}
      </div>

    </div>
  );
}