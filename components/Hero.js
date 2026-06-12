import Link from "next/link";

export default function Hero() {
  return (
    <div className="hero min-h-screen bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
      <div className="hero-content text-center py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
              Discover Your True Market Worth
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-xl mx-auto">
            AI-powered salary predictions for engineers and technology professionals worldwide. Get instant insights into your earning potential.
          </p>

          {/* Hero Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-10 py-8">
            <div className="stat bg-white/50 dark:bg-slate-800/50 backdrop-blur rounded-lg">
              <div className="stat-figure text-primary">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="stat-value text-primary text-2xl">50K+</div>
              <div className="stat-title text-sm">Predictions</div>
            </div>
            <div className="stat bg-white/50 dark:bg-slate-800/50 backdrop-blur rounded-lg">
              <div className="stat-figure text-secondary">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064A2.007 2.007 0 0116 7V3.935M16 16h2a2 2 0 012 2v4a2 2 0 01-2 2h-2.5" />
                </svg>
              </div>
              <div className="stat-value text-secondary text-2xl">180+</div>
              <div className="stat-title text-sm">Countries</div>
            </div>
            <div className="stat bg-white/50 dark:bg-slate-800/50 backdrop-blur rounded-lg">
              <div className="stat-figure text-accent">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="stat-value text-accent text-2xl">98%</div>
              <div className="stat-title text-sm">Accuracy</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="#predict"
              className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:shadow-lg text-white font-bold text-base md:text-lg rounded-lg transition-all duration-200 inline-flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <span>Calculate My Salary</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="#features"
              className="px-6 md:px-8 py-3 md:py-4 border-2 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-slate-800 font-bold text-base md:text-lg rounded-lg transition-all duration-200 w-full sm:w-auto text-center"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}