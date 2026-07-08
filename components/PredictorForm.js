"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const COUNTRIES = [
    "Pakistan",
    "United States",
    "Canada",
    "United Kingdom",
    "Australia",
    "Germany",
    "France",
    "Japan",
    "India",
    "Brazil",
    "China",
    "Singapore",
    "Netherlands",
    "Sweden",
    "Switzerland",
    "Ireland",
    "Israel",
    "South Korea",
    "UAE",
    "Mexico",
    "New Zealand",
];

const FIELDS = {
    "Software Development": [
        "Front-end Development",
        "Back-end Development",
        "Full-stack Development",
        "Mobile App Development",
        "Desktop Application Development",
        "Game Development",
        "Embedded Systems Programming",
    ],
    "Software Engineering & Architecture": [
        "Software Architecture",
        "Systems Design",
        "DevOps Engineering",
        "Site Reliability Engineering (SRE)",
        "Platform Engineering",
    ],
    Cybersecurity: [
        "Security Engineering",
        "Network Security",
        "Application Security",
        "Cloud Security",
        "Penetration Testing",
        "Digital Forensics",
        "Incident Response",
        "Governance, Risk & Compliance (GRC)",
    ],
    Networking: [
        "Network Administration",
        "Network Engineering",
        "Wireless Networking",
        "Telecommunications",
        "Network Architecture",
    ],
    "Cloud Computing": [
        "Cloud Engineering",
        "Cloud Architecture",
        "Cloud Operations",
        "Multi-cloud Management",
    ],
    "Data & Analytics": [
        "Data Analysis",
        "Business Intelligence",
        "Data Engineering",
        "Database Administration",
        "Data Architecture",
        "Big Data Engineering",
    ],
    "AI & Machine Learning": [
        "Machine Learning Engineering",
        "Deep Learning",
        "NLP",
        "Computer Vision",
        "AI Research",
        "MLOps",
    ],
    "Systems Administration": [
        "Windows Administration",
        "Linux Administration",
        "Server Administration",
        "Infrastructure Management",
    ],
    "IT Support & Operations": [
        "Help Desk Support",
        "Technical Support",
        "IT Operations",
        "Desktop Support",
        "IT Service Management",
    ],
    "Quality Assurance": [
        "Manual Testing",
        "Test Automation",
        "Performance Testing",
        "Quality Engineering",
    ],
    "Engineering": [
        "Software Engineers",
        "Civil Engineers",
        "Mechanical Engineers",
        "Electrical Engineers",
        "Chemical Engineers",
    ],
};

const SKILLS = [
    // Programming Languages
    "JavaScript",
    "TypeScript",
    "Python",
    "Java",
    "C++",
    "C#",
    "Go",
    "Rust",
    "PHP",
    "Ruby",
    "Swift",
    "Kotlin",
    "R",
    "MATLAB",
    "Scala",
    "Elixir",
    
    // Frontend Frameworks & Libraries
    "React",
    "Vue.js",
    "Angular",
    "Next.js",
    "Svelte",
    "jQuery",
    "Tailwind CSS",
    "Bootstrap",
    "Material UI",
    "Ant Design",
    "SCSS/SASS",
    "CSS-in-JS",
    "Webpack",
    "Vite",
    
    // Backend Frameworks
    "Node.js",
    "Express.js",
    "Django",
    "Flask",
    "FastAPI",
    "Spring Boot",
    "ASP.NET Core",
    "Ruby on Rails",
    "Laravel",
    "NestJS",
    "GraphQL",
    "REST APIs",
    
    // Databases
    "MongoDB",
    "PostgreSQL",
    "MySQL",
    "Redis",
    "Cassandra",
    "Elasticsearch",
    "Firebase",
    "DynamoDB",
    "Oracle",
    "SQL Server",
    "Neo4j",
    "Supabase",
    
    // Cloud Platforms
    "AWS",
    "Google Cloud Platform",
    "Microsoft Azure",
    "DigitalOcean",
    "Heroku",
    "Vercel",
    "Netlify",
    
    // DevOps & Infrastructure
    "Docker",
    "Kubernetes",
    "Jenkins",
    "GitLab CI/CD",
    "GitHub Actions",
    "Terraform",
    "Ansible",
    "CI/CD",
    "Git",
    "SVN",
    
    // Mobile Development
    "React Native",
    "Flutter",
    "iOS Development",
    "Android Development",
    "Xamarin",
    
    // Data Science & AI/ML
    "Machine Learning",
    "Deep Learning",
    "TensorFlow",
    "PyTorch",
    "Scikit-learn",
    "Pandas",
    "NumPy",
    "Data Analysis",
    "Data Visualization",
    "Jupyter",
    
    // Testing
    "Jest",
    "Mocha",
    "Pytest",
    "JUnit",
    "Selenium",
    "Cypress",
    "Unit Testing",
    "Integration Testing",
    
    // Other Important Skills
    "System Design",
    "Microservices",
    "API Design",
    "Database Design",
    "Web Security",
    "Authentication",
    "OAuth",
    "JWT",
    "Problem Solving",
    "Code Review",
    "Agile/Scrum",
    "Communication",
    "Leadership",
];

