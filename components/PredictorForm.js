"use client";

import { useState } from "react";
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

const CERTIFICATIONS = [
    "AWS Certified Solutions Architect",
    "AWS Certified Developer",
    "Google Cloud Certified Associate",
    "Microsoft Azure Fundamentals",
    "Kubernetes Certified Application Developer (CKAD)",
    "Certified Kubernetes Administrator (CKA)",
    "CompTIA Security+",
    "Certified Ethical Hacker (CEH)",
    "CISSP",
    "Oracle Certified Associate Java Programmer",
    "Scrum Master (CSM)",
    "Professional Scrum Master (PSM)",
    "MongoDB Certified Associate",
    "Red Hat Certified System Administrator",
    "AWS Solutions Architect Professional",
];

const SKILLS = [
    "JavaScript",
    "TypeScript",
    "Python",
    "Java",
    "C++",
    "Go",
    "Rust",
    "React",
    "Vue.js",
    "Angular",
    "Node.js",
    "Django",
    "FastAPI",
    "Spring Boot",
    "Kubernetes",
    "Docker",
    "AWS",
    "Google Cloud",
    "Azure",
    "Linux",
    "Git",
    "CI/CD",
    "Terraform",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Elasticsearch",
    "GraphQL",
    "REST APIs",
    "Microservices",
    "System Design",
    "Machine Learning",
    "TensorFlow",
    "PyTorch",
    "Data Analysis",
    "SQL",
    "Agile",
    "Scrum",
    "Leadership",
    "Communication",
];

export default function PredictorForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        country: "",
        city: "",
        field: "",
        specialization: "",
        experience: "",
        education: "Bachelor",
        skills: [],
        certifications: [],
        employmentType: "Full-time",
        currentSalary: "",
        companySize: "Medium",
        workEnvironment: "Hybrid",
        leadershipYears: "0",
        techStack: "",
    });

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

    const handleCertificationToggle = (cert) => {
        setFormData((prev) => ({
            ...prev,
            certifications: prev.certifications.includes(cert)
                ? prev.certifications.filter((c) => c !== cert)
                : [...prev.certifications, cert],
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.country || !formData.city || !formData.field) {
            alert("Please fill in required fields: Country, City, and Field");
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
            alert(`Error: ${error.message || "Failed to get prediction. Please try again."}`);
        } finally {
            setLoading(false);
        }
    };

    const specializations = formData.field ? FIELDS[formData.field] : [];

    return (
        <section id="predict" className="py-20 bg-gradient-to-b from-transparent via-blue-50/50 to-transparent dark:via-slate-800/50">
            <div className="section-container">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Calculate Your Worth
                            </span>
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300 text-lg">
                            Answer a few questions about your experience and skills to get an
                            AI-powered salary prediction.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="card bg-white dark:bg-slate-800 shadow-2xl border border-gray-200 dark:border-slate-700"
                    >
                        <div className="card-body gap-8">
                            {/* Personal Information */}
                            <div>
                                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                                    Personal Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Name (optional)"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="input-field"
                                    />
                                    <select
                                        name="country"
                                        value={formData.country}
                                        onChange={handleInputChange}
                                        className="input-field"
                                        required
                                    >
                                        <option value="">Select Country *</option>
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
                                        className="input-field"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Career Information */}
                            <div>
                                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                                    Career Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                    <select
                                        name="field"
                                        value={formData.field}
                                        onChange={handleInputChange}
                                        className="input-field"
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
                                        className="input-field"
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
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="label">
                                            <span className="label-text dark:text-gray-300">
                                                Years of Experience *
                                            </span>
                                        </label>
                                        <input
                                            type="number"
                                            name="experience"
                                            placeholder="Years"
                                            min="0"
                                            max="60"
                                            value={formData.experience}
                                            onChange={handleInputChange}
                                            className="input-field"
                                            required
                                        />
                                    </div>
                                    <select
                                        name="education"
                                        value={formData.education}
                                        onChange={handleInputChange}
                                        className="input-field"
                                    >
                                        <option value="High School">High School</option>
                                        <option value="Associate">Associate Degree</option>
                                        <option value="Bachelor">Bachelor Degree</option>
                                        <option value="Master">Master Degree</option>
                                        <option value="PhD">PhD</option>
                                    </select>
                                </div>
                            </div>

                            {/* Skills Selection */}
                            <div>
                                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                                    Skills
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {SKILLS.map((skill) => (
                                        <button
                                            key={skill}
                                            type="button"
                                            onClick={() => handleSkillToggle(skill)}
                                            className={`badge badge-lg p-3 cursor-pointer transition ${formData.skills.includes(skill)
                                                    ? "badge-primary"
                                                    : "badge-outline"
                                                }`}
                                        >
                                            {skill}
                                            {formData.skills.includes(skill) && (
                                                <span className="ml-2">✓</span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Certifications */}
                            <div>
                                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                                    Certifications
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {CERTIFICATIONS.map((cert) => (
                                        <label
                                            key={cert}
                                            className="flex items-center gap-2 cursor-pointer p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={formData.certifications.includes(cert)}
                                                onChange={() => handleCertificationToggle(cert)}
                                                className="checkbox checkbox-primary"
                                            />
                                            <span className="text-sm text-gray-700 dark:text-gray-300">
                                                {cert}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Work Environment */}
                            <div>
                                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                                    Work Environment
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                    <select
                                        name="workEnvironment"
                                        value={formData.workEnvironment}
                                        onChange={handleInputChange}
                                        className="input-field"
                                    >
                                        <option value="Remote">Remote</option>
                                        <option value="Hybrid">Hybrid</option>
                                        <option value="Onsite">Onsite</option>
                                    </select>
                                    <select
                                        name="companySize"
                                        value={formData.companySize}
                                        onChange={handleInputChange}
                                        className="input-field"
                                    >
                                        <option value="Startup">Startup</option>
                                        <option value="Small">Small (10-50)</option>
                                        <option value="Medium">Medium (51-500)</option>
                                        <option value="Large">Large (501-5000)</option>
                                        <option value="Enterprise">Enterprise (5000+)</option>
                                    </select>
                                </div>
                            </div>

                            {/* Additional Information */}
                            <div>
                                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                                    Additional Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <select
                                        name="employmentType"
                                        value={formData.employmentType}
                                        onChange={handleInputChange}
                                        className="input-field"
                                    >
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Contract">Contract</option>
                                        <option value="Freelance">Freelance</option>
                                    </select>
                                    <input
                                        type="number"
                                        name="leadershipYears"
                                        placeholder="Years in Leadership (optional)"
                                        min="0"
                                        max="60"
                                        value={formData.leadershipYears}
                                        onChange={handleInputChange}
                                        className="input-field"
                                    />
                                    <input
                                        type="number"
                                        name="currentSalary"
                                        placeholder="Current Annual Salary (optional)"
                                        min="0"
                                        value={formData.currentSalary}
                                        onChange={handleInputChange}
                                        className="input-field"
                                    />
                                    <input
                                        type="text"
                                        name="techStack"
                                        placeholder="Main Tech Stack (optional)"
                                        value={formData.techStack}
                                        onChange={handleInputChange}
                                        className="input-field"
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-6">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn btn-primary btn-lg w-full text-lg"
                                >
                                    {loading ? (
                                        <>
                                            <span className="loading loading-spinner"></span>
                                            Calculating...
                                        </>
                                    ) : (
                                        <>
                                            Calculate My Worth
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                                                />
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
