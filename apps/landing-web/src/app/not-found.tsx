import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Animated Illustration */}
        <div className="relative mb-8">
          <div className="w-48 h-48 mx-auto relative">
            {/* Main circle */}
            <div className="absolute inset-0 rounded-full bg-linear-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 shadow-lg animate-pulse-slow"></div>
            
            {/* Magnifying glass */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-24 h-24 rounded-full border-4 border-blue-500 dark:border-blue-400 animate-bounce-slow">
                <div className="absolute bottom-0 right-0 w-6 h-8 bg-blue-500 dark:bg-blue-400 transform translate-x-2 translate-y-2 rotate-45 rounded-sm"></div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute top-4 left-6 w-3 h-3 bg-red-500 rounded-full animate-float"></div>
            <div className="absolute bottom-6 right-8 w-2 h-2 bg-yellow-500 rounded-full animate-float-delayed"></div>
            <div className="absolute top-8 right-4 w-4 h-4 bg-green-500 rounded-full animate-float-slow"></div>
          </div>
        </div>

        {/* Content */}
        <div className="text-center space-y-6">
          {/* Error Code */}
          <div className="space-y-2">
            <div className="text-8xl font-bold text-transparent bg-clip-text bg-linear-to-br from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
              404
            </div>
            <div className="w-20 h-1 bg-linear-to-br from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            Page Not Found
          </h1>

          {/* Description */}
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-sm mx-auto">
            Oops! The page you're looking for has wandered off into the digital void. Let's get you back on track.
          </p>

          {/* Stats */}
          <div className="flex justify-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span>Status: 404</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              <span>Page Missing</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/"
              className="group relative inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                <svg className="w-5 h-5 mr-2 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Go Home
              </span>
              <div className="absolute inset-0 bg-linear-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
            </Link>

            <button className="group inline-flex items-center justify-center px-6 py-3 text-base font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-2xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
              <svg className="w-5 h-5 mr-2 text-gray-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Get Help
            </button>
          </div>

          {/* Additional Help */}
          <div className="pt-6 border-t border-gray-200 dark:border-slate-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Need immediate assistance?{" "}
              <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                Contact support
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-200 dark:bg-blue-800 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-20 animate-float-slow"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-200 dark:bg-purple-800 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-20 animate-float-delayed"></div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-10px) scale(1.05); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-5deg); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 3.5s ease-in-out infinite 1s;
        }
        .animate-pulse-slow {
          animation: pulse 3s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}