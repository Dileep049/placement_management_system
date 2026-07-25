// src/app/student/tests/page.jsx
'use client';

import React, { useState, useEffect } from 'react';

// Mock data matching the admin's uploaded challenges
const INITIAL_ASSESSMENTS = [
  { id: 'T-001', title: 'TechCorp Aptitude Test', category: 'Aptitude & Logic', difficulty: 'Medium', duration: 30, status: 'Pending', score: null },
  { id: 'T-002', title: 'InnovateX Technical Round 1', category: 'Core Subjects', difficulty: 'Hard', duration: 45, status: 'Pending', score: null },
  { id: 'T-003', title: 'CloudNet Systems Pre-Screening', category: 'Verbal & Quant', difficulty: 'Easy', duration: 30, status: 'Completed', score: '92/100' },
];

// Mock Questions for the Test
const MOCK_QUESTIONS = [
  {
    id: 1,
    question: "If a train traveling at 60 km/h crosses a 200m long bridge in 24 seconds, what is the length of the train?",
    options: ["150 m", "200 m", "250 m", "300 m"]
  },
  {
    id: 2,
    question: "Which of the following is NOT a fundamental data type in C++?",
    options: ["int", "float", "string", "double"]
  },
  {
    id: 3,
    question: "What is the time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"]
  }
];

