import { generateSalaryPrediction } from "@/lib/gemini";
import { NextResponse as Response } from "next/server";

/**
 * POST /api/predict
 * 
 * Generates AI-powered salary prediction using Google Gemini
 * 
 * Request body: Professional profile data
 * Response: Predicted salary information and career insights
 */
export async function POST(request) {
  try {
    // Validate request
    if (request.method !== "POST") {
      return Response.json(
        { error: "Method not allowed" },
        { status: 405 }
      );
    }

    // Parse request body
    let profileData;
    try {
      profileData = await request.json();
    } catch (error) {
      return Response.json(
        { error: "Invalid request body" },
        { status: 400 }
      );
    }

    // Validate required fields
    if (!profileData.country || !profileData.city || !profileData.field) {
      return Response.json(
        { error: "Missing required fields: country, city, field" },
        { status: 400 }
      );
    }

    // Sanitize and validate input
    const sanitizedProfile = {
      name: profileData.name?.slice(0, 100) || "",
      country: profileData.country?.slice(0, 100),
      city: profileData.city?.slice(0, 100),
      field: profileData.field?.slice(0, 100),
      specialization: profileData.specialization?.slice(0, 100),
      experience: Math.min(parseInt(profileData.experience) || 0, 100),
      education: profileData.education || "Bachelor",
      skills: Array.isArray(profileData.skills)
        ? profileData.skills.slice(0, 30).map((s) => String(s).slice(0, 50))
        : [],
      certifications: Array.isArray(profileData.certifications)
        ? profileData.certifications.slice(0, 15).map((c) => String(c).slice(0, 100))
        : [],
      employmentType: profileData.employmentType || "Full-time",
      currentSalary: Math.max(parseInt(profileData.currentSalary) || 0, 0),
      companySize: profileData.companySize || "Medium",
      workEnvironment: profileData.workEnvironment || "Hybrid",
      leadershipYears: Math.min(parseInt(profileData.leadershipYears) || 0, 50),
      techStack: profileData.techStack?.slice(0, 500) || "",
    };

    // Generate prediction
    const prediction = await generateSalaryPrediction(sanitizedProfile);

    // Return prediction with cache headers
    return Response.json(prediction, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    console.error("Prediction API Error:", error);

    // Return appropriate error response
    if (error.message.includes("GEMINI_API_KEY")) {
      return Response.json(
        { error: "API configuration error" },
        { status: 500 }
      );
    }

    if (
      error.message.includes("Rate limit") ||
      error.message.includes("429") ||
      error.message.includes("overloaded") ||
      error.message.includes("high traffic") ||
      error.message.includes("temporarily unavailable")
    ) {
      return Response.json(
        { error: "Gemini couldn't resolve the request because of high traffic on their models. Please try again shortly." },
        { status: 503 }
      );
    }

    return Response.json(
      { error: error.message || "Failed to generate prediction" },
      { status: 500 }
    );
  }
}
