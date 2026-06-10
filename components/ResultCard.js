"use client";

import { useState } from "react";

export default function ResultCard({ result }) {
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const text = `I just discovered my market salary using BuildWorth! Estimated Annual: $${result.annualSalary?.toLocaleString()}. Calculate yours: buildworth.app`;
    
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
      
      // Add title
      doc.setFontSize(20);
      doc.text("BuildWorth Salary Report", 20, 20);
      
      // Add content
      doc.setFontSize(12);
      let yPos = 40;
      const lineHeight = 10;
      
      doc.text(`Annual Salary: $${result.annualSalary?.toLocaleString()}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Monthly Salary: $${result.monthlySalary?.toLocaleString()}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Salary Range: ${result.salaryRange}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Confidence: ${result.confidence}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Market Demand: ${result.marketDemand}`, 20, yPos);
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
    <div className="space-y-6">
      {/* Estimated Salary Card */}
      <div className="card bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-2xl">
        <div className="card-body">
          <h2 className="card-title text-2xl">Estimated Annual Salary</h2>
          <div className="text-5xl font-bold my-4">
            ${result.annualSalary?.toLocaleString()}
          </div>
          <p className="text-blue-100">
            Monthly: ${result.monthlySalary?.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Salary Range */}
        <div className="card bg-white dark:bg-slate-800 shadow-lg">
          <div className="card-body">
            <h3 className="card-title text-gray-900 dark:text-white">
              Salary Range
            </h3>
            <div className="text-gray-700 dark:text-gray-300 font-mono">
              {result.salaryRange}
            </div>
            <progress
              className="progress progress-primary w-full mt-4"
              value={(result.annualSalary / parseInt(result.salaryRange.split("-")[1].replace(/,/g, ""))) * 100}
              max="100"
            ></progress>
          </div>
        </div>

        {/* Confidence Score */}
        <div className="card bg-white dark:bg-slate-800 shadow-lg">
          <div className="card-body">
            <h3 className="card-title text-gray-900 dark:text-white">
              Confidence Score
            </h3>
            <div className="flex items-center justify-center py-4">
              <div
                className="radial-progress text-primary"
                value={parseInt(result.confidence)}
                max="100"
                size={120}
              >
                <span className="text-2xl font-bold">
                  {result.confidence}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Market Demand */}
        <div className="card bg-white dark:bg-slate-800 shadow-lg">
          <div className="card-body">
            <h3 className="card-title text-gray-900 dark:text-white">
              Market Demand
            </h3>
            <div className="flex items-center gap-3 mt-4">
              <span
                className={`badge badge-lg ${
                  result.marketDemand === "Very High"
                    ? "badge-success"
                    : result.marketDemand === "High"
                    ? "badge-info"
                    : result.marketDemand === "Medium"
                    ? "badge-warning"
                    : "badge-error"
                }`}
              >
                {result.marketDemand}
              </span>
            </div>
          </div>
        </div>

        {/* Employment Type */}
        <div className="card bg-white dark:bg-slate-800 shadow-lg">
          <div className="card-body">
            <h3 className="card-title text-gray-900 dark:text-white">
              AI Analysis
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Based on market analysis and your profile
            </p>
            <div className="alert alert-info mt-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="stroke-info shrink-0 w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
              <span>Position is competitive in current market</span>
            </div>
          </div>
        </div>
      </div>

      {/* Growth Outlook */}
      <div className="card bg-gradient-to-r from-purple-50 to-pink-50 dark:from-slate-800 dark:to-slate-700 shadow-lg border border-purple-200 dark:border-slate-600">
        <div className="card-body">
          <h3 className="card-title text-gray-900 dark:text-white">
            Growth Outlook
          </h3>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {result.growthOutlook}
          </p>
        </div>
      </div>

      {/* Recommended Skills */}
      <div className="card bg-white dark:bg-slate-800 shadow-lg">
        <div className="card-body">
          <h3 className="card-title text-gray-900 dark:text-white mb-4">
            Skills to Increase Earning Potential
          </h3>
          <div className="flex flex-wrap gap-2">
            {result.recommendedSkills?.map((skill, index) => (
              <badge key={index} className="badge badge-primary badge-lg">
                {skill}
              </badge>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col md:flex-row gap-4">
        <button
          onClick={handleShare}
          className="btn btn-outline btn-primary flex-1"
        >
          {shared ? "Copied to Clipboard!" : "Share Result"}
        </button>
        <button
          onClick={handleExportPDF}
          className="btn btn-outline flex-1"
        >
          Export as PDF
        </button>
        <a href="/" className="btn btn-primary flex-1">
          Calculate Again
        </a>
      </div>
    </div>
  );
}
