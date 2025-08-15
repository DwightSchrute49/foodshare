import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-secondary-400 rounded-full blur-xl"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-secondary-500 rounded-full blur-lg"></div>
        <div className="absolute bottom-20 left-1/3 w-24 h-24 bg-secondary-300 rounded-full blur-2xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-2xl">🍽️</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-secondary-200 bg-clip-text text-transparent">
                  FoodShare
                </h3>
                <p className="text-primary-200 text-sm">
                  Zero Waste, Maximum Impact
                </p>
              </div>
            </div>
            <p className="text-primary-100 mb-6 leading-relaxed">
              Connecting surplus food with those who need it. Join our mission
              to reduce food waste and build stronger communities.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-primary-700 hover:bg-secondary-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
              >
                <span className="text-lg group-hover:scale-110 transition-transform duration-300">
                  📘
                </span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-700 hover:bg-secondary-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
              >
                <span className="text-lg group-hover:scale-110 transition-transform duration-300">
                  🐦
                </span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-700 hover:bg-secondary-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
              >
                <span className="text-lg group-hover:scale-110 transition-transform duration-300">
                  📷
                </span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-700 hover:bg-secondary-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
              >
                <span className="text-lg group-hover:scale-110 transition-transform duration-300">
                  💼
                </span>
              </a>
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-secondary-300">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-primary-100 hover:text-secondary-300 transition-colors duration-200 flex items-center group"
                >
                  <span className="mr-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/how-it-works"
                  className="text-primary-100 hover:text-secondary-300 transition-colors duration-200 flex items-center group"
                >
                  <span className="mr-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-primary-100 hover:text-secondary-300 transition-colors duration-200 flex items-center group"
                >
                  <span className="mr-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-primary-100 hover:text-secondary-300 transition-colors duration-200 flex items-center group"
                >
                  <span className="mr-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* For Users */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-secondary-300">
              For Users
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/signup?type=user"
                  className="text-primary-100 hover:text-secondary-300 transition-colors duration-200 flex items-center group"
                >
                  <span className="mr-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                  Join as Recipient
                </Link>
              </li>
              <li>
                <Link
                  to="/user/dashboard"
                  className="text-primary-100 hover:text-secondary-300 transition-colors duration-200 flex items-center group"
                >
                  <span className="mr-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                  Browse Food
                </Link>
              </li>
              <li>
                <Link
                  to="/user/requests"
                  className="text-primary-100 hover:text-secondary-300 transition-colors duration-200 flex items-center group"
                >
                  <span className="mr-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                  My Requests
                </Link>
              </li>
              <li>
                <Link
                  to="/user/favorites"
                  className="text-primary-100 hover:text-secondary-300 transition-colors duration-200 flex items-center group"
                >
                  <span className="mr-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                  Favorites
                </Link>
              </li>
            </ul>
          </div>

          {/* For Providers */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-secondary-300">
              For Providers
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/signup?type=provider"
                  className="text-primary-100 hover:text-secondary-300 transition-colors duration-200 flex items-center group"
                >
                  <span className="mr-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                  Join as Provider
                </Link>
              </li>
              <li>
                <Link
                  to="/provider/dashboard"
                  className="text-primary-100 hover:text-secondary-300 transition-colors duration-200 flex items-center group"
                >
                  <span className="mr-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                  Provider Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/provider/add-food"
                  className="text-primary-100 hover:text-secondary-300 transition-colors duration-200 flex items-center group"
                >
                  <span className="mr-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                  Add Food Listing
                </Link>
              </li>
              <li>
                <Link
                  to="/provider/analytics"
                  className="text-primary-100 hover:text-secondary-300 transition-colors duration-200 flex items-center group"
                >
                  <span className="mr-2 group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                  Analytics
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-12 pt-8 border-t border-primary-600">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="group">
              <div className="text-3xl font-bold text-secondary-400 group-hover:text-secondary-300 transition-colors duration-300">
                1000+
              </div>
              <div className="text-primary-200 text-sm">Meals Saved</div>
            </div>
            <div className="group">
              <div className="text-3xl font-bold text-secondary-400 group-hover:text-secondary-300 transition-colors duration-300">
                500+
              </div>
              <div className="text-primary-200 text-sm">Active Users</div>
            </div>
            <div className="group">
              <div className="text-3xl font-bold text-secondary-400 group-hover:text-secondary-300 transition-colors duration-300">
                50+
              </div>
              <div className="text-primary-200 text-sm">Partner Locations</div>
            </div>
            <div className="group">
              <div className="text-3xl font-bold text-secondary-400 group-hover:text-secondary-300 transition-colors duration-300">
                2 Tons
              </div>
              <div className="text-primary-200 text-sm">Waste Prevented</div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-primary-600 flex flex-col md:flex-row justify-between items-center">
          <div className="text-primary-200 text-sm mb-4 md:mb-0">
            © 2024 FoodShare. All rights reserved. Made with ❤️ for a
            sustainable future.
          </div>
          <div className="flex space-x-6 text-sm">
            <Link
              to="/privacy"
              className="text-primary-200 hover:text-secondary-300 transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-primary-200 hover:text-secondary-300 transition-colors duration-200"
            >
              Terms of Service
            </Link>
            <Link
              to="/cookies"
              className="text-primary-200 hover:text-secondary-300 transition-colors duration-200"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
