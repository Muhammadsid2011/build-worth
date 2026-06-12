"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ResultCard from "@/components/ResultCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState(null);
  const [previousResults, setPreviousResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lastPrediction = localStorage.getItem("lastPrediction");
    if (!lastPrediction) {
      router.push("/");
      return;
    }

    setResult(JSON.parse(lastPrediction));
    
    const predictions = localStorage.getItem("predictions");
    if (predictions) {
      setPreviousResults(JSON.parse(predictions).slice(1, 6));
    }
    
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white via-blue-50/30 to-white dark:from-slate-900 dark:via-slate-800/30 dark:to-slate-900">
      <Navbar />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
          {/* Main Grid - Responsive */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Result - Takes 3 columns on desktop */}
            <div className="lg:col-span-3">
              <ResultCard result={result} />
            </div>

            {/* Sidebar - Previous Results - Takes 1 column on desktop, full width on mobile */}
            <div className="lg:col-span-1">
              <div className="space-y-4">
                {/* Previous Results Card */}
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg sticky top-20 md:top-24">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <span>📊</span> Recent Predictions
                  </h3>
                  
                  {previousResults.length > 0 ? (
                    <div className="space-y-2">
                      {previousResults.map((pred, index) => (
                        <div
                          key={index}
                          className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-700 dark:to-slate-600 hover:shadow-md transition-all cursor-pointer hover:scale-105 transform"
                        >
                          <div className="font-bold text-gray-900 dark:text-white text-base">
                            {pred.currencySymbol}{pred.annualSalary?.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                            <span className={"px-2 py-1 rounded-full text-xs font-semibold " + (pred.marketDemand === "Very High" ? "bg-green-200 text-green-800" : pred.marketDemand === "High" ? "bg-blue-200 text-blue-800" : "bg-amber-200 text-amber-800")}>
                              {pred.marketDemand} demand
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                      <p className="text-sm">No previous predictions yet</p>
                    </div>
                  )}
                </div>

                {/* Quick Tips Card */}
                <div className="bg-gradient-to-br from-amber-400 via-orange-400 to-red-400 rounded-xl p-6 shadow-lg text-white">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <span>💡</span> Pro Tips
                  </h3>
                  <ul className="space-y-3 text-sm">
                    <li className="flex gap-3">
                      <span className="text-lg flex-shrink-0">🎓</span>
                      <span>Upskill regularly to stay competitive</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-lg flex-shrink-0">📈</span>
                      <span>Leadership roles boost earning potential</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-lg flex-shrink-0">🌍</span>
                      <span>Remote work often means higher pay</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-lg flex-shrink-0">🏢</span>
                      <span>Larger companies pay more on average</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
