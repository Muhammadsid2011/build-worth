export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white">
      <div className="px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8 md:mb-12">
            <div>
              <h3 className="text-lg md:text-xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  BuildWorth
                </span>
              </h3>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                Discover your true market worth with AI-powered salary predictions.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-sm md:text-base">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                <li>
                  <a href="#features" className="hover:text-blue-400 transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#predict" className="hover:text-blue-400 transition">
                    Predict
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    API
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-sm md:text-base">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-sm md:text-base">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm md:text-base">
              <p>&copy; {currentYear} BuildWorth. All rights reserved.</p>
              <p className="mt-4 md:mt-0">Made with ❤️ for professionals</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}