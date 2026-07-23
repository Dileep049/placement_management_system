'use client';

import { useState } from 'react';

export default function AdminMaterialsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Mock data for study materials
  const [materials, setMaterials] = useState([
    { 
      id: 1, 
      title: 'Top 100 DSA Interview Questions', 
      category: 'Data Structures', 
      type: 'PDF', 
      url: '#', 
      dateAdded: '2026-10-10' 
    },
    { 
      id: 2, 
      title: 'Quantitative Aptitude Formula Sheet', 
      category: 'Aptitude', 
      type: 'PDF', 
      url: '#', 
      dateAdded: '2026-10-12' 
    },
    { 
      id: 3, 
      title: 'How to crack Tech HR Interviews', 
      category: 'Interview Prep', 
      type: 'Video Link', 
      url: 'https://youtube.com/...', 
      dateAdded: '2026-10-15' 
    },
    { 
      id: 4, 
      title: 'Resume Templates 2026 (ATS Friendly)', 
      category: 'Resume', 
      type: 'Doc', 
      url: '#', 
      dateAdded: '2026-10-18' 
    },
  ]);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Data Structures',
    type: 'PDF',
    url: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ title: '', category: 'Data Structures', type: 'PDF', url: '' });
  };

  const handleEdit = (material) => {
    setFormData({
      title: material.title,
      category: material.category,
      type: material.type,
      url: material.url
    });
    setEditingId(material.id);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this study material?")) {
      setMaterials(materials.filter((mat) => mat.id !== id));
    }
  };

  const handleSaveMaterial = (e) => {
    e.preventDefault();
    const currentDate = new Date().toISOString().split('T')[0];

    if (editingId) {
      setMaterials(materials.map((mat) => 
        mat.id === editingId ? { ...mat, ...formData } : mat
      ));
    } else {
      const newMaterial = { 
        id: Date.now(), 
        ...formData, 
        dateAdded: currentDate 
      };
      setMaterials([newMaterial, ...materials]);
    }
    closeModal();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Study Materials</h1>
            <p className="text-gray-500 mt-1">Upload and manage preparation resources for students.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            + Upload New Material
          </button>
        </div>

        {/* Materials Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Added</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {materials.length > 0 ? (
                  materials.map((material) => (
                    <tr key={material.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{material.title}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-medium bg-gray-100 text-gray-800 rounded-full">
                          {material.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                          ${material.type === 'PDF' ? 'bg-red-100 text-red-800' : 
                            material.type === 'Video Link' ? 'bg-blue-100 text-blue-800' : 
                            'bg-green-100 text-green-800'}`}>
                          {material.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{material.dateAdded}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button onClick={() => handleEdit(material)} className="text-blue-600 hover:text-blue-900 mr-4">Edit</button>
                        <button onClick={() => handleDelete(material.id)} className="text-red-600 hover:text-red-900">Delete</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                      No study materials found. Click "+ Upload New Material" to add some.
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
                {editingId ? 'Edit Material Details' : 'Upload New Material'}
              </h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleSaveMaterial} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Resource Title</label>
                <input required type="text" name="title" placeholder="e.g. OOPS Concepts Guide" value={formData.title} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Category</label>
                  <select name="category" value={formData.category} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                    <option value="Data Structures">Data Structures</option>
                    <option value="Aptitude">Aptitude</option>
                    <option value="Interview Prep">Interview Prep</option>
                    <option value="Resume">Resume</option>
                    <option value="Core Subjects">Core Subjects</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Resource Type</label>
                  <select name="type" value={formData.type} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                    <option value="PDF">PDF</option>
                    <option value="Doc">Document</option>
                    <option value="Video Link">Video Link</option>
                    <option value="Web Link">Web Link</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">URL / Drive Link</label>
                <input required type="text" name="url" placeholder="https://..." value={formData.url} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                <p className="mt-1 text-xs text-gray-500">Paste the Google Drive link or YouTube URL here.</p>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button type="button" onClick={closeModal} className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
                  Cancel
                </button>
                <button type="submit" className="bg-blue-600 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-blue-700">
                  {editingId ? 'Save Changes' : 'Upload Material'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}