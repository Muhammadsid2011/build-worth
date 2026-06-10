/**
 * BuildWorth - Salary Prediction System
 * 
 * This module provides Google Gemini API integration for salary predictions
 */

import { GoogleGenerativeAI } from "@google/generative-ai";

let genAI = null;

export function initializeGenAI() {
  if (!genAI) {
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("NEXT_PUBLIC_GEMINI_API_KEY is not configured");
    }
    genAI = new GoogleGenerativeAI(apiKey);
  }
  return genAI;
}

export async function generateSalaryPrediction(profileData) {
  try {
    const genAI = initializeGenAI();
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash"
    });

    const prompt = buildPredictionPrompt(profileData);

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    // Extract and parse JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("No JSON found in Gemini response");
    }

    const prediction = JSON.parse(jsonMatch[0]);

    // Validate response
    validatePrediction(prediction);

    return prediction;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error(`Failed to generate prediction: ${error.message}`);
  }
}

function buildPredictionPrompt(profileData) {
  return `You are an expert global salary prediction analyst with access to comprehensive market data for engineers and technology professionals worldwide.

Analyze the following professional profile and provide an accurate, data-driven market salary prediction. Consider all factors including geographic location, experience level, education, skills, certifications, company size, and industry trends.

PROFESSIONAL PROFILE:
- Name: ${profileData.name || "Confidential"}
- Country: ${profileData.country}
- City: ${profileData.city}
- Field: ${profileData.field}
- Specialization: ${profileData.specialization}
- Years of Experience: ${profileData.experience}
- Education Level: ${profileData.education}
- Technical Skills: ${profileData.skills?.join(", ") || "Not specified"}
- Certifications: ${profileData.certifications?.join(", ") || "None"}
- Employment Type: ${profileData.employmentType}
- Company Size: ${profileData.companySize}
- Work Environment: ${profileData.workEnvironment}
- Years in Leadership: ${profileData.leadershipYears}
- Current Annual Salary: ${profileData.currentSalary || "Not provided"} USD
- Primary Tech Stack: ${profileData.techStack || "Not specified"}

SALARY PREDICTION REQUIREMENTS:

Provide ONLY valid JSON output with the following structure (no additional text):

{
  "annualSalary": <number representing annual salary in USD>,
  "monthlySalary": <number representing monthly salary in USD>,
  "salaryRange": "<minimum>-<maximum> USD annually",
  "confidence": "<percentage from 0-100>%",
  "marketDemand": "<Low|Medium|High|Very High>",
  "growthOutlook": "<2-3 sentences about career growth opportunities and trajectory>",
  "recommendedSkills": [<list of 5 specific skills that would increase earning potential>]
}

ANALYSIS GUIDELINES:
1. Base salary on the candidate's location, field, and experience level
2. Apply geographic cost-of-living adjustments
3. Consider industry demand in the specified location
4. Factor in education credentials and certifications
5. Account for leadership experience and team size management
6. Evaluate technical skill stack relevance
7. Consider current market trends in technology sector
8. Provide realistic and justifiable salary estimates

Ensure the salary range is appropriate for the field and location. Return ONLY the JSON object.`;
}

function validatePrediction(prediction) {
  const required = [
    "annualSalary",
    "monthlySalary",
    "salaryRange",
    "confidence",
    "marketDemand",
    "growthOutlook",
    "recommendedSkills",
  ];

  for (const field of required) {
    if (!(field in prediction)) {
      throw new Error(`Missing required field in prediction: ${field}`);
    }
  }

  // Validate data types
  if (typeof prediction.annualSalary !== "number") {
    throw new Error("annualSalary must be a number");
  }

  if (!Array.isArray(prediction.recommendedSkills)) {
    throw new Error("recommendedSkills must be an array");
  }

  if (
    !["Low", "Medium", "High", "Very High"].includes(
      prediction.marketDemand
    )
  ) {
    throw new Error("Invalid marketDemand value");
  }

  // Sanity checks
  if (prediction.annualSalary < 20000 || prediction.annualSalary > 500000) {
    console.warn("Unusual salary prediction:", prediction.annualSalary);
  }

  if (prediction.monthlySalary !== Math.round(prediction.annualSalary / 12)) {
    prediction.monthlySalary = Math.round(prediction.annualSalary / 12);
  }
}