export default function PredictorForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        country: "",
        city: "",
        field: "",
        specialization: "",
        experience: "",
        education: "Bachelor",
        skills: [],
        employmentType: "Full-time",
        companySize: "Medium",
        workEnvironment: "Hybrid",
    });

    useEffect(() => {
        if (!toastMessage) return;

        const timeout = window.setTimeout(() => setToastMessage(""), 4000);
        return () => window.clearTimeout(timeout);
    }, [toastMessage]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSkillToggle = (skill) => {
        setFormData((prev) => ({
            ...prev,
            skills: prev.skills.includes(skill)
                ? prev.skills.filter((s) => s !== skill)
                : [...prev.skills, skill],
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.country || !formData.city || !formData.field) {
            setToastMessage("Please fill in required fields: Country, City, and Field");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch("/api/predict", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Failed to get prediction");
            }

            // Save to localStorage
            localStorage.setItem("lastPrediction", JSON.stringify(result));
            localStorage.setItem("predictions", JSON.stringify([
                result,
                ...(JSON.parse(localStorage.getItem("predictions") || "[]")).slice(0, 9),
            ]));

            // Redirect to results page
            router.push("/results");
        } catch (error) {
            console.error("Error:", error);
            const friendlyMessage = error.message?.includes("high traffic") || error.message?.includes("Too many requests") || error.message?.includes("429") || error.message?.includes("overloaded")
                ? "Gemini couldn't resolve the request because of high traffic on their models. Please try again shortly."
                : error.message || "Failed to get prediction. Please try again.";

            setToastMessage(friendlyMessage);
        } finally {
            setLoading(false);
        }
    };

    const specializations = formData.field ? FIELDS[formData.field] : [];

    return (
        <section id="predict" className="py-16 md:py-24 bg-gradient-to-b from-white via-blue-50/30 to-white dark:from-slate-900 dark:via-slate-800/30 dark:to-slate-900">
            <div className="px-4 sm:px-6 lg:px-8">
                {toastMessage && (
                    <div className="fixed top-4 right-4 z-50 max-w-sm rounded-lg border border-amber-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur dark:border-amber-700 dark:bg-slate-800/95">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{toastMessage}</p>
                    </div>
                )}

                <div className="max-w-2xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-8 md:mb-12">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4">
                            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                                Predict Your Salary
                            </span>
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
                            Tell us about your experience and get an AI-powered salary prediction in seconds.
                        </p>
                    </div>

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl md:shadow-2xl border border-gray-200 dark:border-slate-700 overflow-hidden"
                    >
                        <div className="p-6 md:p-8 space-y-6 md:space-y-8">
                            {/* Step 1: Location */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                                        <span className="text-white font-bold text-sm">1</span>
                                    </div>
                                    <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">Your Location</h3>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Name (optional)"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 md:py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition"
                                    />
                                    <select
                                        name="country"
                                        value={formData.country}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 md:py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition"
                                        required
                                    >
                                        <option value="">Country *</option>
                                        {COUNTRIES.map((c) => (
                                            <option key={c} value={c}>
                                                {c}
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        type="text"
                                        name="city"
                                        placeholder="City *"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 md:py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Step 2: Career Details */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                                        <span className="text-white font-bold text-sm">2</span>
                                    </div>
                                    <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">Your Career</h3>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                                    <select
                                        name="field"
                                        value={formData.field}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 md:py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition"
                                        required
                                    >
                                        <option value="">Select Field *</option>
                                        {Object.keys(FIELDS).map((field) => (
                                            <option key={field} value={field}>
                                                {field}
                                            </option>
                                        ))}
                                    </select>
                                    <select
                                        name="specialization"
                                        value={formData.specialization}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 md:py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                        disabled={!formData.field}
                                        required
                                    >
                                        <option value="">Select Specialization *</option>
                                        {specializations.map((spec) => (
                                            <option key={spec} value={spec}>
                                                {spec}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                                    <input
                                        type="number"
                                        name="experience"
                                        placeholder="Years of Experience *"
                                        min="0"
                                        max="60"
                                        value={formData.experience}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 md:py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition"
                                        required
                                    />
                                    <select
                                        name="education"
                                        value={formData.education}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 md:py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition"
                                    >
                                        <option value="High School">High School</option>
                                        <option value="Associate">Associate Degree</option>
                                        <option value="Bachelor">Bachelor Degree</option>
                                        <option value="Master">Master Degree</option>
                                        <option value="PhD">PhD</option>
                                    </select>
                                </div>
                            </div>

                            {/* Step 3: Top Skills */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                                        <span className="text-white font-bold text-sm">3</span>
                                    </div>
                                    <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">Your Skills</h3>
                                    <span className="text-xs text-gray-500 dark:text-gray-400 ml-auto">Select your top skills</span>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {SKILLS.map((skill) => (
                                        <button
                                            key={skill}
                                            type="button"
                                            onClick={() => handleSkillToggle(skill)}
                                            className={`px-3 md:px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                                                formData.skills.includes(skill)
                                                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white border-blue-600 shadow-md"
                                                    : "border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:border-blue-500 dark:hover:border-blue-400 hover:text-gray-900 dark:hover:text-white"
                                                }`}
                                        >
                                            {skill}
                                            {formData.skills.includes(skill) && <span className="ml-2">✓</span>}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4 md:pt-6">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:shadow-lg text-white font-bold text-base md:text-lg rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            <span>Calculating...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Calculate My Salary</span>
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
