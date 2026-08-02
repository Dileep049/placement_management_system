// src/app/student/schedule/page.jsx
'use client';

import React, { useState } from 'react';

// Mock data for student's schedule
const SCHEDULE_EVENTS = [
  { id: 1, title: 'TechCorp Solutions - Technical Interview', type: 'Interview', date: 'Jul 26, 2026', time: '10:00 AM - 11:00 AM', location: 'Virtual (Zoom)', status: 'Upcoming' },
  { id: 2, title: 'InnovateX - Aptitude Test', type: 'Test', date: 'Jul 28, 2026', time: '02:00 PM - 03:30 PM', location: 'Computer Lab 3, Main Block', status: 'Upcoming' },
  { id: 3, title: 'Pre-Placement Talk: CloudNet Systems', type: 'Drive', date: 'Aug 02, 2026', time: '11:00 AM - 01:00 PM', location: 'Main Auditorium', status: 'Upcoming' },
  { id: 4, title: 'Mock Interview with Alumni', type: 'Interview', date: 'Jul 20, 2026', time: '04:00 PM - 05:00 PM', location: 'Virtual (Google Meet)', status: 'Completed' },
  { id: 5, title: 'Resume Building Workshop', type: 'Workshop', date: 'Jul 15, 2026', time: '10:00 AM - 12:00 PM', location: 'Seminar Hall B', status: 'Completed' },
];

export default function StudentSchedulePage() {
  const [filter, setFilter] = useState('Upcoming');

  const filteredEvents = SCHEDULE_EVENTS.filter(event => {
    if (filter === 'All') return true;
    return event.status === filter;
  });

  const upcomingCount = SCHEDULE_EVENTS.filter(e => e.status === 'Upcoming').length;

  return (
    <div className="p-6 max-w-6xl mx-auto text-gray-800 font-sans">
      
      {/* Header */}
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Schedule</h1>
          <p className="text-gray-500 mt-1">Track your upcoming interviews, tests, and placement events.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-sm transition-colors font-medium flex items-center gap-2 text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          Sync with Calendar
        </button>
      </header>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl shadow-sm text-white">
          <p className="text-blue-100 font-medium text-sm">Upcoming Events</p>
          <p className="text-3xl font-bold mt-1">{upcomingCount}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-gray-500 font-medium text-sm">Next Event</p>
            <p className="text-lg font-bold text-gray-900 mt-1">TechCorp Interview</p>
            <p className="text-sm text-gray-500">Jul 26, 10:00 AM</p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-2 mb-6 border-b border-gray-200 pb-4 overflow-x-auto hide-scrollbar">
        {['Upcoming', 'Completed', 'All'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap ${
              filter === tab 
                ? 'bg-gray-900 text-white' 
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {tab} Events
          </button>
        ))}
      </div>

      {/* Schedule Timeline / List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {filteredEvents.length > 0 ? (
          <ul className="divide-y divide-gray-100">
            {filteredEvents.map((event) => (
              <li key={event.id} className="p-6 hover:bg-gray-50 transition-colors flex flex-col md:flex-row gap-6">
                
                {/* Date & Time Block */}
                <div className="md:w-48 shrink-0 flex flex-col justify-center">
                  <p className="text-lg font-bold text-blue-600">{event.date.split(',')[0]}</p>
                  <p className="text-sm text-gray-500 font-medium mt-1">{event.time}</p>
                </div>

                {/* Event Details */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                      event.type === 'Interview' ? 'bg-purple-100 text-purple-800' :
                      event.type === 'Test' ? 'bg-orange-100 text-orange-800' :
                      event.type === 'Drive' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {event.type}
                    </span>
                    {event.status === 'Completed' && (
                      <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                        Completed
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-1.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    {event.location}
                  </div>
                </div>

                {/* Actions */}
                <div className="md:w-32 flex items-center md:justify-end">
                  {event.status === 'Upcoming' && (
                    <button className="text-sm font-medium text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg transition-colors w-full md:w-auto text-center">
                      Details
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-12 text-center">
            <svg className="mx-auto h-12 w-12 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            <h3 className="text-lg font-medium text-gray-900">No events found</h3>
            <p className="text-gray-500 mt-1">You don't have any {filter.toLowerCase()} events in your schedule.</p>
          </div>
        )}
      </div>

    </div>
  );
}