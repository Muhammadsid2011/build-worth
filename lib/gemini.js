  /**
   * BuildWorth - Salary Prediction System
   * 
   * This module provides Google Gemini API integration for salary predictions
   */

  import { GoogleGenerativeAI } from "@google/generative-ai";
  import { COUNTRY_CURRENCIES } from "./constants.js";

  let genAI = null;

  export function initializeGenAI() {
    if (!genAI) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not configured");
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

      const currencyInfo = COUNTRY_CURRENCIES[profileData.country] || { code: "USD", symbol: "$" };
      const prompt = buildPredictionPrompt(profileData, currencyInfo);

      const result = await model.generateContent(prompt);
      const response = result.response;
      const text = response.text();

      // Extract and parse JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("No JSON found in Gemini response");
      }

      const prediction = JSON.parse(jsonMatch[0]);

      // Add currency information to response
      prediction.currency = currencyInfo.code;
      prediction.currencySymbol = currencyInfo.symbol;

      // Validate response
      validatePrediction(prediction);

      return prediction;
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw new Error("Failed to generate prediction: " + error.message);
    }
  }

  function buildPredictionPrompt(profileData, currencyInfo) {
    const prompt = "You are an expert global salary prediction analyst with access to comprehensive market data for engineers and technology professionals worldwide.\n\n" +
      "Analyze the following professional profile and provide an accurate, data-driven market salary prediction. Consider all factors including geographic location, experience level, education, skills, certifications, company size, and industry trends.\n\n" +
      "PROFESSIONAL PROFILE:\n" +
      "- Name: " + (profileData.name || "Confidential") + "\n" +
      "- Country: " + profileData.country + "\n" +
      "- City: " + profileData.city + "\n" +
      "- Field: " + profileData.field + "\n" +
      "- Specialization: " + profileData.specialization + "\n" +
      "- Years of Experience: " + profileData.experience + "\n" +
      "- Education Level: " + profileData.education + "\n" +
      "- Technical Skills: " + (profileData.skills?.join(", ") || "Not specified") + "\n" +
      "- Certifications: " + (profileData.certifications?.join(", ") || "None") + "\n" +
      "- Employment Type: " + profileData.employmentType + "\n" +
      "- Company Size: " + profileData.companySize + "\n" +
      "- Work Environment: " + profileData.workEnvironment + "\n" +
      "- Years in Leadership: " + profileData.leadershipYears + "\n" +
      "- Primary Tech Stack: " + (profileData.techStack || "Not specified") + "\n\n" +
      "CURRENCY INFORMATION:\n" +
      "- Country Currency: " + currencyInfo.code + "\n" +
      "- Currency Symbol: " + currencyInfo.symbol + "\n\n" +
      "SALARY PREDICTION REQUIREMENTS:\n\n" +
      "Provide ONLY valid JSON output with the following structure (no additional text):\n\n" +
      "{\n" +
      '  "annualSalary": <number representing annual salary in ' + currencyInfo.code + '>,\n' +
      '  "monthlySalary": <number representing monthly salary in ' + currencyInfo.code + '>,\n' +
      '  "salaryRange": "<minimum>-<maximum> ' + currencyInfo.code + ' annually",\n' +
      '  "confidence": "<percentage from 0-100>%",\n' +
      '  "marketDemand": "<Low|Medium|High|Very High>",\n' +
      '  "growthOutlook": "<2-3 sentences about career growth opportunities and trajectory>",\n' +
      '  "recommendedSkills": [<list of 5 specific skills that would increase earning potential>]\n' +
      "}\n\n" +
      "ANALYSIS GUIDELINES:\n" +
      "1. Base salary on the candidate's location, field, and experience level\n" +
      "2. Apply geographic cost-of-living adjustments\n" +
      "3. Consider industry demand in the specified location\n" +
      "4. Factor in education credentials and certifications\n" +
      "5. Account for leadership experience and team size management\n" +
      "6. Evaluate technical skill stack relevance\n" +
      "7. Consider current market trends in technology sector\n" +
      "8. Provide realistic and justifiable salary estimates\n" +
      "9. Use " + currencyInfo.code + " as the currency for all salary values\n\n" +
      "Ensure the salary range is appropriate for the field and location in " + currencyInfo.code + ". Return ONLY the JSON object.";
    
    return prompt;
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
        throw new Error("Missing required field in prediction: " + field);
      }
    }

    // Validate data types
    if (typeof prediction.annualSalary !== "number") {
      throw new Error("annualSalary must be a number");
    }

    if (!Array.isArray(prediction.recommendedSkills)) {
      throw new Error("recommendedSkills must be an array");
    }

    if (!["Low", "Medium", "High", "Very High"].includes(prediction.marketDemand)) {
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
