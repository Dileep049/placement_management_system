import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-extrabold text-blue-600 tracking-tight">
                PlacementPortal
              </span>
            </div>
            <div className="flex space-x-4">
              <Link 
                href="/login" 
                className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Log In
              </Link>
              <Link 
                href="/register" 
                className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Hero Section */}
      <main className="flex-grow flex flex-col justify-center mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 sm:mt-20 text-center">
        <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
          <span className="block">Streamline Your</span>
          <span className="block text-blue-600 mt-2">Campus Placements</span>
        </h1>
        <p className="mt-5 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-6 md:text-xl md:max-w-3xl">
          The all-in-one platform connecting talented students, top-tier recruiters, and college administrators. Build your profile, track applications, and land your dream job.
        </p>
        
        <div className="mt-8 max-w-md mx-auto sm:flex sm:justify-center md:mt-10 gap-4">
          <Link 
            href="/register" 
            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 shadow-md transition-all"
          >
            Get Started
          </Link>
          <Link 
            href="/login" 
            className="mt-3 sm:mt-0 w-full flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-blue-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 shadow-sm transition-all"
          >
            Sign In
          </Link>
        </div>
      </main>

      {/* Feature Highlights Section */}
      <div className="py-16 mt-12 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4 text-xl font-bold">
                🎓
              </div>
              <h3 className="text-xl font-semibold text-gray-900">For Students</h3>
              <p className="mt-2 text-gray-500 text-sm leading-relaxed">
                Build a standout resume, automatically check eligibility for upcoming drives, and track your application timeline from start to finish.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4 text-xl font-bold">
                🏢
              </div>
              <h3 className="text-xl font-semibold text-gray-900">For Recruiters</h3>
              <p className="mt-2 text-gray-500 text-sm leading-relaxed">
                Post opportunities, effortlessly filter candidates based on academic criteria, and manage interview shortlists in one seamless interface.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4 text-xl font-bold">
                📊
              </div>
              <h3 className="text-xl font-semibold text-gray-900">For Administrators</h3>
              <p className="mt-2 text-gray-500 text-sm leading-relaxed">
                Import batch data seamlessly, oversee all placement drives, and generate beautiful analytics and reports for the college management.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}