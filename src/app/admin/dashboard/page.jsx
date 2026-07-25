'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeDrives: 8,
    partnerCompanies: 24,
    placedStudents: 142,
  });
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const res = await fetch('/api/admin/students');
        if (res.ok) {
          const data = await res.json();
          if (data.students) {
            setStudents(data.students.slice(0, 5)); // show latest 5
            setStats((prev) => ({ ...prev, totalStudents: data.students.length }));
          }
        }
      } catch (err) {
        console.error('Failed to fetch dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-8">
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-slate-900 border border-blue-500/20 p-8 rounded-3xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Admin Overview</h1>
          <p className="text-slate-300 text-sm mt-2 max-w-xl">
            Welcome to the Placement Cell Administration Portal. Monitor student registrations, manage drive applications, and track campus placement statistics.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-4 relative z-10">
          <Link
            href="/admin/students/add"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/30 transition flex items-center gap-2"
          >
            <span>➕</span> Add New Student
          </Link>
          <Link
            href="/admin/placement-drives"
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold border border-slate-700 transition flex items-center gap-2"
          >
            <span>🚀</span> Create Placement Drive
          </Link>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-sm font-medium">Total Registered Students</span>
            <span className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">🎓</span>
          </div>
          <p className="text-3xl font-bold text-white mt-4">{loading ? '...' : stats.totalStudents}</p>
          <p className="text-xs text-emerald-400 mt-2">↑ Active accounts</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-sm font-medium">Ongoing Drives</span>
            <span className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">🚀</span>
          </div>
          <p className="text-3xl font-bold text-white mt-4">{stats.activeDrives}</p>
          <p className="text-xs text-indigo-400 mt-2">Active recruitment process</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-sm font-medium">Partner Companies</span>
            <span className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">🏢</span>
          </div>
          <p className="text-3xl font-bold text-white mt-4">{stats.partnerCompanies}</p>
          <p className="text-xs text-purple-400 mt-2">Tier-1 & MNC recruiters</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-sm font-medium">Placed Candidates</span>
            <span className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">🏆</span>
          </div>
          <p className="text-3xl font-bold text-white mt-4">{stats.placedStudents}</p>
          <p className="text-xs text-emerald-400 mt-2">Placed this academic year</p>
        </div>
      </div>

      {/* Recent Registered Students Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white">Recently Enrolled Students</h2>
            <p className="text-slate-400 text-xs mt-0.5">Students added by administrator</p>
          </div>
          <Link href="/admin/students" className="text-sm font-medium text-blue-400 hover:underline">
            View All Students →
          </Link>
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-500">Loading student directory...</div>
        ) : students.length === 0 ? (
          <div className="py-12 text-center text-slate-400">
            <p>No students registered yet.</p>
            <Link href="/admin/students/add" className="inline-block mt-3 text-sm text-blue-400 hover:underline">
              Add your first student account
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-800/60 text-slate-400 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-4 py-3 rounded-l-xl">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Roll No</th>
                  <th className="px-4 py-3">Branch</th>
                  <th className="px-4 py-3 rounded-r-xl">Joined Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {students.map((student) => (
                  <tr key={student._id} className="hover:bg-slate-800/40 transition">
                    <td className="px-4 py-3.5 font-medium text-white">{student.name}</td>
                    <td className="px-4 py-3.5 text-slate-400">{student.email}</td>
                    <td className="px-4 py-3.5 font-mono text-xs">{student.rollNo || 'N/A'}</td>
                    <td className="px-4 py-3.5">{student.branch || 'CSE'}</td>
                    <td className="px-4 py-3.5 text-slate-400 text-xs">
                      {new Date(student.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}