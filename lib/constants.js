// Salary data for different fields and regions
export const SALARY_RANGES = {
    "Software Development": {
        "Front-end Development": {
            "United States": { min: 85000, max: 155000, avg: 115000 },
            "United Kingdom": { min: 50000, max: 95000, avg: 70000 },
            "Canada": { min: 75000, max: 140000, avg: 105000 },
            "Germany": { min: 55000, max: 100000, avg: 75000 },
            "Singapore": { min: 60000, max: 130000, avg: 90000 },
        },
        "Back-end Development": {
            "United States": { min: 90000, max: 160000, avg: 120000 },
            "United Kingdom": { min: 55000, max: 100000, avg: 75000 },
            "Canada": { min: 80000, max: 150000, avg: 110000 },
        },
    },
};

export const COUNTRIES = [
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

export const CONFIDENCE_FACTORS = {
    highExperience: 1.15, // 15+ years
    mastersDegree: 1.08,
    leadership: 1.2,
    remote: 1.05,
    largeCompany: 1.1,
    certifications: 1.1,
};

export const SKILL_MULTIPLIERS = {
    Kubernetes: 1.15,
    AWS: 1.12,
    "Machine Learning": 1.2,
    "System Design": 1.1,
    TypeScript: 1.08,
    "Cloud Architecture": 1.15,
};

// Country to Currency mapping
export const COUNTRY_CURRENCIES = {
    "Pakistan": { code: "PKR", symbol: "₨" },
    "United States": { code: "USD", symbol: "$" },
    "Canada": { code: "CAD", symbol: "C$" },
    "United Kingdom": { code: "GBP", symbol: "£" },
    "Australia": { code: "AUD", symbol: "A$" },
    "Germany": { code: "EUR", symbol: "€" },
    "France": { code: "EUR", symbol: "€" },
    "Japan": { code: "JPY", symbol: "¥" },
    "India": { code: "INR", symbol: "₹" },
    "Brazil": { code: "BRL", symbol: "R$" },
    "China": { code: "CNY", symbol: "¥" },
    "Singapore": { code: "SGD", symbol: "S$" },
    "Netherlands": { code: "EUR", symbol: "€" },
    "Sweden": { code: "SEK", symbol: "kr" },
    "Switzerland": { code: "CHF", symbol: "CHF" },
    "Ireland": { code: "EUR", symbol: "€" },
    "Israel": { code: "ILS", symbol: "₪" },
    "South Korea": { code: "KRW", symbol: "₩" },
    "UAE": { code: "AED", symbol: "د.إ" },
    "Mexico": { code: "MXN", symbol: "Mex$" },
    "New Zealand": { code: "NZD", symbol: "NZ$" },
};
