'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AdminStudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    try {
      const res = await fetch('/api/admin/students');
      if (res.ok) {
        const data = await res.json();
        setStudents(data.students || []);
      }
    } catch (err) {
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  }

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.rollNo && s.rollNo.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Student Management</h1>
          <p className="text-slate-400 text-sm mt-0.5">
            Manage student accounts and view registered candidates
          </p>
        </div>

        <Link
          href="/admin/students/add"
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/30 transition flex items-center gap-2"
        >
          <span>➕</span> Add Student
        </Link>
      </div>

      {/* Search Input */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <input
          type="text"
          placeholder="Search by student name, email, or roll number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />
      </div>

      {/* Students Directory */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6">
        {loading ? (
          <div className="py-12 text-center text-slate-500">Loading student directory...</div>
        ) : filteredStudents.length === 0 ? (
          <div className="py-12 text-center text-slate-400">
            <p className="text-base font-medium text-slate-300">No students found</p>
            <p className="text-sm text-slate-500 mt-1">
              {searchTerm ? 'Try adjusting your search query' : 'Click "Add Student" above to enroll candidates.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-800/80 text-slate-400 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-4 py-3.5 rounded-l-xl">Student Name</th>
                  <th className="px-4 py-3.5">Email</th>
                  <th className="px-4 py-3.5">Roll Number</th>
                  <th className="px-4 py-3.5">Branch</th>
                  <th className="px-4 py-3.5">CGPA</th>
                  <th className="px-4 py-3.5 rounded-r-xl">Registered On</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {filteredStudents.map((s) => (
                  <tr key={s._id} className="hover:bg-slate-800/40 transition">
                    <td className="px-4 py-4 font-semibold text-white flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center text-xs font-bold">
                        {s.name.charAt(0).toUpperCase()}
                      </div>
                      {s.name}
                    </td>
                    <td className="px-4 py-4 text-slate-300">{s.email}</td>
                    <td className="px-4 py-4 font-mono text-xs text-slate-400">{s.rollNo || 'N/A'}</td>
                    <td className="px-4 py-4 text-slate-300">{s.branch || 'Computer Science'}</td>
                    <td className="px-4 py-4 text-emerald-400 font-medium">{s.cgpa || '8.5'}</td>
                    <td className="px-4 py-4 text-slate-400 text-xs">
                      {new Date(s.createdAt).toLocaleDateString()}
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