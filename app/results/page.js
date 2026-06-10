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
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-900">
      <Navbar />
      
      <main className="flex-1">
        <div className="section-container py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Result */}
            <div className="lg:col-span-2">
              <ResultCard result={result} />
            </div>

            {/* Sidebar - Previous Results */}
            <div className="lg:col-span-1">
              <div className="card bg-white dark:bg-slate-800 shadow-lg sticky top-24">
                <div className="card-body">
                  <h3 className="card-title text-gray-900 dark:text-white mb-4">
                    Previous Predictions
                  </h3>
                  
                  {previousResults.length > 0 ? (
                    <div className="space-y-3">
                      {previousResults.map((pred, index) => (
                        <div
                          key={index}
                          className="p-3 rounded-lg bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 cursor-pointer transition"
                        >
                          <div className="font-semibold text-gray-900 dark:text-white">
                            ${pred.annualSalary?.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">
                            {pred.marketDemand} demand
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 text-gray-500 dark:text-gray-400">
                      <p className="text-sm">No previous predictions</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 shadow-lg mt-6">
                <div className="card-body">
                  <h3 className="card-title text-gray-900 dark:text-white mb-4">
                    Quick Tips
                  </h3>
                  <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
                    <li className="flex gap-2">
                      <span>💡</span>
                      <span>Update your skills to increase earning potential</span>
                    </li>
                    <li className="flex gap-2">
                      <span>📚</span>
                      <span>Consider relevant certifications</span>
                    </li>
                    <li className="flex gap-2">
                      <span>🌐</span>
                      <span>Remote roles often pay better</span>
                    </li>
                    <li className="flex gap-2">
                      <span>🚀</span>
                      <span>Leadership experience boosts salary</span>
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
