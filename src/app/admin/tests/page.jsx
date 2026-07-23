'use client';

import { useState } from 'react';

export default function AdminTestsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Mock data for tests & coding assessments
  const [tests, setTests] = useState([
    { 
      id: 1, 
      title: 'Full Stack Coding Challenge', 
      type: 'Coding', 
      company: 'TechCorp Solutions', 
      duration: '90 mins', 
      date: '2026-10-22', 
      totalQuestions: 3, 
      status: 'Active' 
    },
    { 
      id: 2, 
      title: 'Aptitude & Technical MCQ Round', 
      type: 'Aptitude & Tech', 
      company: 'InnovateX', 
      duration: '60 mins', 
      date: '2026-10-25', 
      totalQuestions: 45, 
      status: 'Scheduled' 
    },
    { 
      id: 3, 
      title: 'Data Structures & Algorithms Hackathon', 
      type: 'Coding', 
      company: 'NextGen AI', 
      duration: '120 mins', 
      date: '2026-10-15', 
      totalQuestions: 4, 
      status: 'Completed' 
    },
  ]);

  const [formData, setFormData] = useState({
    title: '',
    type: 'Coding',
    company: '',
    duration: '',
    date: '',
    totalQuestions: '',
    status: 'Scheduled'
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ title: '', type: 'Coding', company: '', duration: '', date: '', totalQuestions: '', status: 'Scheduled' });
  };

  const handleEdit = (test) => {
    setFormData({
      title: test.title,
      type: test.type,
      company: test.company,
      duration: test.duration,
      date: test.date,
      totalQuestions: test.totalQuestions,
      status: test.status
    });
    setEditingId(test.id);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this test assessment?")) {
      setTests(tests.filter((test) => test.id !== id));
    }
  };

  const handleSaveTest = (e) => {
    e.preventDefault();
    if (editingId) {
      setTests(tests.map((test) => 
        test.id === editingId ? { ...test, ...formData } : test
      ));
    } else {
      const newTest = { id: Date.now(), ...formData };
      setTests([newTest, ...tests]);
    }
    closeModal();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Coding Tests & Assessments</h1>
            <p className="text-gray-500 mt-1">Schedule and manage online technical rounds and aptitude tests.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            + Create New Test
          </button>
        </div>

        {/* Tests Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assessment Title</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tests.length > 0 ? (
                  tests.map((test) => (
                    <tr key={test.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900">{test.title}</div>
                        <div className="text-xs text-gray-500">{test.totalQuestions} Questions</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                          ${test.type === 'Coding' ? 'bg-indigo-100 text-indigo-800' : 'bg-orange-100 text-orange-800'}`}>
                          {test.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{test.company || 'General Practice'}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{test.duration}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{test.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                          ${test.status === 'Active' ? 'bg-green-100 text-green-800' : 
                            test.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' : 
                            'bg-gray-100 text-gray-800'}`}>
                          {test.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button onClick={() => handleEdit(test)} className="text-blue-600 hover:text-blue-900 mr-4">Edit</button>
                        <button onClick={() => handleDelete(test.id)} className="text-red-600 hover:text-red-900">Delete</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-6 py-8 text-center text-gray-500">
                      No tests scheduled yet. Click "+ Create New Test" to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-gray-900 bg-opacity-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                {editingId ? 'Edit Test Details' : 'Create New Test'}
              </h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleSaveTest} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Test Title</label>
                <input required type="text" name="title" placeholder="e.g. Frontend Coding Assessment" value={formData.title} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Category</label>
                  <select name="type" value={formData.type} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                    <option value="Coding">Coding Challenge</option>
                    <option value="Aptitude & Tech">Aptitude & Technical</option>
                    <option value="Mock Test">Mock Assessment</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Target Company</label>
                  <input type="text" name="company" placeholder="e.g. Microsoft (Optional)" value={formData.company} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Duration</label>
                  <input required type="text" name="duration" placeholder="e.g. 90 mins" value={formData.duration} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Total Questions</label>
                  <input required type="number" name="totalQuestions" placeholder="e.g. 5" value={formData.totalQuestions} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Scheduled Date</label>
                  <input required type="date" name="date" value={formData.date} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <select name="status" value={formData.status} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                    <option value="Scheduled">Scheduled</option>
                    <option value="Active">Active (Live Now)</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button type="button" onClick={closeModal} className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
                  Cancel
                </button>
                <button type="submit" className="bg-blue-600 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-blue-700">
                  {editingId ? 'Save Changes' : 'Create Test'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}