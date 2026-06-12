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
    <section id="features" className="py-16 md:py-24 bg-white dark:bg-slate-900">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Why Choose BuildWorth?
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
              Everything you need to understand your market value and optimize
              your career path.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 md:p-8 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 border border-blue-100 dark:border-slate-700 hover:shadow-lg dark:hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-4xl md:text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
