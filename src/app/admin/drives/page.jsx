'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AdminDrivesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null); // Track which drive is being edited

  const [drives, setDrives] = useState([
    { id: 1, company: 'TechCorp Solutions', role: 'Software Engineer', date: '2026-10-24', ctc: '8 LPA', status: 'Active' },
    { id: 2, company: 'InnovateX', role: 'Data Analyst', date: '2026-10-26', ctc: '10 LPA', status: 'Upcoming' },
    { id: 3, company: 'CloudNet Systems', role: 'DevOps Engineer', date: '2026-10-20', ctc: '12 LPA', status: 'Completed' },
  ]);

  const [formData, setFormData] = useState({
    company: '',
    role: '',
    date: '',
    ctc: '',
    status: 'Upcoming'
  });

  // Handle Input Changes
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Close Modal and Reset Form
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ company: '', role: '', date: '', ctc: '', status: 'Upcoming' });
  };

  // Open Modal for Edit
  const handleEdit = (drive) => {
    setFormData({
      company: drive.company,
      role: drive.role,
      date: drive.date,
      ctc: drive.ctc,
      status: drive.status
    });
    setEditingId(drive.id);
    setIsModalOpen(true);
  };

  // Delete Drive
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this drive?")) {
      setDrives(drives.filter((drive) => drive.id !== id));
    }
  };

  // Save (Create or Update) Drive
  const handleSaveDrive = (e) => {
    e.preventDefault();
    
    if (editingId) {
      // Update existing drive
      setDrives(drives.map((drive) => 
        drive.id === editingId ? { ...drive, ...formData } : drive
      ));
    } else {
      // Create new drive
      const newDrive = {
        id: Date.now(), // Using timestamp for unique ID
        ...formData
      };
      setDrives([newDrive, ...drives]);
    }
    
    closeModal();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Manage Placement Drives</h1>
            <p className="text-gray-500 mt-1">Create and monitor all campus recruitment events.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            + Create New Drive
          </button>
        </div>

        {/* Drives Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CTC</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Drive Date</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {drives.length > 0 ? (
                  drives.map((drive) => (
                    <tr key={drive.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{drive.company}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{drive.role}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{drive.ctc}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{drive.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                          ${drive.status === 'Active' ? 'bg-green-100 text-green-800' : 
                            drive.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' : 
                            'bg-gray-100 text-gray-800'}`}>
                          {drive.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button 
                          onClick={() => handleEdit(drive)} 
                          className="text-blue-600 hover:text-blue-900 mr-4"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(drive.id)} 
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                      No placement drives found. Click "+ Create New Drive" to add one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Form Modal (Handles both Create and Edit) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-gray-900 bg-opacity-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                {editingId ? 'Edit Drive Details' : 'Create New Drive'}
              </h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleSaveDrive} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Company Name</label>
                <input required type="text" name="company" value={formData.company} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Role / Job Title</label>
                <input required type="text" name="role" value={formData.role} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">CTC Offered</label>
                  <input required type="text" name="ctc" placeholder="e.g. 10 LPA" value={formData.ctc} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Drive Date</label>
                  <input required type="date" name="date" value={formData.date} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select name="status" value={formData.status} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                  <option value="Upcoming">Upcoming</option>
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button type="button" onClick={closeModal} className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
                  Cancel
                </button>
                <button type="submit" className="bg-blue-600 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-blue-700">
                  {editingId ? 'Save Changes' : 'Create Drive'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}