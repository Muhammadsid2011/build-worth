export default function Features() {
  const features = [
    {
      icon: "🤖",
      title: "AI Salary Prediction",
      description:
        "Uses advanced Gemini AI to estimate your market salary based on real-world data.",
    },
    {
      icon: "🌍",
      title: "Global Market Data",
      description:
        "Works across 180+ countries and cities with localized salary information.",
    },
    {
      icon: "📈",
      title: "Career Insights",
      description:
        "Get growth outlook and recommendations to advance your career.",
    },
    {
      icon: "🎯",
      title: "Skill Gap Analysis",
      description:
        "Discover which skills could increase your earning potential the most.",
    },
    {
      icon: "💼",
      title: "Industry Benchmarks",
      description:
        "Compare your compensation against industry standards and peers.",
    },
    {
      icon: "📊",
      title: "Salary Range Visualization",
      description:
        "See your position within the salary range with confidence indicators.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-white dark:bg-slate-900">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Why Choose BuildWorth?
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Everything you need to understand your market value and optimize
            your career path.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 hover-lift shadow-lg border border-blue-100 dark:border-slate-700"
            >
              <div className="card-body">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="card-title text-xl font-bold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
