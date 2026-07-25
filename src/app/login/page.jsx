import Link from 'next/link';

export default function HomeLoginPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-8 rounded-3xl shadow-2xl text-center">
        <h2 className="text-2xl font-bold mb-2 text-white">Select Login Type</h2>
        <p className="text-slate-400 text-sm mb-6">Choose your portal role to log in</p>

        <div className="space-y-4">
          <Link
            href="/admin/login"
            className="flex items-center justify-center w-full py-3.5 px-6 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-lg transition"
          >
            Login as Admin
          </Link>

          <Link
            href="/student/login"
            className="flex items-center justify-center w-full py-3.5 px-6 rounded-xl font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition"
          >
            Login as Student
          </Link>
        </div>
      </div>
    </div>
  );
}