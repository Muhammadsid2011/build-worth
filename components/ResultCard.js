"use client";

import { useState } from "react";

export default function ResultCard({ result }) {
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const symbol = result.currencySymbol || "$";
    const text = `I just discovered my market salary using BuildWorth! Estimated Annual: ${symbol}${result.annualSalary?.toLocaleString()}. Calculate yours: buildworth.app`;
    
    if (navigator.share) {
      await navigator.share({
        title: "BuildWorth Salary Prediction",
        text,
      });
    } else {
      navigator.clipboard.writeText(text);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  const handleExportPDF = async () => {
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF();
      const symbol = result.currencySymbol || "$";
      
      let yPos = 40;
      const lineHeight = 10;
      
      doc.setFontSize(20);
      doc.text("BuildWorth Salary Report", 20, 20);
      doc.setFontSize(12);
      
      doc.text("Annual Salary: " + symbol + result.annualSalary?.toLocaleString(), 20, yPos);
      yPos += lineHeight;
      doc.text("Monthly Salary: " + symbol + result.monthlySalary?.toLocaleString(), 20, yPos);
      yPos += lineHeight;
      doc.text("Salary Range: " + result.salaryRange, 20, yPos);
      yPos += lineHeight;
      doc.text("Confidence: " + result.confidence, 20, yPos);
      yPos += lineHeight;
      doc.text("Market Demand: " + result.marketDemand, 20, yPos);
      yPos += lineHeight + 5;
      
      doc.setFontSize(14);
      doc.text("Growth Outlook:", 20, yPos);
      yPos += lineHeight;
      doc.setFontSize(11);
      doc.text(result.growthOutlook, 20, yPos, { maxWidth: 170 });
      
      doc.save("buildworth-salary-report.pdf");
    } catch (error) {
      console.error("Error exporting PDF:", error);
    }
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Main Salary Card - Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-600 text-white shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full -ml-48 -mb-48"></div>
        <div className="relative p-8 md:p-12">
          <div className="text-center">
            <p className="text-blue-100 text-sm md:text-base font-semibold tracking-widest uppercase mb-3">Your Market Salary</p>
            <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight">
              {result.currencySymbol}{result.annualSalary?.toLocaleString()}
            </h1>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-blue-100">
              <div className="border-l border-r border-blue-300 px-4">
                <p className="text-xs uppercase tracking-wide">Monthly</p>
                <p className="text-2xl md:text-3xl font-bold">{result.currencySymbol}{result.monthlySalary?.toLocaleString()}</p>
              </div>
              <div className="px-4">
                <p className="text-xs uppercase tracking-wide">Weekly</p>
                <p className="text-2xl md:text-3xl font-bold">{result.currencySymbol}{Math.round(result.annualSalary / 52)?.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Salary Range */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-gray-600 dark:text-gray-300 text-sm font-semibold uppercase tracking-wide">Salary Range</h4>
            <span className="text-blue-600 dark:text-blue-400">📊</span>
          </div>
          <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{result.salaryRange}</p>
          <div className="mt-3 w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
              style={{ width: (result.annualSalary / parseInt(result.salaryRange.split("-")[1].replace(/,/g, ""))) * 100 + "%" }}
            ></div>
          </div>
        </div>

        {/* Confidence Score */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-gray-600 dark:text-gray-300 text-sm font-semibold uppercase tracking-wide">Confidence</h4>
            <span className="text-amber-600 dark:text-amber-400">⭐</span>
          </div>
          <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{result.confidence}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">AI Analysis Certainty</p>
        </div>

        {/* Market Demand */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-gray-600 dark:text-gray-300 text-sm font-semibold uppercase tracking-wide">Market Demand</h4>
            <span className="text-green-600 dark:text-green-400">🔥</span>
          </div>
          <div className={"inline-block bg-gradient-to-r " + (result.marketDemand === "Very High" ? "from-green-500 to-emerald-600" : result.marketDemand === "High" ? "from-blue-500 to-cyan-600" : result.marketDemand === "Medium" ? "from-amber-500 to-orange-600" : "from-red-500 to-rose-600") + " text-white px-4 py-2 rounded-lg font-bold text-lg"}>
            {result.marketDemand}
          </div>
        </div>

        {/* Position Quality */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-gray-600 dark:text-gray-300 text-sm font-semibold uppercase tracking-wide">Position</h4>
            <span className="text-purple-600 dark:text-purple-400">✨</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">Competitive</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Market Analysis</p>
        </div>
      </div>

      {/* Growth Outlook */}
      <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 rounded-2xl p-8 md:p-10 text-white shadow-lg">
        <div className="mb-3">
          <span className="text-3xl">📈</span>
          <h3 className="text-2xl font-bold mt-2">Career Growth Outlook</h3>
        </div>
        <p className="text-purple-50 leading-relaxed text-base md:text-lg">
          {result.growthOutlook}
        </p>
      </div>

      {/* Recommended Skills */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 md:p-10 shadow-lg">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span>🎯</span> Skills to Boost Your Salary
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Master these to increase earning potential</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {result.recommendedSkills?.map((skill, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-700 dark:to-slate-600 rounded-lg p-3 text-center hover:shadow-md transition-all duration-200 hover:scale-105"
            >
              <p className="text-gray-900 dark:text-white font-semibold text-sm">{skill}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <button
          onClick={handleShare}
          className="px-6 py-3 md:py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:shadow-lg text-white font-bold text-base md:text-lg rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
        >
          <span>📤</span>
          {shared ? "Copied!" : "Share"}
        </button>
        <button
          onClick={handleExportPDF}
          className="px-6 py-3 md:py-4 bg-white dark:bg-slate-700 hover:shadow-lg text-gray-900 dark:text-white border-2 border-gray-200 dark:border-slate-600 font-bold text-base md:text-lg rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
        >
          <span>📄</span>
          Export PDF
        </button>
        <a
          href="/"
          className="px-6 py-3 md:py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg text-white font-bold text-base md:text-lg rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
        >
          <span>🔄</span>
          Try Again
        </a>
      </div>
    </div>
  );
}