export default function StudentTestsPage() {
  const [filter, setFilter] = useState('All');
  const [assessments, setAssessments] = useState(INITIAL_ASSESSMENTS);
  
  // Test Environment States
  const [activeTest, setActiveTest] = useState(null); 
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [testCompleted, setTestCompleted] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  // Timer Effect
  useEffect(() => {
    let timer;
    if (activeTest && !testCompleted && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && activeTest && !testCompleted) {
      handleSubmitTest(); // Auto submit when time is up
    }
    return () => clearInterval(timer);
  }, [activeTest, timeLeft, testCompleted]);

  // Format Time (MM:SS)
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const pendingCount = assessments.filter(a => a.status === 'Pending').length;
  const completedCount = assessments.filter(a => a.status === 'Completed').length;

  const filteredAssessments = assessments.filter(a => {
    if (filter === 'All') return true;
    return a.status === filter;
  });

  const handleStartTest = (test) => {
    setActiveTest(test);
    setTimeLeft(test.duration * 60); // Convert mins to seconds
    setCurrentQIndex(0);
    setSelectedAnswers({});
    setTestCompleted(false);
  };

  const handleAnswerSelect = (option) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQIndex]: option
    });
  };

  const handleSubmitTest = () => {
    // Generate mock score based on answers (just a random logic for mock)
    const answeredCount = Object.keys(selectedAnswers).length;
    const score = Math.floor((answeredCount / MOCK_QUESTIONS.length) * 100);
    setFinalScore(score);
    setTestCompleted(true);

    // Update main array
    setAssessments(assessments.map(a => 
      a.id === activeTest.id ? { ...a, status: 'Completed', score: `${score}/100` } : a
    ));
  };

  const closeTest = () => {
    setActiveTest(null);
    setTestCompleted(false);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto text-gray-800 font-sans relative">
      
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Assessments & Tests</h1>
        <p className="text-gray-500 mt-1">Complete your pending placement tests and assignments.</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xl">📝</div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Assessments</p>
            <p className="text-2xl font-bold text-gray-900">{assessments.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-yellow-200 shadow-sm bg-yellow-50 flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-200 rounded-full flex items-center justify-center text-yellow-700 text-xl">⏳</div>
          <div>
            <p className="text-sm font-medium text-yellow-700">Pending</p>
            <p className="text-2xl font-bold text-yellow-800">{pendingCount}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-green-200 shadow-sm bg-green-50 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center text-green-700 text-xl">✅</div>
          <div>
            <p className="text-sm font-medium text-green-700">Completed</p>
            <p className="text-2xl font-bold text-green-800">{completedCount}</p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-4 border-b border-gray-200 mb-6 pb-2">
        {['All', 'Pending', 'Completed'].map((tab) => (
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

      {/* Assessments List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredAssessments.map((assessment) => (
          <div key={assessment.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{assessment.title}</h3>
                <p className="text-sm text-gray-500">{assessment.category}</p>
              </div>
              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                assessment.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                assessment.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {assessment.difficulty}
              </span>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {assessment.duration} mins Limit
              </div>
              
              {assessment.status === 'Completed' && (
                <div className="flex items-center text-sm font-medium text-green-600 mt-3 bg-green-50 px-3 py-2 rounded-md border border-green-100">
                  Final Score: {assessment.score}
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
              {assessment.status === 'Pending' ? (
                <button 
                  onClick={() => handleStartTest(assessment)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm"
                >
                  Start Assessment
                </button>
              ) : (
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm font-bold hover:bg-gray-200 transition-colors border border-gray-200">
                  Review Results
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* MOCK TEST MODAL */}
      {activeTest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 p-4 sm:p-6 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in-up">
            
            {/* If test is not yet submitted */}
            {!testCompleted ? (
              <>
                {/* Header */}
                <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">{activeTest.title}</h2>
                    <p className="text-xs text-gray-500">{activeTest.category}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className={`font-bold px-3 py-1.5 rounded-lg border flex items-center gap-2 ${
                      timeLeft < 300 ? 'bg-red-50 text-red-600 border-red-200 animate-pulse' : 'bg-blue-50 text-blue-700 border-blue-200'
                    }`}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      {formatTime(timeLeft)} Left
                    </div>
                  </div>
                </div>

                {/* Test Body */}
                <div className="flex-1 p-8 overflow-y-auto bg-white">
                  <div className="max-w-3xl mx-auto">
                    <h3 className="text-lg font-bold text-blue-600 mb-4 border-b pb-2">
                      Question {currentQIndex + 1} of {MOCK_QUESTIONS.length}
                    </h3>
                    <p className="text-gray-800 text-xl font-medium mb-8 leading-relaxed">
                      {MOCK_QUESTIONS[currentQIndex].question}
                    </p>

                    <div className="space-y-4">
                      {MOCK_QUESTIONS[currentQIndex].options.map((option, index) => (
                        <label 
                          key={index} 
                          className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            selectedAnswers[currentQIndex] === option 
                              ? 'border-blue-500 bg-blue-50 shadow-sm' 
                              : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                          }`}
                        >
                          <input 
                            type="radio" 
                            name={`q-${currentQIndex}`} 
                            checked={selectedAnswers[currentQIndex] === option}
                            onChange={() => handleAnswerSelect(option)}
                            className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300" 
                          />
                          <span className={`ml-3 font-medium ${selectedAnswers[currentQIndex] === option ? 'text-blue-800' : 'text-gray-700'}`}>
                            {option}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
                  <button 
                    onClick={() => setCurrentQIndex(prev => Math.max(0, prev - 1))}
                    disabled={currentQIndex === 0}
                    className="text-gray-700 bg-white border border-gray-300 px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  
                  <div className="space-x-3">
                    {currentQIndex < MOCK_QUESTIONS.length - 1 ? (
                      <button 
                        onClick={() => setCurrentQIndex(prev => Math.min(MOCK_QUESTIONS.length - 1, prev + 1))}
                        className="bg-blue-100 hover:bg-blue-200 text-blue-700 text-sm font-bold px-6 py-2.5 rounded-lg transition-colors"
                      >
                        Next Question
                      </button>
                    ) : (
                      <button 
                        onClick={() => {
                          if(window.confirm('Are you sure you want to submit the test?')) handleSubmitTest();
                        }}
                        className="bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-8 py-2.5 rounded-lg shadow-md transition-colors"
                      >
                        Submit Test
                      </button>
                    )}
                  </div>
                </div>
              </>
            ) : (
              /* RESULT SCREEN */
              <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white text-center">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-6">
                  <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Test Submitted!</h2>
                <p className="text-gray-500 mb-8">You have successfully completed the {activeTest.title}.</p>
                
                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 w-full max-w-sm mb-8">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Your Score</p>
                  <p className="text-5xl font-extrabold text-blue-600">{finalScore}<span className="text-2xl text-gray-400">/100</span></p>
                </div>

                <button 
                  onClick={closeTest}
                  className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl font-bold shadow-md transition-colors"
                >
                  Return to Dashboard
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}