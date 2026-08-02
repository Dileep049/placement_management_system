// src/app/admin/assessments/page.jsx
'use client';

import React, { useState } from 'react';

const INITIAL_TESTS = [
  { id: 'T-001', title: 'TechCorp Aptitude Test', category: 'Aptitude & Logic', duration: 30, questionsCount: 20, status: 'Active' },
  { id: 'T-002', title: 'InnovateX Technical Round 1', category: 'Core Subjects', duration: 45, questionsCount: 30, status: 'Active' }
];

export default function AdminAssessmentsPage() {
  const [tests, setTests] = useState(INITIAL_TESTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [testDetails, setTestDetails] = useState({ title: '', category: '', duration: '', difficulty: 'Medium' });
  const [questions, setQuestions] = useState([]);
  
  // Tab State: 'manual' or 'bulk'
  const [inputMode, setInputMode] = useState('manual');
  const [isUploading, setIsUploading] = useState(false);

  const [currentQ, setCurrentQ] = useState({
    question: '', option1: '', option2: '', option3: '', option4: '', correctAnswer: '1'
  });

  const handleTestChange = (e) => {
    setTestDetails({ ...testDetails, [e.target.name]: e.target.value });
  };

  const handleQuestionChange = (e) => {
    setCurrentQ({ ...currentQ, [e.target.name]: e.target.value });
  };

  // MANUAL ENTRY LOGIC
  const addQuestion = (e) => {
    e.preventDefault();
    if (!currentQ.question || !currentQ.option1 || !currentQ.option2) {
      alert("Please enter the question and at least 2 options.");
      return;
    }
    setQuestions([...questions, { ...currentQ, id: Date.now() }]);
    setCurrentQ({ question: '', option1: '', option2: '', option3: '', option4: '', correctAnswer: '1' });
  };

  // BULK UPLOAD LOGIC (Mock parsing a CSV file)
  const handleBulkUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsUploading(true);
      // Simulate file processing time
      setTimeout(() => {
        // Mock data that would normally come from parsing the uploaded CSV
        const mockParsedQuestions = [
          { id: Date.now() + 1, question: "What is the time complexity of Binary Search?", option1: "O(n)", option2: "O(log n)", option3: "O(n^2)", option4: "O(1)", correctAnswer: "2" },
          { id: Date.now() + 2, question: "Which data structure uses LIFO?", option1: "Queue", option2: "Tree", option3: "Stack", option4: "Graph", correctAnswer: "3" },
          { id: Date.now() + 3, question: "What does HTML stand for?", option1: "Hyper Text Markup Language", option2: "High Text Machine Language", option3: "Hyper Tabular Markup Language", option4: "None", correctAnswer: "1" },
        ];
        
        setQuestions([...questions, ...mockParsedQuestions]);
        setIsUploading(false);
        alert(`Success! ${mockParsedQuestions.length} questions extracted from ${file.name} and added to the test.`);
        e.target.value = null; // Reset input
      }, 1500);
    }
  };

  const saveAssessment = () => {
    if (!testDetails.title || questions.length === 0) {
      alert("Please enter test details and add at least one question.");
      return;
    }
    const newTest = {
      id: `T-00${tests.length + 1}`,
      title: testDetails.title,
      category: testDetails.category,
      duration: testDetails.duration,
      questionsCount: questions.length,
      status: 'Active'
    };
    setTests([newTest, ...tests]);
    setIsModalOpen(false);
    setTestDetails({ title: '', category: '', duration: '', difficulty: 'Medium' });
    setQuestions([]);
    alert('Assessment created successfully! Students can now see this test.');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto text-gray-800 font-sans relative">
      
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Assessments Management</h1>
          <p className="text-gray-500 mt-1">Create online tests using manual entry or Bulk CSV Upload.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg shadow-sm font-bold flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Create New Test
        </button>
      </header>

      {/* Existing Tests Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 font-semibold">
              <th className="px-6 py-4">Test Title</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Duration</th>
              <th className="px-6 py-4">Questions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {tests.map((test) => (
              <tr key={test.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-bold text-gray-900">{test.title}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{test.category}</td>
                <td className="px-6 py-4 text-sm">{test.duration} Mins</td>
                <td className="px-6 py-4"><span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold border border-blue-100">{test.questionsCount} Qs</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CREATE TEST MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 p-4 backdrop-blur-sm">
          <div className="bg-gray-50 rounded-2xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden animate-fade-in-up">
            
            <div className="bg-white px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Create New Assessment</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500 transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Test Settings & Preview */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
                  <h3 className="font-bold text-gray-900 border-b pb-2">Test Details</h3>
                  <input type="text" name="title" value={testDetails.title} onChange={handleTestChange} placeholder="Test Title (e.g. TCS Tech)" className="w-full p-2 border border-gray-300 rounded-md text-sm mb-2" />
                  <input type="text" name="category" value={testDetails.category} onChange={handleTestChange} placeholder="Category" className="w-full p-2 border border-gray-300 rounded-md text-sm mb-2" />
                  <input type="number" name="duration" value={testDetails.duration} onChange={handleTestChange} placeholder="Duration (Mins)" className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                </div>

                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <h3 className="font-bold text-gray-900 border-b pb-2 flex justify-between">
                    Added Questions <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs">{questions.length}</span>
                  </h3>
                  <div className="mt-3 max-h-48 overflow-y-auto space-y-2">
                    {questions.length === 0 ? <p className="text-xs text-gray-400 italic">No questions added yet.</p> : 
                      questions.map((q, i) => (
                        <div key={q.id} className="text-sm bg-gray-50 p-2 rounded border border-gray-100 truncate">
                          <span className="font-bold text-gray-500 mr-2">Q{i + 1}.</span>{q.question}
                        </div>
                      ))
                    }
                  </div>
                </div>
              </div>

              {/* Right Column: Input Methods */}
              <div className="lg:col-span-2 flex flex-col">
                
                {/* Tabs */}
                <div className="flex bg-gray-200 p-1 rounded-lg mb-4 w-max">
                  <button onClick={() => setInputMode('manual')} className={`px-6 py-2 text-sm font-bold rounded-md transition-all ${inputMode === 'manual' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>Manual Entry</button>
                  <button onClick={() => setInputMode('bulk')} className={`px-6 py-2 text-sm font-bold rounded-md transition-all ${inputMode === 'bulk' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>Bulk Upload (CSV)</button>
                </div>

                <div className="bg-white p-6 rounded-xl border border-blue-200 shadow-sm flex-1">
                  
                  {inputMode === 'manual' ? (
                    // MANUAL FORM
                    <form onSubmit={addQuestion}>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Question Text</label>
                      <textarea name="question" value={currentQ.question} onChange={handleQuestionChange} rows="3" placeholder="Type your question..." className="w-full p-3 border border-gray-300 rounded-lg text-sm mb-4"></textarea>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <input type="text" name="option1" value={currentQ.option1} onChange={handleQuestionChange} placeholder="Option 1" className="p-2 border rounded-md text-sm" required />
                        <input type="text" name="option2" value={currentQ.option2} onChange={handleQuestionChange} placeholder="Option 2" className="p-2 border rounded-md text-sm" required />
                        <input type="text" name="option3" value={currentQ.option3} onChange={handleQuestionChange} placeholder="Option 3" className="p-2 border rounded-md text-sm" />
                        <input type="text" name="option4" value={currentQ.option4} onChange={handleQuestionChange} placeholder="Option 4" className="p-2 border rounded-md text-sm" />
                      </div>
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg mb-4">
                        <span className="text-sm font-bold text-blue-900">Correct Answer</span>
                        <select name="correctAnswer" value={currentQ.correctAnswer} onChange={handleQuestionChange} className="p-1.5 border rounded-md text-sm font-bold text-blue-800">
                          <option value="1">Option 1</option><option value="2">Option 2</option><option value="3">Option 3</option><option value="4">Option 4</option>
                        </select>
                      </div>
                      <button type="submit" className="w-full py-2 bg-gray-900 hover:bg-black text-white rounded-lg font-bold">+ Add Question</button>
                    </form>
                  ) : (
                    // BULK UPLOAD
                    <div className="flex flex-col items-center justify-center h-full border-2 border-dashed border-gray-300 rounded-xl p-8 text-center bg-gray-50">
                      <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">Upload CSV / Excel File</h3>
                      <p className="text-sm text-gray-500 mb-6">Upload a file containing multiple questions to auto-generate the test.</p>
                      
                      <div className="relative">
                        <input type="file" accept=".csv, .xlsx" onChange={handleBulkUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" disabled={isUploading} />
                        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-sm pointer-events-none flex items-center gap-2">
                          {isUploading ? 'Extracting Questions...' : 'Browse File'}
                        </button>
                      </div>
                      
                      <a href="#" className="text-xs text-blue-600 hover:underline mt-6 font-medium">Download CSV Template Format</a>
                    </div>
                  )}

                </div>
              </div>

            </div>

            <div className="bg-white px-6 py-4 border-t border-gray-200 flex justify-end gap-4">
              <button onClick={saveAssessment} className="px-8 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold shadow-md">
                Publish Assessment
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}